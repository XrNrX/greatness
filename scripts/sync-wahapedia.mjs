import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { parse } from 'csv-parse/sync'

const BASE = 'https://wahapedia.ru/wh40k10ed'

const APP_FACTIONS = [
  {
    appId: 'astartes',
    appName: 'Adeptus Astartes',
    tagline: 'Adaptive strike doctrine',
    wahapediaName: 'Space Marines',
  },
  {
    appId: 'guard',
    appName: 'Astra Militarum',
    tagline: 'Massed ranks and armoured columns',
    wahapediaName: 'Astra Militarum',
  },
  {
    appId: 'aeldari',
    appName: 'Aeldari',
    tagline: 'Swift blades and fated fire',
    wahapediaName: 'Aeldari',
  },
  {
    appId: 'necrons',
    appName: 'Necrons',
    tagline: 'Ancient dynasties, eternal war',
    wahapediaName: 'Necrons',
  },
  {
    appId: 'orks',
    appName: 'Orks',
    tagline: 'More dakka, more krumpin',
    wahapediaName: 'Orks',
  },
  {
    appId: 'nids',
    appName: 'Tyranids',
    tagline: 'The Great Devourer advances',
    wahapediaName: 'Tyranids',
  },
]

const htmlStrip = /<[^>]+>/g
const nonWord = /[^a-z0-9]+/g

function slug(value) {
  return value.toLowerCase().trim().replace(nonWord, '-').replace(/^-+|-+$/g, '')
}

function cleanText(value) {
  return String(value ?? '').replace(htmlStrip, '').replace(/\s+/g, ' ').trim()
}

function toUnitId(factionId, name) {
  return `${factionId}-${slug(name)}`.slice(0, 80)
}

async function fetchCsv(name) {
  const res = await fetch(`${BASE}/${name}.csv`)
  if (!res.ok) {
    throw new Error(`Failed to fetch ${name}.csv (${res.status})`)
  }
  const text = await res.text()
  return parse(text, {
    columns: true,
    delimiter: '|',
    quote: false,
    skip_empty_lines: true,
    relax_column_count: true,
    trim: true,
  })
}

function mapRole(wRole) {
  if (wRole === 'Battleline') return 'Battleline'
  if (wRole === 'Characters') return 'HQ'
  return 'Other'
}

function generateCatalogTs({ factions, units, sourceStamp }) {
  return `import type { Faction, UnitDefinition } from '../types'

/** Auto-generated from Wahapedia export data (${sourceStamp}). */
export const factions: Faction[] = ${JSON.stringify(factions, null, 2)}

/** Auto-generated from Wahapedia export data (${sourceStamp}). */
export const units: UnitDefinition[] = ${JSON.stringify(units, null, 2)}

export function getFaction(id: string): Faction | undefined {
  return factions.find((f) => f.id === id)
}

export function getUnitsForFaction(factionId: string): UnitDefinition[] {
  return units.filter((u) => u.factionId === factionId)
}

export function getUnitById(unitId: string): UnitDefinition | undefined {
  return units.find((u) => u.id === unitId)
}
`
}

function generateRulesContextTs({ factionRulesHub, detachmentsByFaction, sourceStamp }) {
  return `/**
 * Auto-generated from Wahapedia export data (${sourceStamp}).
 * Outbound links only — verify against your own sources before play.
 */

export type DetachmentRef = {
  id: string
  name: string
  rulesUrl: string
}

export type RulesLink = {
  label: string
  href: string
}

export const matchedPlayPresets = [
  { points: 500, label: 'Combat Patrol' },
  { points: 1000, label: 'Incursion' },
  { points: 2000, label: 'Strike Force' },
  { points: 3000, label: 'Onslaught' },
] as const

export const globalRulesLinks: RulesLink[] = [
  {
    label: 'Warhammer Community — 40k downloads',
    href: 'https://www.warhammer-community.com/warhammer-40000-downloads/',
  },
  {
    label: 'Warhammer Community — Warhammer 40,000',
    href: 'https://www.warhammer-community.com/warhammer-40000/',
  },
]

export const factionRulesHub: Record<string, RulesLink[]> = ${JSON.stringify(factionRulesHub, null, 2)}

export const detachmentsByFaction: Record<string, DetachmentRef[]> = ${JSON.stringify(detachmentsByFaction, null, 2)}

export function getDetachmentsForFaction(factionId: string): DetachmentRef[] {
  return detachmentsByFaction[factionId] ?? []
}

export function getDetachment(
  factionId: string,
  detachmentId: string,
): DetachmentRef | undefined {
  return getDetachmentsForFaction(factionId).find((d) => d.id === detachmentId)
}

export function getUnitRulesUrl(
  factionId: string,
  datasheetUrl?: string,
): string | undefined {
  if (datasheetUrl) return datasheetUrl
  return factionRulesHub[factionId]?.[0]?.href
}
`
}

