---
title: Ice Shot Deadeye
class: Ranger
ascendancy: Deadeye
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: Ice Shot Deadeye Build Guide
  author: aer0 (Maxroll)
  url: https://maxroll.gg/poe2/build-guides/ice-shot-deadeye-build-guide
  updated: 2026-12-23
summary: Cold bow build that shatters packs with Ice Shot's shard bursts and deletes frozen bosses with a perfectly timed Snipe.
tags: [bow, cold, crit, freeze, ranged]
damage: Cold
playstyle: Ranged attack
difficulty: medium
budget: low
tiers:
  starter: A
  endgame: B
  bossing: B
pros:
  - Very fast mapping with excellent coverage
  - Strong single target once Snipe is mastered
  - Evasion and Deflection avoid most incoming hits
cons:
  - Snipe needs precise timing to deal its full damage
  - Damage over time and ground effects hurt evasion-based defences
skills:
  - gem: "Ice Shot"
    supports: [Elemental Armament II, Ricochet II, Ice Bite II, Rapid Attacks II]
    weaponSet: 1
    note: "Main clear and single-target skill"
  - gem: "Snipe"
    supports: [Window of Opportunity II, Concentrated Area, Elemental Armament II, Elemental Focus, Rakiata's Flow]
    weaponSet: 2
    note: "Burst on frozen bosses; release at the perfect timing window"
  - gem: "Ice-Tipped Arrows"
    supports: [Magnified Area II, Elemental Armament II, Short Fuse I, Longshot II]
    weaponSet: 1
    note: Extra clear and freeze buildup
  - gem: "Tornado Shot"
    supports: [Prolonged Duration II, Overabundance II, Durability I]
    weaponSet: 1
    note: Place tornadoes, then shoot through them to split projectiles
  - gem: "Freezing Mark"
    supports: [Mark of Siphoning II, Charged Mark, Prolonged Duration II, Eternal Mark]
    note: "Freezes bosses faster and adds damage once they are frozen"
  - gem: "Barrage"
    supports: [Cooldown Recovery II, Rapid Casting II, Tireless, Reprieve]
    weaponSet: 1
    note: "Empowers the next attacks; use before Snipe and on cooldown while mapping"
  - gem: "Wind Dancer"
    supports: [Blinding Potency, Knockback, Pin, Pinned]
    note: "Evasion buff; knocks back, blinds and pins melee attackers"
  - gem: "Herald of Ice"
    supports: [Magnified Area II, Cold Attunement, Longshot II, Elemental Armament II, Elemental Focus]
    note: Shattering explosions for clear
  - gem: "Projected Mirage"
    supports: [Ice Shot, Elemental Armament II, Rapid Attacks II, Deliberation, Cooldown Recovery II]
    note: "Dodge roll creates a mirage that fires Ice Shot"
  - gem: "Mirage Deadeye"
    supports: [Ice Shot, Elemental Armament II, Rapid Attacks II, Deliberation, Cooldown Recovery II]
    note: "Deadeye mirage that fires Ice Shot with you"
gemPriority:
  skills:
    - label: ""
      gems: [Escape Shot]
    - label: ""
      gems: [Frost Bomb]
    - label: ""
      gems: [Stormcaller Arrow]
    - label: ""
      gems: [Snipe, Ice-Tipped Arrows]
    - label: ""
      gems: [Barrage]
    - label: ""
      gems: [Freezing Salvo]
    - label: ""
      gems: [Ice Shot]
  spirit:
    - label: ""
      gems: [Herald of Ice]
    - label: ""
      gems: [Combat Frenzy]
    - label: ""
      gems: [Wind Dancer]
    - label: ""
      gems: [Rhoa Mount]
  supports:
    - label: "Level 1-5"
      gems: [Rapid Attacks I, Cold Attunement]
    - label: ""
      gems: [Ice Bite I, Freeze, Cold Attunement, Window of Opportunity I, Concentrated Area, Magnified Area I, Elemental Armament I]
leveling:
  - name: "Campaign"
    steps:
      - name: "Level 1-5"
        skills:
          - gem: "Escape Shot"
            supports: [Cold Attunement]
          - gem: "Lightning Arrow"
            supports: [Rapid Attacks I]
          - gem: "Frost Bomb"
      - name: "Level 6-14"
        skills:
          - gem: "Lightning Arrow"
            supports: [Rapid Attacks I, Elemental Armament I]
          - gem: "Escape Shot"
            supports: [Cold Attunement, Freeze]
          - gem: "Freezing Salvo"
            supports: [Cold Attunement, Ice Bite I]
          - gem: "Herald of Ice"
          - gem: "Snipe"
            supports: [Window of Opportunity I, Burgeon I]
          - gem: "Stormcaller Arrow"
            supports: [Lightning Attunement]
          - gem: "Ice-Tipped Arrows"
            supports: [Magnified Area I]
          - gem: "Frost Bomb"
      - name: "Level 15-30"
        skills:
          - gem: "Escape Shot"
            supports: [Cold Attunement, Freeze]
          - gem: "Freezing Salvo"
            supports: [Cold Attunement, Ice Bite I]
          - gem: "Herald of Ice"
            supports: [Cold Attunement, Magnified Area I]
          - gem: "Snipe"
            supports: [Window of Opportunity I, Concentrated Area, Elemental Armament I]
          - gem: "Barrage"
            supports: [Perpetual Charge]
          - gem: "Ice-Tipped Arrows"
            supports: [Magnified Area I, Elemental Armament I]
          - gem: "Freezing Mark"
            supports: [Prolonged Duration I]
          - gem: "Ice Shot"
            supports: [Elemental Armament II, Rapid Attacks I, Gambleshot]
      - name: "Level 31 to Maps"
        skills:
          - gem: "Ice Shot"
            supports: [Elemental Armament I, Cold Attunement, Gambleshot, Rapid Attacks II]
          - gem: "Snipe"
            supports: [Window of Opportunity I, Concentrated Area, Elemental Armament II]
          - gem: "Tornado Shot"
            supports: [Overabundance I]
          - gem: "Ice-Tipped Arrows"
            supports: [Cold Attunement, Magnified Area I, Elemental Armament II]
          - gem: "Freezing Mark"
            supports: [Charged Mark, Mark of Siphoning II]
          - gem: "Herald of Ice"
            supports: [Cold Attunement, Magnified Area I]
          - gem: "Barrage"
            supports: [Cooldown Recovery II]
          - gem: "Wind Dancer"
            supports: [Pin, Pinned]
          - gem: "Projected Mirage"
            supports: [Ice Shot, Elemental Armament II, Cold Attunement, Rapid Attacks II]
          - gem: "Mirage Deadeye"
            supports: [Ice Shot, Elemental Armament II, Cold Attunement, Rapid Attacks II]
      - name: "Early Maps"
        skills:
          - gem: "Ice Shot"
            supports: [Elemental Armament II, Ricochet II, Ice Bite II, Rapid Attacks II]
          - gem: "Snipe"
            supports: [Window of Opportunity II, Concentrated Area, Elemental Armament II, Elemental Focus, Rakiata's Flow]
          - gem: "Ice-Tipped Arrows"
            supports: [Magnified Area II, Elemental Armament II, Short Fuse I, Longshot II]
          - gem: "Tornado Shot"
            supports: [Prolonged Duration II, Overabundance II, Durability I]
          - gem: "Freezing Mark"
            supports: [Mark of Siphoning II, Charged Mark, Prolonged Duration II, Eternal Mark]
          - gem: "Barrage"
            supports: [Cooldown Recovery II, Rapid Casting II, Tireless, Reprieve]
          - gem: "Wind Dancer"
            supports: [Blinding Potency, Knockback, Pin, Pinned]
          - gem: "Herald of Ice"
            supports: [Magnified Area II, Cold Attunement, Longshot II, Elemental Armament II, Elemental Focus]
          - gem: "Projected Mirage"
            supports: [Ice Shot, Elemental Armament II, Rapid Attacks II, Deliberation, Cooldown Recovery II]
          - gem: "Mirage Deadeye"
            supports: [Ice Shot, Elemental Armament II, Rapid Attacks II, Deliberation, Cooldown Recovery II]
    rotations:
      - name: "Bossing"
        steps:
          - gem: "Ice-Tipped Arrows"
          - gem: "Tornado Shot"
          - gem: "Ice Shot"
            label: "Use until Boss is frozen"
          - gem: "Barrage"
          - gem: "Snipe"
            label: "Use Only on Frozen Boss"
      - name: "Mapping"
        steps:
          - gem: "Barrage"
          - gem: "Ice-Tipped Arrows"
          - gem: "Tornado Shot"
          - gem: "Ice Shot"
rotations:
  - name: "Bossing"
    steps:
      - gem: "Ice-Tipped Arrows"
      - gem: "Tornado Shot"
      - gem: "Ice Shot"
        label: "Use until Boss is frozen"
      - gem: "Barrage"
      - gem: "Snipe"
        label: "Use Only on Frozen Boss"
  - name: "Mapping"
    steps:
      - gem: "Barrage"
      - gem: "Ice-Tipped Arrows"
      - gem: "Tornado Shot"
      - gem: "Ice Shot"
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: conversion
gear:
  weapon:
    base: Guardian Bow
    mods: [High Physical DPS, Increased Attack Speed, Critical Hit Chance, Additional Arrow]
    runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
  offhand:
    base: Volant Quiver
    mods: [Adds Cold Damage to Attacks, Adds Physical Damage to Attacks, Increased Damage with Bow Skills, Attack Critical Hit Chance, Critical Damage Bonus, +Level of all Projectile Skills]
  helmet:
    base: Freebooter Cap
    mods: [Evasion Rating, Deflection, +Maximum Life, Critical Hit Chance]
  body:
    unique: "Hyrri's Ire"
  gloves:
    base: Polished Bracers
    mods: [Deflection, Evasion Rating, Adds Cold Damage to Attacks, +Maximum Life]
    runes: ["Idol of Sirrius: 8% increased Attack Speed"]
  boots:
    base: Drakeskin Boots
    mods: [Movement Speed, Evasion Rating, Deflection, +Maximum Life]
  amulet:
    base: Solar Amulet
    mods: [+Spirit, +Level of all Projectile Skills, +Maximum Life, Evasion Rating]
  ring1:
    base: Amethyst Ring
    mods: [+Maximum Life, Adds Cold Damage to Attacks, Elemental Resistances]
  ring2:
    base: Amethyst Ring
    mods: [+Maximum Life, Adds Cold Damage to Attacks, Elemental Resistances]
  belt:
    base: Wide Belt
    mods: [+Maximum Life, Elemental Resistances]
gearStages:
  campaign:
    weapon:
      base: Snakewood Shortbow
      mods: [Increased Physical Damage, Adds Cold Damage, +Level of all Projectile Skills]
    offhand:
      base: Sacral Quiver
      mods: [Adds Cold Damage to Attacks, Increased Attack Speed]
    helmet:
      base: Viper Cap
      mods: [Evasion Rating, +Maximum Life]
    body:
      base: Serpentscale Coat
      mods: [Evasion Rating, +Maximum Life]
    gloves:
      base: Hunting Bracers
      mods: [Adds Physical Damage to Attacks, +Maximum Life]
    boots:
      base: Lizardscale Boots
      mods: [Movement Speed, +Maximum Life]
    amulet:
      base: Bloodstone Amulet
      mods: [+Maximum Life, +Level of all Projectile Skills]
    ring1:
      base: Prismatic Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life]
    ring2:
      base: Prismatic Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life]
    belt:
      base: Rawhide Belt
      mods: [+Maximum Life]
  mapping:
    weapon:
      base: Guardian Bow
      mods: [High Physical DPS, Increased Attack Speed, Critical Hit Chance, Additional Arrow]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    offhand:
      base: Volant Quiver
      mods: [Adds Cold Damage to Attacks, Adds Physical Damage to Attacks, Increased Damage with Bow Skills, Attack Critical Hit Chance, Critical Damage Bonus, +Level of all Projectile Skills]
    helmet:
      base: Freebooter Cap
      mods: [Evasion Rating, Deflection, +Maximum Life, Critical Hit Chance]
      runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    body:
      unique: "Hyrri's Ire"
      runes: ["Greater Desert Rune: +18% to Fire Resistance", "Greater Storm Rune: +18% to Lightning Resistance"]
    gloves:
      base: Polished Bracers
      mods: [Deflection, Evasion Rating, Adds Cold Damage to Attacks, +Maximum Life]
      runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    boots:
      base: Drakeskin Boots
      mods: [Movement Speed, Evasion Rating, Deflection, +Maximum Life]
      runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    amulet:
      base: Solar Amulet
      mods: [+Spirit, +Level of all Projectile Skills, +Maximum Life, Evasion Rating]
    ring1:
      base: Amethyst Ring
      mods: [+Maximum Life, Adds Cold Damage to Attacks, Elemental Resistances]
    ring2:
      base: Amethyst Ring
      mods: [+Maximum Life, Adds Cold Damage to Attacks, Elemental Resistances]
    belt:
      base: Wide Belt
      mods: [+Maximum Life, Elemental Resistances]
  minmax:
    weapon:
      base: Warmonger Bow
      mods: [Increased Physical Damage, Adds Physical Damage, Adds Cold Damage, Critical Hit Chance, +Level of all Projectile Skills, Increased Attack Speed]
      runes: ["Countess Seske's Rune of Archery: Bow Attacks fire an additional Arrow", "Perfect Iron Rune: 20% increased Physical Damage"]
    offhand:
      unique: "Cadiro's Gambit"
    helmet:
      base: Freebooter Cap
      mods: [+Maximum Life, Evasion Rating, Deflection, Critical Hit Chance]
    body:
      unique: "Hyrri's Ire"
    gloves:
      base: Polished Bracers
      mods: [+Maximum Life, Evasion Rating, Deflection, Adds Physical Damage to Attacks, Critical Damage Bonus]
      runes: ["Idol of Sirrius: 8% increased Attack Speed"]
    boots:
      base: Drakeskin Boots
      mods: [Movement Speed, +Maximum Life, Deflection, Evasion Rating]
    amulet:
      base: Absent Amulet
      mods: [+Maximum Life, +Spirit, Evasion Rating, +Level of all Projectile Skills]
    ring1:
      base: Breach Ring
      mods: [Adds Physical Damage to Attacks, Adds Cold Damage to Attacks, +Maximum Life]
    ring2:
      base: Breach Ring
      mods: [Adds Physical Damage to Attacks, Adds Cold Damage to Attacks, +Maximum Life]
    belt:
      base: Heavy Belt
      mods: [+Maximum Life, +Maximum Mana]
