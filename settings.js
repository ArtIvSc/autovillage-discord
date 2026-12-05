// AutoVillage — game settings. Edit a value, save the file, reload the game (F5).
// F3 (developer menu) -> "Game settings" edits these live and can save / download a new copy of this file.
// Times are in seconds, distances in tiles, speeds in tiles per second, shares from 0 to 1.
window.AV_SETTINGS = {
  field: {
    startSize: 2,   // starting field is N x N tiles (even number); a ring is added when every tile is taken
  },
  start: {
    buildings: ['builderHouse', 'knightHouse', 'hospital', 'jail', 'turret'],   // starting village: builderHouse, knightHouse, hospital, jail, turret (repeats allowed)
    delay: 2,   // the starting buildings appear this long after the game starts
    finishTime: 1,   // and finish themselves this long after appearing
  },
  choice: {
    interval: 15,   // a new pair of choice buttons every N s; an unanswered pair fires one option at random
    weights: {   // Идеи 2026-11-25: how often each option comes up in the pair (relative weights; 0 = never)
      builderHouse: 3,
      knightHouse: 3,
      hospital: 2,
      jail: 2,
      turret: 2,
      archerTower: 2,
      hideout: 1.5,
      commandPost: 1,
      farm: 2,
      well: 1.5,
      tavern: 1,
      wall: 0.1,   // rare construction choice
      meteor: 1,
      plague: 1,
      quake: 1,
      fire: 1,
      freeze: 1,
      lightning: 1,
      celestial: 0.3,
      unroad: 0.5,
      move: 0.7,
    },
  },
  waves: {
    first: 1,   // first wave warning at this time
    warning: 2,   // delay before enemies arrive after each wave announcement
    spacing: 0.25,   // time between the enemies of one wave
    // Идеи 2026-11-24 (adaptive waves, user decision: replaces the fixed list): enemies per wave =
    // village strength x perStrength x (1 + growth x (wave - 1)), at least min, at most max
    min: 1,   // smallest wave
    max: 60,   // biggest wave
    perStrength: 0.25,   // enemies per strength point
    growth: 0.15,   // each wave is this much bigger for the same strength
    strength: {
      villager: 1,   // strength of a level-1 worker (Builder, Jailer, Medic, Farmer)
      fighter: 2,   // ... of a level-1 Knight, Archer, Assassin or Commander
      heavyKnight: 4,   // ... of a level-1 Heavy Knight
      perLevel: 0.5,   // + this share of it per level above 1
      turret: 2,   // per finished Turret
      jail: 1,   // per finished Jail
      hospital: 1,   // per finished Hospital
    },
    mix: {
      goblin: {
        from: 2,   // from this wave on ...
        share: 0.25,   // ... each wave enemy is a Goblin with this chance (the rest of the mix: Cyclopes)
      },
      mage: {
        from: 3,
        share: 0.2,
      },
      golem: {
        from: 4,
        share: 0.1,
      },
      shaman: {
        from: 5,
        share: 0.1,
      },
      ship: {   // Идеи 2026-11-25: the Flying Ship
        from: 6,
        share: 0.04,
      },
    },
  },
  trickle: {
    interval: 2,   // one extra Cyclops every N s ...
    maxAlive: 10,   // ... while fewer than this many of them are alive
  },
  units: {
    merchant: {
      hp: 35,
      speed: 0.75,
    },
    builder: {
      hp: 50,
      sight: 99,   // finds construction sites and damaged buildings this far (99 = whole field)
      speed: 0.3,
      fear: 2,   // gets scared when an enemy comes closer than two tiles
      repair: 5,   // HP repaired per hit (one hit per action interval)
      fearDelay: 2,   // a scared Builder runs to a shelter by itself after this long
      perSite: 2,   // at most this many Builders work on one building
    },
    knight: {
      hp: 40,
      sight: 99,   // attacks enemies this far (99 = whole field)
      speed: 0.3,
      damage: 10,
    },
    jailer: {
      hp: 40,
      sight: 99,   // hunts enemies this far (99 = whole field)
      speed: 0.5,
      damage: 5,   // melee when every Jail is full
      grab: 1,   // grabs an enemy from this distance
      carrySpeed: 0.7,   // speed multiplier while carrying a prisoner
    },
    medic: {
      hp: 40,
      sight: 99,
      speed: 1,   // Идеи 2026-11-23: twice as fast (was 0.5)
      threshold: 0.5,   // carries villagers below this share of HP to a Hospital
      grab: 1,   // picks a patient up from this distance
      carrySpeed: 0.7,   // speed multiplier while carrying a patient
    },
    archer: {
      hp: 30,
      sight: 99,   // shoots enemies this far (99 = whole field)
      speed: 0.3,
      damage: 8,   // damage per arrow
      range: 3,   // shoots from this distance
      every: 1.5,   // one arrow every N s
      arrowSpeed: 4,
    },
    assassin: {
      hp: 30,
      sight: 99,   // hunts ranged enemies (Fire Mages) first, then any enemy
      speed: 0.8,
      damage: 12,
    },
    commander: {
      hp: 50,
      sight: 99,
      speed: 0.3,
      squad: 5,   // gathers up to this many fighters (Knights, Archers, Assassins, Heavy Knights); the Commander itself doesn't fight
      recruit: 99,   // picks free fighters within this distance (99 = whole field)
      fight: 3,   // the squad fights enemies this close to the Commander
      lead: 2.5,   // stops this far from the enemy group it leads the squad to
      rally: 2,   // average distance for ready fighters, with a five-game-second wait limit
      danger: 1.5,   // an enemy this close (or a hit in the last 2 s) sends it back to its squad
      keepApart: 4,   // Commanders keep at least this far from each other
    },
    heavyKnight: {
      hp: 120,
      sight: 99,
      speed: 0.25,
      damage: 12,   // to every enemy within the radius ...
      radius: 1,   // ... around it
      every: 1.5,   // ... every N s
      size: 1.7,
    },
    waterCarrier: {
      hp: 40,
      sight: 99,
      speed: 0.4,
    },
    farmer: {
      hp: 40,
      sight: 99,
      speed: 0.4,
      plant: 3,   // time to sow a farm
      harvest: 3,   // time to bring the harvest in
    },
    cyclops: {
      hp: 50,
      speed: 0.1,
      damage: 3,
      size: 1,   // scales the sprite and the area where the player can grab it
    },
    goblin: {
      hp: 20,
      speed: 0.35,
      damage: 2,
      size: 0.5,
    },
    golem: {
      hp: 150,
      speed: 0.05,
      damage: 3,
      size: 1.5,
    },
    mage: {
      hp: 30,
      speed: 0.12,
      damage: 5,   // fireball damage to everything in the blast
      size: 0.8,
      range: 2,   // shoots from this distance (was 3), and only once it is on the field
      every: 2,   // one fireball every N s
      blast: 0.6,   // blast radius
      fireballSpeed: 3,
    },
    shaman: {
      hp: 35,
      speed: 0.18,
      size: 0.8,
      damage: 1,   // melee fallback when no fighter remains in its realm squad
      heal: 8,   // HP healed to a wounded enemy ...
      every: 2,   // ... every N s
      range: 2,   // from this distance
    },
    ship: {   // Идеи 2026-11-25: flies over walls and drops enemies in the village; only arrows (Archers, Turrets) and skills reach it
      hp: 60,
      speed: 0.15,
      size: 1.6,
      carryMin: 4,   // it lands (or is shot down) and lets out carryMin ... carryMax enemies (no Golems)
      carryMax: 7,
    },
  },
  actions: {
    interval: 1,   // every unit hits / builds / repairs once per N s
    range: 0.6,   // ... from this distance
    dropRadius: 0.9,   // a dropped unit enters a building if released this close to it
    spacing: 0.5,   // villagers keep about this far apart (gentle push; enemies pass through)
    autoHeal: 0.3,   // villagers below this share of HP walk to a free Hospital bed by themselves
  },
  buildings: {
    buildWork: 5,   // hits a Builder needs to finish a construction site
    produce: 3,   // a finished house trains its villager after N s
    respawn: 30,   // a house / Jail brings its dead villager back after N s
    builderHouse: {
      hp: 20,
      shelter: 3,   // villagers it can shelter
    },
    market: {
      hp: 40,
      size: 2,   // tiles per side
    },
    knightHouse: {
      hp: 50,
      shelter: 3,
    },
    hospital: {
      hp: 50,
      beds: 3,
      heal: 6,   // HP healed ...
      every: 0.5,   // ... every N s
    },
    jail: {
      hp: 50,
      damage: 15,   // damage to the prisoner ...
      every: 3,   // ... every N s
    },
    archerTower: {
      hp: 40,
      shelter: 3,
    },
    hideout: {
      hp: 30,
      shelter: 3,
    },
    commandPost: {
      hp: 40,
      shelter: 3,
    },
    tavern: {   // Идеи 2026-11-25 (culture): villagers near it get more XP
      hp: 30,
      radius: 3,   // villagers within this many tiles of a finished Tavern ...
      xpNear: 0.25,   // ... get this much more XP (on top of the Town Hall / Castle bonus)
    },
    well: {
      hp: 30,
      rate: 1,   // water per second, filling by itself ...
      cap: 100,   // ... up to this much
    },
    farm: {
      hp: 40,
      size: 2,   // tiles per side
      grow: 60,   // wheat ripens this long after sowing
      yield: 100,   // food per harvest (Идеи 2026-11-24: 100; was 10000, before that 20)
    },
    townHall: {
      hp: 150,
      size: 2,
      fieldSize: 6,   // appears in the centre once the field reaches N x N
      xpBonus: 0.5,   // villagers get this much more XP while it stands (+50%)
    },
    castle: {
      hp: 300,
      size: 4,
      fieldSize: 12,   // replaces the Town Hall once the field reaches N x N
      xpBonus: 0.5,   // keeps the Town Hall's XP bonus
      volleyEvery: 5,   // trebuchet: a volley every N s at an enemy near the village edge ...
      stones: 5,   // ... of this many stones ...
      stoneDamage: 12,   // ... each hurting enemies ...
      stoneRadius: 0.5,   // ... this close to where it lands
      spread: 0.8,   // stones land up to this far from the target
      edgeRange: 2.5,   // targets enemies this close to the village edge (the wall, or the field border)
    },
    turret: {
      hp: 50,
      damage: 20,   // damage per arrow
      every: 2,   // one arrow every N s
      range: 3,   // shoots at Cyclopes this close
      arrowSpeed: 3,
    },
  },
  levels: {
    xpBase: 10,   // XP from level L to L+1 = xpBase x L x L
    knightXp: 10,   // XP a Knight / Archer / Assassin gets per enemy it kills
    knightHp: 5,   // Knight / Archer / Assassin max HP per level
    builderWorkPerXp: 5,   // a Builder gets 1 XP per N hits of building / HP repaired
    builderBonus: 0.05,   // Builder build / repair speed per level (+5%)
    jailerSpeedBonus: 0.05,   // Jailer move speed per level (+5%)
  },
  events: {
    meteor: {
      hide: 5,   // time to hide villagers before the meteors fall
      count: 10,
      gap: 0.3,   // time between meteors
      damage: 30,
      radius: 0.9,
      after: 3,   // exits stay closed this long after the last meteor
    },
    plague: {
      contactTime: 3,   // follow the same healthy target before spreading the plague
      duration: 30,
      patients: 1,   // villagers that fall sick at the start
      zeroSpeed: 1.5,   // the first patients move this much faster while the plague lasts
      damagePerSecond: 1,   // HP the sick lose per second outside the Hospital
    },
    quake: {
      duration: 5,   // shaking time; every building is hit once during it
      maxDamage: 0.5,   // random damage up to this share of the building's max HP
    },
  },
  food: {
    // Идеи 2026-11-24 (rework): no hunger. Food stays at the Farm it grew on; while the next crop grows the Farmer
    // treats villagers with it: a treat costs this much food (per villager type) ...
    builder: 1,
    knight: 2,
    jailer: 1,
    medic: 1,
    archer: 1,
    assassin: 1,
    commander: 2,
    heavyKnight: 3,
    farmer: 1,
    carry: 6,   // the Farmer takes up to this much food from the Farm per trip (the store goes down only then)
    duration: 30,   // ... and lasts this long:
    fighterBonus: 1.5,   // fighters (Knight, Archer, Assassin, Commander, Heavy Knight) hit this much harder
    workerBonus: 1.5,   // everyone else runs this much faster
  },
  roads: {
    work: 3,   // time a Builder needs to pave one tile (idle Builders pave free tiles next to buildings)
    speed: 1.5,   // villagers walk this much faster on a road
    hp: 20,   // a road tile's health (roads are no longer damaged by enemies or meteors since 2026-11-24)
  },
  towns: {   // the capital sends Builders through its gates; grown villages then send their own
    roadBase: 20,   // minimum length to the first additional village
    roadStep: 10,   // each subsequent founding road gets longer
    roadVariance: 10,   // additional random length, inclusive
    branchRoadLength: [10, 30],   // roads from secondary villages, including bends
    startSize: 2,   // a new village starts as N x N tiles at the end of the road and grows by rings as buildings are placed
    buildEvery: [15, 30],   // independent project schedule for each village
    branchSizeRange: [5, 10],   // first child settlement threshold, rounded to an available even field size
    branchSizeStep: 10,   // each additional child adds this to both limits of the threshold range
  },
  phase2: {   // realm phase: buildings come by themselves, the bar shows decisions
    secessionChecks: 3,   // consecutive diplomatic checks a formerly annexed village can endure
    conquestSupplyGrace: 90,   // minimum seconds before a conquered district can accrue hardship
    hostileRaidEvery: 90,   // minimum recovery time between attacks by a hostile village
    roadSecessionDelay: 90,   // continuous seconds without a road before a capital district separates
    secessionHappiness: 0.5,   // minimum happy share for an annexed village to remain stable
    tradeCargo: 20,   // most food or water carried per trip
    tradeReserve: 20,   // minimum stock the capital keeps before exporting
    recruitsPerBuilding: 5,   // concurrent fighters produced by each active military building
    startVillages: 1,   // founded villages beyond the capital needed to start the realm phase
    buildEvery: [15, 30],   // a new building (site) every 15-30 s
    decisionEvery: [30, 60],   // a new decision every 30-60 s
    decisionTime: 20,   // time to answer; then the second answer (refuse / decline / ignore) happens
    budgetApplyDelay: 30,   // game seconds before a confirmed realm budget takes effect
    patrolMargin: 1.5,   // soldiers patrol outside the village boundary
    defenseReach: 3,    // the farthest a defender pursues a threat beyond the village
    defenseSight: 5,    // a defender breaks patrol only when a threat is this close
    squadWarningRange: 12,   // squads receive warnings this far beyond the settlement
    squadDefenseRatio: 1.25,   // defenders sent for each point of enemy strength
    squadSpacing: 0.33,   // base distance between marching formation positions
    squadPatrolRange: [1, 5],   // distance from the village edge to a nearby random patrol stop
    squadPatrolPause: 1.5,   // game seconds to wait at each patrol stop
    squadFight: 3,   // squad members fight enemies this close to their leader, otherwise keep formation
    enemySquadMin: 10,   // phase-2 wave enemies come in squads of this many ...
    enemySquadMax: 20,   // ... to this many, with the wave's mix of enemy types
    budget: {   // Идеи 2026-11-25: default shares (%) of what is built by itself; the player sets them in the Budget panel
      military: 50,
      food: 35,
      culture: 15,
    },
    groups: {   // which buildings each budget share pays for
      military: ['knightHouse', 'archerTower', 'hideout', 'commandPost', 'jail', 'turret'],
      food: ['farm', 'well', 'builderHouse', 'hospital'],
      culture: ['tavern'],
    },
    autoBuild: {   // weights of the buildings that come by themselves (within their budget share)
      builderHouse: 2,
      knightHouse: 2,
      archerTower: 2,
      hideout: 1,
      commandPost: 1,
      jail: 1,
      hospital: 1,
      turret: 2,
      farm: 2,
      well: 1,
      tavern: 1,
    },
  },
  water: {   // Идеи 2026-11-24: the Well and its Water Carrier (like the Farm and the Farmer; portions = food portions)
    carry: 6,   // water per bucket
    duration: 30,   // a drink lasts this long ...
    heal: 1,   // ... and heals this many HP per second
  },
  wall: {
    villagerSpeed: 0.5,   // movement through completed solid wall tiles
    hp: 80,   // health of a stone wall tile / gate; at 0 it breaks and Builders rebuild it
    work: 4,   // time a Builder needs to build one stone wall tile (and to repair a broken-down one to full)
    wood: {   // Идеи 2026-11-25: walls before the Castle are wooden (they stay wooden)
      hp: 40,
      work: 2,
    },
    gatesMin: 1,   // gates per side: villagers pass, enemies don't
    gatesMax: 3,
  },
  skills: {
    aimTime: 15,
    radiusPerRing: 0.25,   // every ring the field grows adds this much to every skill's radius
    unroad: {
      tiles: 10,   // the Remove Roads skill clears up to this many road tiles the player taps
    },   // a picked skill waits this long for the player to tap the spot (the choice timer keeps running), then disappears
    fire: {
      radius: 1.5,   // every enemy this close to the tapped point catches fire
      damagePerSecond: 20,   // Идеи 2026-11-24: x4 (was 5)
      duration: 4,
    },
    freeze: {
      radius: 1.5,
      duration: 10,   // frozen enemies can't move or attack
    },
    lightning: {
      radius: 1.2,
      damage: 160,   // instant damage to every enemy in the radius (Идеи 2026-11-24: x4, was 40)
    },
  },
  online: {   // 2026-11-27: nickname + weekly leaderboard (best wave, weeks in Amsterdam time) on the Cloudflare Worker
    api: '',   // the Worker address (the workers.dev one, no slash at the end); empty = offline. Inside Discord the game always uses Discord's /api mapping
  },
};
