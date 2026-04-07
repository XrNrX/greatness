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

export type ArmyListState = {
  name: string
  factionId: string
  pointsLimit: number
  entries: ListEntry[]
}