passives:
  attribute: dex
  path:
    - "Blur"
    - "Catlike Agility"
    - "Escape Velocity"
    - "Honed Instincts"
    - "Vile Wounds"
    - "Primal Sundering"
    - "Catalysis"
    - "Stand and Deliver"
    - "Maiming Strike"
    - "The Wild Cat"
    - "Acceleration"
    - "Marked for Death"
    - "Marked for Sickness"
    - "Coming Calamity"
    - "Deep Freeze"
    - "Enhanced Reflexes"
    - "Beastial Skin"
    - "Quick Fingers"
    - "Storm Swell"
    - "Hail"
    - "Kite Runner"
    - "Tenfold Attacks"
    - "Killer Instinct"
    - "Conservative Casting"
    - "Concussive Attack"
    - "Flow State"
    - "Crashing Wave"
    - "Flow Like Water"
    - "Essence of the Mountain"
    - "Step Like Mist"
  ascendancy: [Gathering Winds, Mirage Deadeye, Projectile Proximity Specialisation, Endless Munitions]
farming:
  clear: 3
  single: 2
  tank: 1
  speed: 3
  style: ranged
  traits: [evasion]
  adjust:
    breach: 1
  notes:
    breach: "The source guide suggests Headhunter for mapping, especially when farming Rares in Breaches."
