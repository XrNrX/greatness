import type { Faction, UnitDefinition } from '../types'

/** Demo data — replace or extend with your own JSON; points are placeholders. */
export const factions: Faction[] = [
  { id: 'astartes', name: 'Adeptus Astartes', tagline: 'Indomitus pattern strike force' },
  { id: 'guard', name: 'Astra Militarum', tagline: 'Massed ranks and armour' },
  { id: 'aeldari', name: 'Aeldari', tagline: 'Speed, craft, and foresight' },
  { id: 'necrons', name: 'Necrons', tagline: 'Inexorable living metal' },
  { id: 'orks', name: 'Orks', tagline: 'Da biggest an\' da stompiest' },
  { id: 'nids', name: 'Tyranids', tagline: 'The Great Devourer' },
]

export const units: UnitDefinition[] = [
  // Adeptus Astartes
  { id: 'sm-captain', factionId: 'astartes', name: 'Captain', points: 80, role: 'HQ' },
  { id: 'sm-librarian', factionId: 'astartes', name: 'Librarian', points: 70, role: 'HQ' },
  { id: 'sm-intercessors', factionId: 'astartes', name: 'Intercessor Squad', points: 80, role: 'Battleline' },
  { id: 'sm-terminators', factionId: 'astartes', name: 'Terminator Squad', points: 180, role: 'Other' },
  { id: 'sm-redemptor', factionId: 'astartes', name: 'Redemptor Dreadnought', points: 210, role: 'Other' },
  // Guard
  { id: 'ig-castellan', factionId: 'guard', name: 'Castellan', points: 55, role: 'HQ' },
  { id: 'ig-cadian', factionId: 'guard', name: 'Cadian Shock Troops', points: 65, role: 'Battleline' },
  { id: 'ig-kasrkin', factionId: 'guard', name: 'Kasrkin', points: 110, role: 'Other' },
  { id: 'ig-leman', factionId: 'guard', name: 'Leman Russ Battle Tank', points: 170, role: 'Other' },
  // Aeldari
  { id: 'ae-farseer', factionId: 'aeldari', name: 'Farseer', points: 85, role: 'HQ' },
  { id: 'ae-guardians', factionId: 'aeldari', name: 'Guardian Defenders', points: 95, role: 'Battleline' },
  { id: 'ae-windriders', factionId: 'aeldari', name: 'Windriders', points: 90, role: 'Other' },
  { id: 'ae-wave', factionId: 'aeldari', name: 'Wave Serpent', points: 125, role: 'Other' },
  // Necrons
  { id: 'nc-overlord', factionId: 'necrons', name: 'Overlord', points: 100, role: 'HQ' },
  { id: 'nc-warriors', factionId: 'necrons', name: 'Necron Warriors', points: 85, role: 'Battleline' },
  { id: 'nc-skorpekh', factionId: 'necrons', name: 'Skorpekh Destroyers', points: 90, role: 'Other' },
  { id: 'nc-monolith', factionId: 'necrons', name: 'Monolith', points: 400, role: 'Other', maxPerArmy: 1 },
  // Orks
  { id: 'ok-warboss', factionId: 'orks', name: 'Warboss', points: 75, role: 'HQ' },
  { id: 'ok-boyz', factionId: 'orks', name: 'Boyz Mob', points: 85, role: 'Battleline' },
  { id: 'ok-buggies', factionId: 'orks', name: 'Squigbuggy', points: 95, role: 'Other' },
  { id: 'ok-mek', factionId: 'orks', name: 'Mek Gunz', points: 85, role: 'Other' },
  // Tyranids
  { id: 'ty-broodlord', factionId: 'nids', name: 'Broodlord', points: 80, role: 'HQ' },
  { id: 'ty-gaunts', factionId: 'nids', name: 'Termagants', points: 55, role: 'Battleline' },
  { id: 'ty-carnifex', factionId: 'nids', name: 'Carnifex', points: 125, role: 'Other' },
  { id: 'ty-zoanthrope', factionId: 'nids', name: 'Zoanthropes', points: 100, role: 'Other' },
]

export function getFaction(id: string): Faction | undefined {
  return factions.find((f) => f.id === id)
}

export function getUnitsForFaction(factionId: string): UnitDefinition[] {
  return units.filter((u) => u.factionId === factionId)
}

export function getUnitById(unitId: string): UnitDefinition | undefined {
  return units.find((u) => u.id === unitId)
}