async function main() {
  console.log('Fetching Wahapedia export CSV files...')
  const [factionsCsv, datasheetsCsv, costsCsv, detachmentsCsv, lastUpdateCsv] =
    await Promise.all([
      fetchCsv('Factions'),
      fetchCsv('Datasheets'),
      fetchCsv('Datasheets_models_cost'),
      fetchCsv('Detachments'),
      fetchCsv('Last_update'),
    ])

  const byWName = new Map(factionsCsv.map((f) => [f.name, f]))

  const factionMap = new Map()
  const factions = APP_FACTIONS.map((appFaction) => {
    const wf = byWName.get(appFaction.wahapediaName)
    if (!wf) throw new Error(`Faction missing in Wahapedia export: ${appFaction.wahapediaName}`)
    factionMap.set(wf.id, appFaction)
    return {
      id: appFaction.appId,
      name: appFaction.appName,
      tagline: appFaction.tagline,
    }
  })

  const pointsByDatasheet = new Map()
  for (const row of costsCsv) {
    const dsId = row.datasheet_id
    const cost = Number.parseInt(row.cost, 10)
    if (!Number.isFinite(cost)) continue
    const prev = pointsByDatasheet.get(dsId)
    pointsByDatasheet.set(dsId, prev == null ? cost : Math.min(prev, cost))
  }

  const units = []
  for (const ds of datasheetsCsv) {
    const mappedFaction = factionMap.get(ds.faction_id)
    if (!mappedFaction) continue
    const points = pointsByDatasheet.get(ds.id)
    if (points == null) continue
    const name = cleanText(ds.name)
    if (!name) continue
    units.push({
      id: toUnitId(mappedFaction.appId, name),
      factionId: mappedFaction.appId,
      name,
      points,
      role: mapRole(ds.role),
      datasheetUrl: ds.link || undefined,
    })
  }

  units.sort((a, b) =>
    a.factionId === b.factionId
      ? a.name.localeCompare(b.name)
      : a.factionId.localeCompare(b.factionId),
  )

  const dedupUnits = []
  const seen = new Set()
  for (const unit of units) {
    const key = `${unit.factionId}|${unit.name}`
    if (seen.has(key)) continue
    seen.add(key)
    dedupUnits.push(unit)
  }

  const detachmentsByFaction = {}
  for (const row of detachmentsCsv) {
    const mappedFaction = factionMap.get(row.faction_id)
    if (!mappedFaction) continue
    const name = cleanText(row.name)
    if (!name) continue
    if (!detachmentsByFaction[mappedFaction.appId]) detachmentsByFaction[mappedFaction.appId] = []
    detachmentsByFaction[mappedFaction.appId].push({
      id: slug(name),
      name,
      rulesUrl: `${byWName.get(mappedFaction.wahapediaName).link}#${slug(name)}`,
    })
  }
  for (const key of Object.keys(detachmentsByFaction)) {
    detachmentsByFaction[key].sort((a, b) => a.name.localeCompare(b.name))
  }

  const factionRulesHub = {}
  for (const appFaction of APP_FACTIONS) {
    const wf = byWName.get(appFaction.wahapediaName)
    factionRulesHub[appFaction.appId] = [
      {
        label: 'Faction hub (datasheets & detachments)',
        href: wf.link,
      },
    ]
  }

  const updateStamp =
    lastUpdateCsv[0]?.date || new Date().toISOString().slice(0, 10)
  const sourceStamp = `${updateStamp} / wahapedia.ru wh40k10ed export`

  const catalogPath = resolve('src/data/catalog.ts')
  const rulesPath = resolve('src/data/rulesContext.ts')
  await writeFile(
    catalogPath,
    generateCatalogTs({ factions, units: dedupUnits, sourceStamp }),
    'utf8',
  )
  await writeFile(
    rulesPath,
    generateRulesContextTs({ factionRulesHub, detachmentsByFaction, sourceStamp }),
    'utf8',
  )

  console.log(
    `Updated catalog (${dedupUnits.length} units) and rules context (${Object.values(detachmentsByFaction).reduce((n, x) => n + x.length, 0)} detachments).`,
  )
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