---

## How It Works

[[Ice Shot]] fires an arrow that bursts into a fan of icy shards when it hits an enemy or object, and those shards can all strike the same target. Shooting it through a tornado from [[Tornado Shot]] splits the projectiles again, multiplying the number of shards that reach the pack or the boss. The build scales physical and cold damage with critical strikes, freezes enemies quickly thanks to its cold supports, then cashes in on frozen targets with [[Snipe]].

The 1.0 ascendancy path is Gathering Winds (movement speed, attack speed and evasion), Mirage Deadeye (a copy that shoots Ice Shot), Point Blank from the Projectile Proximity Specialisation choice (more damage up close), then Endless Munitions (an extra projectile). [[Projected Mirage]] adds a second kind of copy.

Add quality to [[Ice Shot]] as early as you can: 20% quality is worth 20% more damage. In 1.0 it is a tier 5 gem, so you swap to it when your first tier 5 gem drops. Until then, [[Escape Shot]], [[Freezing Salvo]], [[Stormcaller Arrow]] and Snipe do the work.

## Playstyle

**Mapping.** Keep [[Barrage]] on cooldown and fire [[Ice Shot]] into packs. [[Herald of Ice]] shatters frozen enemies and chains the clear across the screen. Use [[Ice-Tipped Arrows]] when packs are dense or tanky. Your mirages fire Ice Shot too.

