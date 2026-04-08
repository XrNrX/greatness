export type BattlefieldRole =
  | 'HQ'
  | 'Battleline'
  | 'Other'

export type UnitDefinition = {
  id: string
  factionId: string
  name: string
  points: number
  role: BattlefieldRole
  /** Max copies of this datasheet per army (optional soft cap in UI) */
  maxPerArmy?: number
  /** Optional community rules page for this datasheet (outbound only). */
  datasheetUrl?: string
}

export type Faction = {
  id: string
  name: string
  tagline: string
}

export type ListEntry = {
  id: string
  unitId: string
  quantity: number
}

/** Rules context for list validation and links (no rules text stored in-app). */
export type RulesEdition = '10th'

export type ArmyListState = {
  name: string
  factionId: string
  pointsLimit: number
  /** Which edition’s structure this list assumes (links + copy reference this). */
  rulesEdition: RulesEdition
  /** Selected detachment id from `rulesContext.detachmentsByFaction`. */
  detachmentId: string
  entries: ListEntry[]
}
