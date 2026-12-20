/**
 * Auto-generated from Wahapedia export data (2026-12-20 / wahapedia.ru wh40k10ed export).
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

export const factionRulesHub: Record<string, RulesLink[]> = {
  "astartes": [
    {
      "label": "Faction hub (datasheets & detachments)",
      "href": "https://wahapedia.ru/wh40k10ed/factions/space-marines"
    }
  ],
  "guard": [
    {
      "label": "Faction hub (datasheets & detachments)",
      "href": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum"
    }
  ],
  "aeldari": [
    {
      "label": "Faction hub (datasheets & detachments)",
      "href": "https://wahapedia.ru/wh40k10ed/factions/aeldari"
    }
  ],
  "necrons": [
    {
      "label": "Faction hub (datasheets & detachments)",
      "href": "https://wahapedia.ru/wh40k10ed/factions/necrons"
    }
  ],
  "orks": [
    {
      "label": "Faction hub (datasheets & detachments)",
      "href": "https://wahapedia.ru/wh40k10ed/factions/orks"
    }
  ],
  "nids": [
    {
      "label": "Faction hub (datasheets & detachments)",
      "href": "https://wahapedia.ru/wh40k10ed/factions/tyranids"
    }
  ]
}

export const detachmentsByFaction: Record<string, DetachmentRef[]> = {
  "aeldari": [
    {
      "id": "armoured-warhost",
      "name": "Armoured Warhost",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#armoured-warhost"
    },
    {
      "id": "aspect-host",
      "name": "Aspect Host",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#aspect-host"
    },
    {
      "id": "corsair-coterie",
      "name": "Corsair Coterie",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#corsair-coterie"
    },
    {
      "id": "devoted-of-ynnead",
      "name": "Devoted of Ynnead",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#devoted-of-ynnead"
    },
    {
      "id": "eldritch-raiders",
      "name": "Eldritch Raiders",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#eldritch-raiders"
    },
    {
      "id": "ghosts-of-the-webway",
      "name": "Ghosts of the Webway",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#ghosts-of-the-webway"
    },
    {
      "id": "guardian-battlehost",
      "name": "Guardian Battlehost",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#guardian-battlehost"
    },
    {
      "id": "khaine-s-arrow",
      "name": "Khaine’s Arrow",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#khaine-s-arrow"
    },
    {
      "id": "protector-host",
      "name": "Protector Host",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#protector-host"
    },
    {
      "id": "seer-council",
      "name": "Seer Council",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#seer-council"
    },
    {
      "id": "serpent-s-brood",
      "name": "Serpent’s Brood",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#serpent-s-brood"
    },
    {
      "id": "spirit-conclave",
      "name": "Spirit Conclave",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#spirit-conclave"
    },
    {
      "id": "star-dancer-masque",
      "name": "Star-dancer Masque",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#star-dancer-masque"
    },
    {
      "id": "warhost",
      "name": "Warhost",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#warhost"
    },
    {
      "id": "windrider-host",
      "name": "Windrider Host",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#windrider-host"
    },
    {
      "id": "wraiths-of-the-void",
      "name": "Wraiths of the Void",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/aeldari#wraiths-of-the-void"
    }
  ],
  "guard": [
    {
      "id": "armoured-infantry",
      "name": "Armoured Infantry",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#armoured-infantry"
    },
    {
      "id": "bridgehead-strike",
      "name": "Bridgehead Strike",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#bridgehead-strike"
    },
    {
      "id": "combined-arms",
      "name": "Combined Arms",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#combined-arms"
    },
    {
      "id": "embarked-regiment",
      "name": "Embarked Regiment",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#embarked-regiment"
    },
    {
      "id": "grizzled-company",
      "name": "Grizzled Company",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#grizzled-company"
    },
    {
      "id": "hammer-of-the-emperor",
      "name": "Hammer of the Emperor",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#hammer-of-the-emperor"
    },
    {
      "id": "mechanised-assault",
      "name": "Mechanised Assault",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#mechanised-assault"
    },
    {
      "id": "recon-element",
      "name": "Recon Element",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#recon-element"
    },
    {
      "id": "siege-regiment",
      "name": "Siege Regiment",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#siege-regiment"
    },
    {
      "id": "steel-hammer",
      "name": "Steel Hammer",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#steel-hammer"
    },
    {
      "id": "tempestus-boarding-regiment",
      "name": "Tempestus Boarding Regiment",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/astra-militarum#tempestus-boarding-regiment"
    }
  ],
  "necrons": [
    {
      "id": "annihilation-legion",
      "name": "Annihilation Legion",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#annihilation-legion"
    },
    {
      "id": "awakened-dynasty",
      "name": "Awakened Dynasty",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#awakened-dynasty"
    },
    {
      "id": "canoptek-court",
      "name": "Canoptek Court",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#canoptek-court"
    },
    {
      "id": "canoptek-harvesters",
      "name": "Canoptek Harvesters",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#canoptek-harvesters"
    },
    {
      "id": "cryptek-conclave",
      "name": "Cryptek Conclave",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#cryptek-conclave"
    },
    {
      "id": "cursed-legion",
      "name": "Cursed Legion",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#cursed-legion"
    },
    {
      "id": "deranged-outcasts",
      "name": "Deranged Outcasts",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#deranged-outcasts"
    },
    {
      "id": "harbinger-cabal",
      "name": "Harbinger Cabal",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#harbinger-cabal"
    },
    {
      "id": "hypercrypt-legion",
      "name": "Hypercrypt Legion",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#hypercrypt-legion"
    },
    {
      "id": "obeisance-phalanx",
      "name": "Obeisance Phalanx",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#obeisance-phalanx"
    },
    {
      "id": "pantheon-of-woe",
      "name": "Pantheon of Woe",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#pantheon-of-woe"
    },
    {
      "id": "starshatter-arsenal",
      "name": "Starshatter Arsenal",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#starshatter-arsenal"
    },
    {
      "id": "tomb-ship-complement",
      "name": "Tomb Ship Complement",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/necrons#tomb-ship-complement"
    }
  ],
  "orks": [
    {
      "id": "blitz-brigade",
      "name": "Blitz Brigade",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#blitz-brigade"
    },
    {
      "id": "bully-boyz",
      "name": "Bully Boyz",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#bully-boyz"
    },
    {
      "id": "da-big-hunt",
      "name": "Da Big Hunt",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#da-big-hunt"
    },
    {
      "id": "dread-mob",
      "name": "Dread Mob",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#dread-mob"
    },
    {
      "id": "freebooter-krew",
      "name": "Freebooter Krew",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#freebooter-krew"
    },
    {
      "id": "green-tide",
      "name": "Green Tide",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#green-tide"
    },
    {
      "id": "kaptin-killers",
      "name": "Kaptin Killers",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#kaptin-killers"
    },
    {
      "id": "kult-of-speed",
      "name": "Kult of Speed",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#kult-of-speed"
    },
    {
      "id": "more-dakka",
      "name": "More Dakka!",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#more-dakka"
    },
    {
      "id": "ramship-raiders",
      "name": "Ramship Raiders",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#ramship-raiders"
    },
    {
      "id": "speedwaaagh",
      "name": "Speedwaaagh!",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#speedwaaagh"
    },
    {
      "id": "taktikal-brigade",
      "name": "Taktikal Brigade",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#taktikal-brigade"
    },
    {
      "id": "war-horde",
      "name": "War Horde",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/orks#war-horde"
    }
  ],
  "astartes": [
    {
      "id": "1st-company-task-force",
      "name": "1st Company Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#1st-company-task-force"
    },
    {
      "id": "angelic-inheritors",
      "name": "Angelic Inheritors",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#angelic-inheritors"
    },
    {
      "id": "anvil-siege-force",
      "name": "Anvil Siege Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#anvil-siege-force"
    },
    {
      "id": "armoured-speartip",
      "name": "Armoured Speartip",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#armoured-speartip"
    },
    {
      "id": "bastion-task-force",
      "name": "Bastion Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#bastion-task-force"
    },
    {
      "id": "black-spear-task-force",
      "name": "Black Spear Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#black-spear-task-force"
    },
    {
      "id": "blade-of-ultramar",
      "name": "Blade of Ultramar",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#blade-of-ultramar"
    },
    {
      "id": "boarding-strike",
      "name": "Boarding Strike",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#boarding-strike"
    },
    {
      "id": "ceramite-sentinels",
      "name": "Ceramite Sentinels",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#ceramite-sentinels"
    },
    {
      "id": "champions-of-fenris",
      "name": "Champions of Fenris",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#champions-of-fenris"
    },
    {
      "id": "companions-of-vehemence",
      "name": "Companions of Vehemence",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#companions-of-vehemence"
    },
    {
      "id": "company-of-hunters",
      "name": "Company of Hunters",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#company-of-hunters"
    },
    {
      "id": "emperor-s-shield",
      "name": "Emperor’s Shield",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#emperor-s-shield"
    },
    {
      "id": "firestorm-assault-force",
      "name": "Firestorm Assault Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#firestorm-assault-force"
    },
    {
      "id": "forgefather-s-seekers",
      "name": "Forgefather’s Seekers",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#forgefather-s-seekers"
    },
    {
      "id": "gladius-task-force",
      "name": "Gladius Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#gladius-task-force"
    },
    {
      "id": "godhammer-assault-force",
      "name": "Godhammer Assault Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#godhammer-assault-force"
    },
    {
      "id": "hammer-of-avernii",
      "name": "Hammer of Avernii",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#hammer-of-avernii"
    },
    {
      "id": "headhunter-task-force",
      "name": "Headhunter Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#headhunter-task-force"
    },
    {
      "id": "inner-circle-task-force",
      "name": "Inner Circle Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#inner-circle-task-force"
    },
    {
      "id": "ironstorm-spearhead",
      "name": "Ironstorm Spearhead",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#ironstorm-spearhead"
    },
    {
      "id": "liberator-assault-group",
      "name": "Liberator Assault Group",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#liberator-assault-group"
    },
    {
      "id": "librarius-conclave",
      "name": "Librarius Conclave",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#librarius-conclave"
    },
    {
      "id": "lion-s-blade-task-force",
      "name": "Lion’s Blade Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#lion-s-blade-task-force"
    },
    {
      "id": "orbital-assault-force",
      "name": "Orbital Assault Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#orbital-assault-force"
    },
    {
      "id": "pilum-strike-team",
      "name": "Pilum Strike Team",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#pilum-strike-team"
    },
    {
      "id": "rage-cursed-onslaught",
      "name": "Rage-cursed Onslaught",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#rage-cursed-onslaught"
    },
    {
      "id": "reclamation-force",
      "name": "Reclamation Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#reclamation-force"
    },
    {
      "id": "saga-of-the-beastslayer",
      "name": "Saga of the Beastslayer",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#saga-of-the-beastslayer"
    },
    {
      "id": "saga-of-the-bold",
      "name": "Saga of the Bold",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#saga-of-the-bold"
    },
    {
      "id": "saga-of-the-great-wolf",
      "name": "Saga of the Great Wolf",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#saga-of-the-great-wolf"
    },
    {
      "id": "saga-of-the-hunter",
      "name": "Saga of the Hunter",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#saga-of-the-hunter"
    },
    {
      "id": "shadowmark-talon",
      "name": "Shadowmark Talon",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#shadowmark-talon"
    },
    {
      "id": "shield-of-the-void",
      "name": "Shield of the Void",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#shield-of-the-void"
    },
    {
      "id": "spearpoint-task-force",
      "name": "Spearpoint Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#spearpoint-task-force"
    },
    {
      "id": "stormlance-task-force",
      "name": "Stormlance Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#stormlance-task-force"
    },
    {
      "id": "terminator-assault",
      "name": "Terminator Assault",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#terminator-assault"
    },
    {
      "id": "the-angelic-host",
      "name": "The Angelic Host",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#the-angelic-host"
    },
    {
      "id": "the-lost-brethren",
      "name": "The Lost Brethren",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#the-lost-brethren"
    },
    {
      "id": "unforgiven-task-force",
      "name": "Unforgiven Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#unforgiven-task-force"
    },
    {
      "id": "vanguard-spearhead",
      "name": "Vanguard Spearhead",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#vanguard-spearhead"
    },
    {
      "id": "vindication-task-force",
      "name": "Vindication Task Force",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#vindication-task-force"
    },
    {
      "id": "wrath-of-the-rock",
      "name": "Wrath of the Rock",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#wrath-of-the-rock"
    },
    {
      "id": "wrathful-procession",
      "name": "Wrathful Procession",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/space-marines#wrathful-procession"
    }
  ],
  "nids": [
    {
      "id": "assimilation-swarm",
      "name": "Assimilation Swarm",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#assimilation-swarm"
    },
    {
      "id": "biotide",
      "name": "Biotide",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#biotide"
    },
    {
      "id": "boarding-swarm",
      "name": "Boarding Swarm",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#boarding-swarm"
    },
    {
      "id": "crusher-stampede",
      "name": "Crusher Stampede",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#crusher-stampede"
    },
    {
      "id": "infestation-swarm",
      "name": "Infestation Swarm",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#infestation-swarm"
    },
    {
      "id": "invasion-fleet",
      "name": "Invasion Fleet",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#invasion-fleet"
    },
    {
      "id": "subterranean-assault",
      "name": "Subterranean Assault",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#subterranean-assault"
    },
    {
      "id": "synaptic-nexus",
      "name": "Synaptic Nexus",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#synaptic-nexus"
    },
    {
      "id": "tyranid-attack",
      "name": "Tyranid Attack",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#tyranid-attack"
    },
    {
      "id": "unending-swarm",
      "name": "Unending Swarm",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#unending-swarm"
    },
    {
      "id": "vanguard-onslaught",
      "name": "Vanguard Onslaught",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#vanguard-onslaught"
    },
    {
      "id": "warrior-bioform-onslaught",
      "name": "Warrior Bioform Onslaught",
      "rulesUrl": "https://wahapedia.ru/wh40k10ed/factions/tyranids#warrior-bioform-onslaught"
    }
  ]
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

export function getUnitRulesUrl(
  factionId: string,
  datasheetUrl?: string,
): string | undefined {
  if (datasheetUrl) return datasheetUrl
  return factionRulesHub[factionId]?.[0]?.href
}