**Bossing.**

1. Drop a [[Tornado Shot]] just before the boss becomes active, and mark it with [[Freezing Mark]]. Do not recast the mark while its buff is running: that ends the buff early.
2. Shoot [[Ice Shot]] through the tornado into the boss until it freezes. [[Ice-Tipped Arrows]] help.
3. Once the boss is frozen, activate [[Barrage]] and release [[Snipe]] at the perfect timing (your character glows when it is ready).
4. Repeat. Practise the Snipe timing on trash mobs first: a mistimed Snipe loses most of its damage.

## Defences

The build relies on Evasion and Deflection rather than raw life. [[Wind Dancer]] adds evasion and knocks back melee attackers, and [[Hyrri's Ire]] doubles your evasion while you have not been hit recently. Prioritise Deflection on helmet, gloves and boots. Damage over time and ground degens bypass evasion entirely, so step out of them and keep your resistances capped.

## Endgame Progression

**Early maps.**
- First cap resistances and meet attribute requirements. As much evasion as possible on every armour piece, and above all movement speed on boots: the source guide calls it the most vital stat on your gear.
- The quiver is a big damage source: stack offensive stats on it.
- Hyrri's Ire is a strong body armour with a large evasion boost. Deflection on gear builds on your evasion.
- A physical damage bow is the largest DPS upgrade; extra arrows help clear. When in doubt, upgrade the bow.

**Spirit.** You need 20 Spirit on the amulet to run Herald of Ice, Wind Dancer and Projected Mirage together. Extra Spirit goes into supports like Vitality I. An Absent Amulet later adds Eternal Rage for free.

**Two weapon sets.** In the endgame, run two bows and two quivers: Ice Shot on the main set, Snipe on the second. The clear set wants a bow with extra arrows and a Cadiro's Gambit, once the bow hits hard enough. The single-target set ignores attack speed and arrows: flat damage, critical chance and gem levels, with a rare quiver.

**Jewels.** A Time-Lost Emerald next to Walker of the Wilds with a good "increased effect of Notable Passive Skills in Radius" roll, plus attack damage, critical, projectile damage, evasion or terrain chain modifiers. Sapphires with cold penetration, critical chance and damage, cold damage, or life and mana on kill.

**Endgame uniques.** Headhunter for mapping, especially when farming rares in Breaches, Cadiro's Gambit for clear, and [[Rakiata's Flow]] on Snipe as the best option against cold-resistant enemies. Rakiata's Flow only works on Empowered skills, which Barrage takes care of.

