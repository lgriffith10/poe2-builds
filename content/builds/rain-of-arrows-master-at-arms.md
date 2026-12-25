---
title: Rain of Arrows Master at Arms
class: Duelist
ascendancy: Master at Arms
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Rain of Arrows Master at Arms Build Guide"
  author: "Dr3adful (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/rain-of-arrows-master-at-arms
  updated: 2026-12-23
summary: "Physical bow Duelist who pays for Rain of Arrows with life: Blood Price turns that cost into damage, Herald of Blood blows up packs, and a big leeched life pool keeps you standing."
tags: [bow, physical, life, leech, endgame]
damage: Physical
playstyle: Ranged attack
difficulty: easy
budget: medium
pros:
  - "One button clears maps"
  - "Very large life pool with Abundance"
  - "Strong leech sustain, no mana flask needed"
  - "Lightning Coil cuts physical hits"
cons:
  - "Needs Blood Price and Lightning Coil to work"
  - "Good physical bows are expensive"
  - "The arrow zone is hard to see and can miss bosses"
  - "Leech fails in very large Conquerors battles"
skills:
  - gem: "Rain of Arrows"
    supports: [Pure Brutality, Heft, Close Combat II, Rageforged II, Magnified Area II]
    weaponSet: 1
    note: "Main skill, capped at 8 hits per second: projectile speed helps you reach the cap"
  - gem: "Eternal Rage"
    supports: []
    note: "Supplies the Rage that Rageforged II needs"
  - gem: "Sandblast"
    supports: [Expanse, Eroding Sands, Armour Demolisher II, Prolonged Duration II]
    weaponSet: 2
    note: "Breaks armour on tough enemies"
  - gem: "Rending Dash"
    supports: [Cooldown Recovery II, Rapid Attacks II]
    weaponSet: 2
    note: "Finisher on enemies with a lot of Blood Loss"
  - gem: "High Velocity Rounds"
    supports: [Rageforged II, Deliberation, Heft, Close Combat II, Pure Brutality]
    note: "Crossbow in weapon set III: applies Riven Armour once armour is broken"
  - gem: "Herald of Blood"
    supports: [Magnified Area II, Pure Brutality, Heft, Close Combat II, Execute II]
    note: "Blows up packs; the reason to play Master at Arms"
levelingSource:
  title: "Eviscerate Master at Arms Build Guide"
  url: https://maxroll.gg/poe2/build-guides/eviscerate-master-at-arms-build-guide
leveling:
  - name: "Campaign"
    steps:
      - name: "Lvl 1-41"
        skills:
          - gem: "Bloodied Blade"
            supports: [Rage I, Rapid Attacks I]
          - gem: "Charged Slash"
            supports: [Elemental Armament I, Lightning Attunement, Volt]
          - gem: "Infernal Cry"
            supports: [Raging Cry, Tireless]
          - gem: "Herald of Ash"
          - gem: "Skewer"
            supports: [Rapid Attacks I]
      - name: "Early Maps"
        skills:
          - gem: "Rain of Arrows"
            supports: [Pure Brutality, Heft, Close Combat II, Rageforged II, Magnified Area II]
          - gem: "Eternal Rage"
          - gem: "Sandblast"
            supports: [Expanse, Eroding Sands, Armour Demolisher II, Prolonged Duration II]
          - gem: "Rending Dash"
            supports: [Cooldown Recovery II, Rapid Attacks II]
          - gem: "High Velocity Rounds"
            supports: [Rageforged II, Deliberation, Heft, Close Combat II, Pure Brutality]
          - gem: "Herald of Blood"
            supports: [Magnified Area II, Pure Brutality, Heft, Close Combat II, Execute II]
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: conversion
rotations:
  - name: "Single Target"
    steps:
      - gem: "Rain of Arrows"
        label: "Until Sandblast has its Glory"
      - gem: "Sandblast"
        label: "Breaks armour"
      - gem: "High Velocity Rounds"
        label: "Once armour is broken"
      - gem: "Rain of Arrows"
        label: "When it ends or the enemy moves"
      - gem: "Rending Dash"
        label: "On enemies with a lot of Blood Loss"
