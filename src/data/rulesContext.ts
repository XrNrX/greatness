/**
 * Outbound links only — no GW rules text is stored in this repo.
 * URLs may change; update here if a link rots.
 */

export type DetachmentRef = {
  id: string
  name: string
  /** Page where this detachment’s rules are documented (community mirror or publisher hub). */
  rulesUrl: string
}

export type RulesLink = {
  label: string
  href: string
}

/** Matched play scale presets (names only; missions come from official packs). */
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

/**
 * Faction hub on Wahapedia (community rules reference). Use alongside your codex / Münster pack.
 * Keys must match `faction.id` in catalog.
 */
export const factionRulesHub: Record<string, RulesLink[]> = {
  astartes: [
    {
      label: 'Faction hub (datasheets & detachments)',
      href: 'https://wahapedia.ru/wh40k/factions/space-marines',
    },
  ],
  guard: [
    {
      label: 'Faction hub (datasheets & detachments)',
      href: 'https://wahapedia.ru/wh40k/factions/astra-militarum',
    },
  ],
  aeldari: [
    {
      label: 'Faction hub (datasheets & detachments)',
      href: 'https://wahapedia.ru/wh40k/factions/aeldari',
    },
  ],
  necrons: [
    {
      label: 'Faction hub (datasheets & detachments)',
      href: 'https://wahapedia.ru/wh40k/factions/necrons',
    },
  ],
  orks: [
    {
      label: 'Faction hub (datasheets & detachments)',
      href: 'https://wahapedia.ru/wh40k/factions/orks',
    },
  ],
  nids: [
    {
      label: 'Faction hub (datasheets & detachments)',
      href: 'https://wahapedia.ru/wh40k/factions/tyranids',
    },
  ],
}

const hub = (factionId: string) => factionRulesHub[factionId]?.[0]?.href ?? ''

/** Example detachments per faction; extend in this file as you like. */
export const detachmentsByFaction: Record<string, DetachmentRef[]> = {
  astartes: [
    {
      id: 'gladius',
      name: 'Gladius Task Force',
      rulesUrl: `${hub('astartes')}#gladius-task-force`,
    },
    {
      id: 'ironstorm',
      name: 'Ironstorm Spearhead',
      rulesUrl: `${hub('astartes')}#ironstorm-spearhead`,
    },
    {
      id: 'vanguard',
      name: 'Vanguard Onslaught',
      rulesUrl: `${hub('astartes')}#vanguard-onslaught`,
    },
  ],
  guard: [
    {
      id: 'combined',
      name: 'Combined Regiment',
      rulesUrl: `${hub('guard')}#combined-regiment`,
    },
    {
      id: 'tempestus',
      name: 'Militarum Tempestus',
      rulesUrl: `${hub('guard')}#militarum-tempestus`,
    },
  ],
  aeldari: [
    {
      id: 'unmatched',
      name: 'Unmatched Path',
      rulesUrl: `${hub('aeldari')}#unmatched-path`,
    },
    {
      id: 'warhost',
      name: 'Warhost',
      rulesUrl: `${hub('aeldari')}#warhost`,
    },
  ],
  necrons: [
    {
      id: 'awakened',
      name: 'Awakened Dynasty',
      rulesUrl: `${hub('necrons')}#awakened-dynasty`,
    },
    {
      id: 'obeisance',
      name: 'Obeisance Phalanx',
      rulesUrl: `${hub('necrons')}#obeisance-phalanx`,
    },
  ],
  orks: [
    {
      id: 'dread',
      name: 'Dread Waaagh!',
      rulesUrl: `${hub('orks')}#dread-waaagh`,
    },
    {
      id: 'green',
      name: 'Green Tide',
      rulesUrl: `${hub('orks')}#green-tide`,
    },
  ],
  nids: [
    {
      id: 'invasion',
      name: 'Invasion Fleet',
      rulesUrl: `${hub('nids')}#invasion-fleet`,
    },
    {
      id: 'crusher',
      name: 'Crusher Stampede',
      rulesUrl: `${hub('nids')}#crusher-stampede`,
    },
  ],
}

export function getDetachmentsForFaction(factionId: string): DetachmentRef[] {
  return detachmentsByFaction[factionId] ?? []
}

export function getDetachment(
  factionId: string,
  detachmentId: string,
): DetachmentRef | undefined {
  return getDetachmentsForFaction(factionId).find((d) => d.id === detachmentId)
}

/** Default outbound link for a unit’s rules (datasheet or faction hub). */
export function getUnitRulesUrl(
  factionId: string,
  datasheetUrl?: string,
): string | undefined {
  if (datasheetUrl) return datasheetUrl
  const hubLinks = factionRulesHub[factionId]
  return hubLinks?.[0]?.href
}