## Gear Priorities

Your bow is by far the most important item: look for high physical damage per second, attack speed and critical strike chance, with added cold damage and an additional arrow as bonuses. After that, an amulet with Spirit and +Level of all Projectile Skills, then life and resistances on the remaining slots.

## FAQ

**How do I get a good bow?** Damage comes from the weapon's prefixes: up to three that add physical, cold, fire or lightning damage. Early on any flat damage is strong, but in the late game focus on physical and cold, and +levels to projectile skills are strong too. Do not ignore suffixes: in the endgame prioritise critical hit chance and critical damage bonus, which multiplies all the increased critical bonus on the tree. Attack speed is fine, but it does not raise damage per hit, and the build feels better with bigger hits.

**I don't have enough attributes to level all my gems.** You do not need to level every gem at every stage, especially those asking for a lot of Intelligence or Dexterity; hybrid Dexterity and Intelligence gems are always fine to upgrade. Get most of your attributes from gear and plan for them when buying or crafting, then move attribute points on the tree as your gear changes. Runes can patch a shortfall, but only temporarily.

**What should I anoint?** Heavy Frost is the strongest choice, with a lot of damage against frozen enemies. Early in a league, when Distilled Emotions are expensive, Killer Instinct gives a little damage for less. Zarokh's Gift adds a jewel socket in the centre of the tree but is very costly.

**How do I fix mana while clearing?** A Sapphire jewel with 2% of mana gained on kill solves it completely.

**What should I watch out for with Beastial Skin?** It doubles the evasion of your body armour, so make sure your chest already has a lot of evasion before you take it.

**How should I set up my weapon swap?** In the endgame, carry two bows and two quivers. Put [[Ice Shot]] on the main set and [[Snipe]] on the second set using the I and II checkmarks on each skill. The clearing bow wants extra arrows, with [[Cadiro's Gambit]] as the quiver once your bow hits hard enough; the single target set ignores attack speed and arrows in favour of flat damage, critical chance and gem levels.