gear:
  weapon:
    base: Militant Bow
    mods: [Increased Physical Damage, Adds Physical Damage, Gain Damage as Extra Physical, Increased Attack Speed]
    runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
  offhand:
    base: Volant Quiver
    mods: [+Level of all Projectile Skills, Projectile Speed, Increased Damage with Bow Skills, Increased Attack Speed]
  helmet:
    unique: "Blood Price"
    runes: ["Greater Body Rune: +75 to maximum Life"]
  body:
    unique: "Lightning Coil"
    runes: ["2× Greater Body Rune: +75 to maximum Life"]
  gloves:
    base: Knightly Mitts
    mods: [Life Leech, +Maximum Life, Fire Resistance, Lightning Resistance]
    runes: ["Greater Body Rune: +75 to maximum Life"]
  boots:
    base: Bulwark Greaves
    mods: [Movement Speed, +Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
  amulet:
    base: Stellar Amulet
    mods: [+Level of all Projectile Skills, +Spirit, +Maximum Life]
    note: "Needs +30 Spirit for Eternal Rage and Herald of Blood"
  ring1:
    base: Prismatic Ring
    mods: [+Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
  ring2:
    base: Prismatic Ring
    mods: [+Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
  belt:
    base: Fine Belt
    mods: [+Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
  weapon2:
    base: Dark Blade
    mods: [Increased Attack Speed]
    note: "Weapon set II, for Sandblast. Weapon set III holds a Conscripted Instrument crossbow for High Velocity Rounds"
  offhand2:
    base: Dark Blade
    mods: [Increased Attack Speed]
gearStages:
  mapping:
    weapon:
      base: Militant Bow
      mods: [Increased Physical Damage, Adds Physical Damage, Gain Damage as Extra Physical, Increased Attack Speed]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    offhand:
      base: Volant Quiver
      mods: [+Level of all Projectile Skills, Projectile Speed, Increased Damage with Bow Skills, Increased Attack Speed]
    helmet:
      unique: "Blood Price"
      runes: ["Greater Body Rune: +75 to maximum Life"]
    body:
      unique: "Lightning Coil"
      runes: ["2× Greater Body Rune: +75 to maximum Life"]
    gloves:
      base: Knightly Mitts
      mods: [Life Leech, +Maximum Life, Fire Resistance, Lightning Resistance]
      runes: ["Greater Body Rune: +75 to maximum Life"]
    boots:
      base: Bulwark Greaves
      mods: [Movement Speed, +Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Stellar Amulet
      mods: [+Level of all Projectile Skills, +Spirit, +Maximum Life]
    ring1:
      base: Prismatic Ring
      mods: [+Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
    ring2:
      base: Prismatic Ring
      mods: [+Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
    belt:
      base: Fine Belt
      mods: [+Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
    weapon2:
      base: Dark Blade
      mods: [Increased Attack Speed]
    offhand2:
      base: Dark Blade
      mods: [Increased Attack Speed]
  endgame:
    weapon:
      base: Obliterator Bow
      mods: [Increased Physical Damage, Adds Physical Damage, +Level of all Attack Skills]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    offhand:
      base: Volant Quiver
      mods: [+Level of all Projectile Skills, Increased Damage with Bow Skills, Projectile Speed, Increased Attack Speed]
    helmet:
      unique: "Blood Price"
      runes: ["Greater Body Rune: +75 to maximum Life"]
    body:
      unique: "Lightning Coil"
      runes: ["2× Greater Body Rune: +75 to maximum Life"]
    gloves:
      base: Knightly Mitts
      mods: [+Maximum Life, Life Leech, Cold Resistance, Chaos Resistance]
      runes: ["Greater Body Rune: +75 to maximum Life"]
    boots:
      base: Bulwark Greaves
      mods: [Movement Speed, +Maximum Life, Fire Resistance, Lightning Resistance, Chaos Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Stellar Amulet
      mods: [+Maximum Life, +Level of all Projectile Skills, +Spirit]
    ring1:
      base: Prismatic Ring
      mods: [+Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
    ring2:
      base: Prismatic Ring
      mods: [+Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
    belt:
      unique: "Ryslatha's Coil"
    weapon2:
      unique: "Elysium"
    offhand2:
      unique: "Elysium"
  minmax:
    weapon:
      base: Obliterator Bow
      mods: [+Level of all Attack Skills, Increased Physical Damage, Adds Physical Damage, Gain Damage as Extra Physical, Increased Attack Speed, +Dexterity]
      runes: ["Farrul's Rune of the Hunt: 50% increased Attack Damage against Rare or Unique Enemies", "Astrid's Creativity: Can have 1 additional Crafted Modifier"]
    offhand:
      base: Volant Quiver
      mods: [Increased Damage with Bow Skills, Projectile Speed, +Level of all Projectile Skills, Increased Attack Speed]
    helmet:
      unique: "Blood Price"
      runes: ["2× Perfect Body Rune: +90 to maximum Life"]
    body:
      unique: "Lightning Coil"
      runes: ["3× Perfect Body Rune: +90 to maximum Life"]
    gloves:
      base: Runeforged Massive Mitts
      mods: [Life Leech, +Maximum Life, Projectile Speed, +Level of all Projectile Skills, Increased Projectile Damage, Chaos Resistance]
      runes: ["Kolr's Hunt: Can roll Marksman modifiers"]
    boots:
      base: Runeforged Tasalian Greaves
      mods: [Movement Speed, +Maximum Life, Fire Resistance, Cold Resistance, Chaos Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Stellar Amulet
      mods: [+Level of all Projectile Skills, +Spirit, +Maximum Life, Elemental Resistances]
    ring1:
      base: Prismatic Ring
      mods: [+Maximum Life, Adds Physical Damage to Attacks, Cold Resistance, Lightning Resistance, Chaos Resistance]
    ring2:
      base: Prismatic Ring
      mods: [+Maximum Life, Adds Physical Damage to Attacks, Fire Resistance, Cold Resistance, Chaos Resistance]
    belt:
      unique: "Ryslatha's Coil"
    weapon2:
      unique: "Elysium"
    offhand2:
      unique: "Elysium"
passives:
  attribute: dex
  path:
    - "Heavy Ammunition"
    - "Careful Aim"
    - "Stand and Deliver"
    - "Material Solidification"
    - "Honed Blade"
    - "Agonising Calamity"
    - "Feathered Fletching"
    - "Spray and Pray"
    - "Swift Flight"
  ascendancy: [Formative Years, Defensive Styles, Manifold Master, Traditions of Combat]
  weaponSet1: [Master Fletching, Wrapped Quiver, Catapult]
  weaponSet2: [Prolonged Assault, Multitasking, Blurred Motion]
farming:
  clear: 3
  single: 2
  tank: 3
  speed: 2
  style: ranged
  traits: [physical]
---

## How It Works

[[Rain of Arrows]] keeps an area under fire. It can hit at most 8 times per second, so extra arrows only make the rain last longer. That is why the build ignores Frenzy Charges and looks for projectile speed, which gets you to the cap sooner.

Skills cost life instead of mana. [[Blood Price]] gives Blood Magic and adds physical damage based on the life you spend, and Karui Artefacts adds a second helping of the same effect. Higher gem levels cost more life, so they give even more damage than usual.

Three pieces come from Master at Arms. [[Blood of the Arena]] makes physical damage cause Blood Loss, so [[Herald of Blood]] can blow up packs. Abundance lets leech overflow into a larger life pool. Weapon Mastery: Conviction makes physical damage Lucky, which hides the wide damage range of Heft and [[Ryslatha's Coil]].

## Weapon Sets

Manifold Master gives a third set. The page only labels sets I and II.

- **Set I:** bow and quiver for Rain of Arrows, with Weapon Mastery: Conviction.
- **Set II:** two swords for [[Sandblast]], with Weapon Mastery: Pinpoint for cooldowns.
- **Set III:** a crossbow for [[High Velocity Rounds]], with Weapon Mastery: Ruin. Pick high physical damage and ignore attack speed: Riven Armour depends on the size of the hit.

## Playstyle

**Mapping.** Place Rain of Arrows on packs and let the explosions finish them.

**Tough enemies.** Rain of Arrows until Sandblast has its Glory, Sandblast to break armour, High Velocity Rounds to apply Riven Armour, then Rain of Arrows again. Replace the rain when it ends or when the target moves. Use [[Rending Dash]] only when the enemy has taken a lot of Blood Loss.

**Single bosses.** Swap the area support for Concentrated Area against The Arbiter of Ash or The Arbiter of Divinity: the arrows fall closer together and hit more often.

## Defences

Life is the main defence, so put it on every piece and use body runes. [[Lightning Coil]] takes part of physical hits as lightning damage. Leech comes from the gloves first, then the bow and rings; without it you cannot pay for your skills on a single target. Cap resistances at 75%: Lightning Coil lowers your lightning resistance, so plan for it.

## Gear Priorities

- **Required:** [[Blood Price]] and [[Lightning Coil]].
- **Bow:** physical damage. The Obliterator Bow base is the endgame goal because it adds arrows.
- **Quiver:** projectile speed first.
- **Amulet:** +30 Spirit is mandatory for [[Eternal Rage]] and Herald of Blood.
- **Boots:** 30 to 35% movement speed.
- **Next upgrades:** two [[Elysium]] for a larger Sandblast that breaks armour faster, then Ryslatha's Coil, then [[Cradle of Blood]].

## FAQ

**Why do I stop leeching in Conquerors battles?** Enemies gain leech resistance as troop power rises. The source finds battles above 50,000 power difficult for this build.

**Do I need a mana flask?** No. Every skill costs life.

**Why not Spiral Volley or Snipe?** [[Spiral Volley]] needs extra skills to build Frenzy Charges, and [[Snipe]] needs a lot of investment to clear as well.

**Where does the campaign route come from?** This guide starts around level 68. The leveling steps come from Maxroll's Eviscerate Master at Arms, a sword route with the same ascendancy. Switch to the bow once you own the two required uniques.
