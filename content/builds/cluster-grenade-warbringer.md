---
title: Cluster Grenade Warbringer
class: Warrior
ascendancy: Warbringer
author: Exile Codex
updated: 2026-11-08
patch: 0.5.5
legacy: true
source:
  title: "Forbidden Rites ladder: Warbringer using Cluster Grenade"
  author: Dein_Nachbar_Singt (poe.ninja)
  url: https://poe.ninja/poe2/builds/forbiddenrites/character/DeaDrecome-4892/Dein_Nachbar_Singt
  updated: 2026-10-17
origin: ladder
summary: Crossbow Warbringer that fires Cluster and Voltaic Grenades from a distance while Ancestral Spirits and Encase in Jade hold the line.
tags: [crossbow, grenade, fire, lightning, ranged]
damage: Fire / Lightning
playstyle: Ranged attack
difficulty: medium
budget: high
pros:
  - "Very consistent setup: almost every player links the same supports"
  - Grenades hit large areas from a safe distance
  - Ancestral Spirits and Encase in Jade add help and protection
cons:
  - "Drawn from a level 98 ladder character: Mageblood is out of reach for most players"
  - "No written source guide: the campaign comes from a Maxroll leveling guide for another build"
  - Grenades need a moment to land, which takes practice on moving bosses
skills:
  - gem: Cluster Grenade
    supports: [Fire Attunement, Multishot II, Payload, Rakiata's Flow]
    note: Main skill, fired from Mortar Cannon; Multishot II and Payload on 99% of these players
  - gem: Mortar Cannon
    supports: []
    note: Fires the socketed grenade
  - gem: Ancestral Spirits
    supports: [Culling Strike II, Surprise Attack, Minion Mastery, Armour Demolisher II]
    note: Warbringer skill from Answered Call (every player in this group takes it)
  - gem: Voltaic Grenade
    supports: [Lightning Attunement, Shock, Payload, Elemental Armament II]
    note: Second grenade for lightning damage and shock; used by 91% of these players
  - gem: Crossbow Shot
    supports: [Rage I, Rapid Attacks I]
    note: Basic crossbow attack
  - gem: Encase in Jade
    supports: [Rapid Casting II, Prolonged Duration II]
    note: Defensive skill tied to the Jade Heritage notable
  - gem: Time of Need
    supports: [Cooldown Recovery II, Vitality II]
    note: Emergency recovery
  - gem: Leap Slam
    supports: []
  - gem: Eternal Rage
    supports: []
gemPriority:
  skills:
    - label: "Act I"
      gems: [Boneshatter, Shockwave Totem, Perfect Strike, Infernal Cry, Frost Bomb]
    - label: "Act Ii"
      gems: [Leap Slam, Forge Hammer]
    - label: "Act Iii"
      gems: [Hammer of the Gods, Earthshatter, Seismic Cry]
  spirit:
    - label: "Act I"
      gems: [Herald of Ash]
    - label: "Act Iii"
      gems: [Scavenged Plating]
  supports:
    - label: "ACT I (Rapid Twice)"
      gems: [Impact Shockwave, Concentrated Area, Rapid Attacks I, Magnified Area I, Overabundance I, Window of Opportunity I]
    - label: "Act Ii"
      gems: [Execute I, Brink I, Rapid Attacks I, Fist of War I, Crater]
    - label: "Act Iii+"
      gems: [Branching Fissures I, Fist of War II, Execute II, Urgent Totems II, Cannibalism I, Rapid Attacks II]
levelingSource:
  title: "Boneshatter Titan Build Guide"
  url: https://maxroll.gg/poe2/build-guides/boneshatter-titan-leveling-guide
leveling:
  - steps:
      - name: "Act 1"
        skills:
          - gem: "Mace Strike"
            supports: [Concentrated Area, Rapid Attacks I]
          - gem: "Boneshatter"
            supports: [Impact Shockwave, Magnified Area I]
          - gem: "Rolling Slam"
            supports: [Rapid Attacks I]
          - gem: "Shockwave Totem"
            supports: [Overabundance I, Execute I]
          - gem: "Infernal Cry"
          - gem: "Perfect Strike"
            supports: [Rapid Attacks I, Window of Opportunity I]
          - gem: "Herald of Ash"
          - gem: "Frost Bomb"
      - name: "Act 2"
        skills:
          - gem: "Mace Strike"
            supports: [Concentrated Area, Rapid Attacks I]
          - gem: "Boneshatter"
            supports: [Impact Shockwave, Magnified Area I]
          - gem: "Rolling Slam"
            supports: [Rapid Attacks I]
          - gem: "Forge Hammer"
            supports: [Fist of War I, Execute I]
          - gem: "Shockwave Totem"
            supports: [Overabundance I, Execute I]
          - gem: "Infernal Cry"
            supports: [Raging Cry]
          - gem: "Leap Slam"
            supports: [Brink I, Crater]
          - gem: "Herald of Ash"
      - name: "Act 3+"
        skills:
          - gem: "Mace Strike"
            supports: [Rapid Attacks I, Armour Break, Armour Demolisher I]
          - gem: "Boneshatter"
            supports: [Impact Shockwave, Magnified Area I]
          - gem: "Forge Hammer"
            supports: [Fist of War II, Execute II, Branching Fissures I]
          - gem: "Shockwave Totem"
            supports: [Overabundance I, Urgent Totems III]
          - gem: "Infernal Cry"
            supports: [Raging Cry]
          - gem: "Leap Slam"
            supports: [Brink I, Crater, Rapid Attacks II]
          - gem: "Herald of Ash"
            supports: [Cannibalism I]
          - gem: "Scavenged Plating"
            supports: [Prolonged Duration I]
          - gem: "Hammer of the Gods"
            supports: [Fist of War I, Heavy Swing]
          - gem: "Seismic Cry"
            supports: [Raging Cry]
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: conversion
gear:
  gloves:
    base: Blacksteel Gauntlets
    mods: [Adds 17 to 31 Physical Damage to Attacks, 90% increased Armour and Evasion, +134 to maximum Life, +2 to Level of all Projectile Skills, +36% to Cold Resistance, 18% increased Rarity of Items found]
    runes: ["Perfect Body Rune: +75 to maximum Life", "Kolr's Hunt: Can roll Marksman modifiers"]
    ladder:
      - name: Rare Gloves
        pct: 99
      - name: Maligaro's Virtuosity
        pct: 0
      - name: Painter's Servant
        pct: 0
  boots:
    base: Vaal Greaves
    mods: [35% increased Movement Speed, 91% increased Armour, +100 to maximum Life, +27% to Chaos Resistance, +38% to Fire Resistance, 16% increased Rarity of Items found]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed", "Perfect Body Rune: +75 to maximum Life"]
    ladder:
      - name: Rare Boots
        pct: 100
  ring1:
    base: Topaz Ring
    implicits: [+22% to Lightning Resistance]
    mods: [Adds 13 to 23 Physical Damage to Attacks, Adds 29 to 44 Fire damage to Attacks, +124 to maximum Life, +32% to Lightning Resistance, 20.9 Life Regeneration per second, +14% to Lightning and Chaos Resistances]
    ladder:
      - name: Rare Ring
        pct: 99
      - name: Kalandra's Touch
        pct: 11
      - name: Ventor's Gamble
        pct: 1
      - name: Andvarius
        pct: 1
  belt:
    unique: Mageblood
    ladder:
      - name: Rare Belt
        pct: 61
      - name: Mageblood
        pct: 31
      - name: Headhunter
        pct: 6
      - name: Ryslatha's Coil
        pct: 1
  body:
    base: Ornate Plate
    implicits: [Regenerate 2.3% of maximum Life per second]
    mods: [107% increased Armour, +61 to Spirit, +40% to Lightning Resistance, +33% of Armour also applies to Elemental Damage, 26.4 Life Regeneration per second, +290 to Armour]
    runes: ["Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield", "Soul Core of Jiquani: 5% increased maximum Life", "+50% of Armour also applies to Elemental Damage", "Amanamu's Gaze: +2 to Armour per 1 Spirit"]
    ladder:
      - name: Rare Body Armour
        pct: 95
      - name: Morior Invictus
        pct: 2
      - name: Reverie
        pct: 1
      - name: The Brass Dome
        pct: 1
  weapon2:
    unique: Frostbreath
    ladder:
      - name: Rare Crossbow
        pct: 98
      - name: Sculpted Suffering
        pct: 4
      - name: Rare Talisman
        pct: 3
      - name: Frostbreath
        pct: 2
  ring2:
    base: Gold Ring
    implicits: [10% increased Rarity of Items found]
    mods: [Adds 12 to 24 Physical Damage to Attacks, +107 to maximum Life, +41% to Fire Resistance, +48% to Cold Resistance, 19% increased Rarity of Items found, 16% increased Rarity of Items found]
    ladder:
      - name: Rare Ring
        pct: 99
      - name: Kalandra's Touch
        pct: 11
      - name: Ventor's Gamble
        pct: 1
      - name: Andvarius
        pct: 1
  helmet:
    base: Imperial Greathelm
    mods: [17% increased Rarity of Items found, +215 to Armour, 39% increased Armour, +215 to maximum Life, +45% to Fire Resistance, +36% of Armour also applies to Elemental Damage]
    runes: ["Tzamoto's Soul Core of Ferocity: +4 to Maximum Rage", "Raven-Touched Shard: Raven-Touched"]
    ladder:
      - name: Rare Helmet
        pct: 96
      - name: Alpha's Howl
        pct: 2
      - name: Constricting Command
        pct: 1
      - name: Decree of Acuity
        pct: 0
  weapon:
    base: Siege Crossbow
    implicits: [Grenade Skills Fire an additional Projectile]
    mods: [Adds 53 to 91 Physical Damage, 169% increased Physical Damage, +5 to Level of all Projectile Skills, 73% increased Physical Damage, +165 to Accuracy Rating, 16% increased Attack Speed, +2 to maximum number of Summoned Ballista Totems]
    runes: ["2× Perfect Iron Rune: 40% increased Physical Damage", "Jiquani's Soul Core of Munitions: +1 to Level of all Grenade Skill Gems"]
    ladder:
      - name: Rare Crossbow
        pct: 98
      - name: Sculpted Suffering
        pct: 4
      - name: Rare Talisman
        pct: 3
      - name: Frostbreath
        pct: 2
  amulet:
    unique: Fireflower
    ladder:
      - name: Fireflower
        pct: 74
      - name: Idol of Uldurn
        pct: 15
      - name: Rare Amulet
        pct: 10
      - name: Astramentis
        pct: 1
passives:
  attribute: str
  path:
    - "Relentless"
    - "Sturdy Metal"
    - "Blazing Arms"
    - "Crushing Verdict"
    - "Ichlotl's Inferno"
    - "Heatproof"
    - "Tawhoa's Cultivation"
    - "Blood Magic"
    - "Tempered Defences"
    - "The Molten One's Gift"
    - "Battle Trance"
    - "Demolitionist"
    - "Impact Force"
    - "Fortified Location"
    - "Artillery Strike"
    - "Repeating Explosives"
    - "Ancestral Alacrity"
    - "Ancient Aegis"
  ascendancy: [Jade Heritage, Answered Call, Wooden Wall, Anvil's Weight]
farming:
  clear: 3
  single: 2
  tank: 2
  speed: 2
  style: ranged
  traits: [armour]
---

## How It Works

This page is drawn from the poe.ninja ladder rather than a written guide: 293 Warbringer characters use [[Cluster Grenade]], and the reference character is level 98. They agree on almost everything: **Multishot II and Payload are on 99%** of them and Fire Attunement on 89%. Payload gives each grenade a chance to go off again, at the cost of a longer cooldown, and Multishot II fires more of them.

The reference character puts Cluster Grenade in [[Mortar Cannon]], a totem that fires the socketed grenade for you. [[Voltaic Grenade]] (90%) adds lightning damage and shocks, and Oil Grenade (38%) is a common third grenade. [[Crossbow Shot]] fills the gaps between cooldowns.

The Warbringer ascendancy turns totems into defence and help:
- **Answered Call (100%)** gives one more totem and triggers [[Ancestral Spirits]] every time you summon one.
- **Wooden Wall (97%)** takes 20% of the damage from hits from your nearest totem's life before yours.
- **Jade Heritage (89%)** builds Jade stacks every second and grants [[Encase in Jade]], an emergency defensive spell.
- **Anvil's Weight (89%)** breaks armour equal to 10% of hit damage, so the physical part of the grenades hits harder.

Blood Magic (95%) removes mana: skills cost life instead, so life on gear and the leech or recovery on the tree matter more.

## Leveling

No ladder character shows a campaign, so the leveling steps on this page come from Maxroll's Boneshatter Titan leveling guide, a Warrior route with maces, Boneshatter and Shockwave Totem. The tree and ascendancy above are endgame choices: follow the leveling guide's tree during the campaign.

Pick up a crossbow and switch to grenades once you have Cluster Grenade and a good crossbow. Take Answered Call and Wooden Wall first: the totem soaks damage as soon as Mortar Cannon is down. Blood Magic is easier once you have enough life and life recovery.

## Playstyle

**Mapping.** Drop Mortar Cannon ahead of you, fire Cluster Grenade and Voltaic Grenade into packs, and keep moving: the totem and Ancestral Spirits finish what is left.

**Bossing.** Place Mortar Cannon close to the boss so Wooden Wall keeps working, then alternate Cluster Grenade and Voltaic Grenade as their cooldowns come back. Grenades take a moment to land: aim where the boss will be. Cast Encase in Jade before big hits and keep [[Time of Need]] for emergencies.

## Endgame Progression

**First maps.**
- A Siege Crossbow with high physical damage and + to projectile skill levels carries the damage.
- Fireflower (74%) is cheap and adds levels to fire skills, but you take 100 fire damage each time you ignite: keep fire resistance capped.
- Rings and gloves with added physical and fire damage to attacks, life and resistances. Armour body armour with Spirit.

**Endgame.**
- Heart of the Well (66%), From Nothing (51%) and Prism of Belief (36%) are the common jewels, Rite of Passage (48%) and Forsaken Bangle (20%) the common charms.
- Iron Reflexes (47%) is a frequent keystone for evasion and armour gear.
- [[Mageblood]] (32%) is a luxury, worn by the reference character but not required.

## Gear Priorities

A strong crossbow first, then life (Blood Magic pays costs with it), capped resistances and armour. Added physical and fire damage to attacks on rings and gloves, Spirit on the body armour, and movement speed on boots.

## FAQ

**Why do my skills cost life?** Blood Magic (95%) converts mana costs to life costs. Life leech, life regeneration and Time of Need cover it.

**Where do Ancestral Spirits come from?** Answered Call triggers them each time you summon a totem, so placing Mortar Cannon often keeps them coming.

**Why does my totem die fast?** Wooden Wall sends 20% of the hits you take to it. Give it room, and summon a new one when it falls.
