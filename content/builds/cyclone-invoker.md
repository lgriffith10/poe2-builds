---
title: Cyclone Invoker
class: Monk
ascendancy: Invoker
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Cyclone Invoker Build Guide"
  author: "Dr3adful (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/cyclone-invoker-build-guide
  updated: 2026-12-23
summary: "Sword Monk who spins through maps: the Inevitable Critical Hits of Hinekora's Sight keep triggering Elemental Expression, and Blood Rage plus Gladiator's Prowess add the boss damage."
tags: [sword, melee, elemental, fire, crit, channelling]
damage: Fire / Elemental
playstyle: Melee
difficulty: medium
budget: medium
tiers:
  starter: B
tierChanges:
  starter: new
pros:
  - "Huge area of effect"
  - "Very mobile: you attack while moving"
  - "The first weapon is easy to craft or buy"
  - "No curse or penetration needed with Sunder my Enemies..."
cons:
  - "Needs Hinekora's Sight and a Rune of Accumulation"
  - "High mana cost to manage"
  - "Enemies can body-block you"
  - "Best damage asks you to stop and restart Cyclone"
skills:
  - gem: "Cyclone"
    supports: [Ancestral Call II, Elemental Armament II, Momentum, Close Combat II, Magnified Area II]
    weaponSet: 1
    note: "Main skill; Ancestral Call II adds clones when you stop and restart"
  - gem: "Elemental Expression"
    supports: [Close Combat II, Elemental Armament II, Cooldown Recovery II, Efficiency II, Charge Inhibitor]
    note: "Triggers on melee critical hits; Efficiency II is mandatory for the mana cost"
  - gem: "Unbound Avatar"
    supports: [Prolonged Duration II, Cooldown Recovery II]
    note: "From ...and I Shall Rage: press it when you need more damage; charged by applying ailments"
  - gem: "Blood Rage"
    supports: [Cooldown Recovery II, Charge Profusion II]
    note: "Turns full Rage into up to 3 Frenzy Charges"
  - gem: "Gladiator's Prowess"
    supports: [Rapid Attacks II, Cleaving Stance, Perpetual Charge, Blazing Critical]
    weaponSet: 2
    note: "Spends a Frenzy Charge for Blood and Sand Stance; needs two one-handed swords"
  - gem: "Mana Remnants"
    supports: [Harmonic Remnants II, Abundant Remnants II, Remnant Potency, Cannibalism II]
    note: "Pays for Cyclone and Elemental Expression; keep its level high"
  - gem: "Herald of Ash"
    supports: [Magnified Area II, Elemental Armament II, Close Combat II, Searing Flame III]
    note: "Fire explosions while clearing"
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: conversion
rotations:
  - name: "Clear and Single Target"
    steps:
      - gem: "Cyclone"
        label: "Until Rage is full"
      - gem: "Blood Rage"
        label: "Frenzy Charges"
      - gem: "Gladiator's Prowess"
        label: "Sand and Blood Stance"
      - gem: "Cyclone"
        label: "Weave in Unbound Avatar"
gear:
  weapon:
    base: Covetous Blade
    mods: [Adds Lightning Damage, Adds Cold Damage, Adds Fire Damage, +Level of all Melee Skills, +Strength]
    runes: ["2× Desert Rune: Adds 7 to 11 Fire Damage"]
    note: "A Passion of Aldur turns the cold and lightning modifiers into fire"
  helmet:
    base: Warmonger Greathelm
    mods: [+Maximum Life, Armour, Fire Resistance, Cold Resistance, Lightning Resistance]
    runes: ["Greater Body Rune: +75 to maximum Life"]
  body:
    base: Soldier Cuirass
    mods: [+Maximum Life, Armour, Fire Resistance, Cold Resistance, Lightning Resistance]
    runes: ["2× Body Rune: +60 to maximum Life"]
  gloves:
    base: Knightly Mitts
    mods: [+Maximum Life, +Level of all Melee Skills, Armour, Adds Fire Damage to Attacks, Lightning Resistance, Chaos Resistance]
    runes: ["Rune of Accumulation: Gain 3 Life per Enemy Hit with Attacks, Gain 1 Mana per Enemy Hit with Attacks"]
  boots:
    base: Bulwark Greaves
    mods: [Movement Speed, +Maximum Life, Armour, +Strength, Fire Resistance, Chaos Resistance]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
  amulet:
    unique: "Hinekora's Sight"
  ring1:
    base: Prismatic Ring
    mods: [+Maximum Life, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Fire Resistance, Cold Resistance, Lightning Resistance]
  ring2:
    base: Prismatic Ring
    mods: [+Maximum Life, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Fire Resistance, Cold Resistance, Lightning Resistance]
  belt:
    base: Plate Belt
    mods: [+Maximum Life, Armour, +Strength, Cold Resistance, Chaos Resistance]
  weapon2:
    base: Dark Blade
    mods: [Increased Attack Speed]
    note: "Weapon set II: two one-handed swords for Gladiator's Prowess"
  offhand2:
    base: Dark Blade
    mods: [Increased Attack Speed]
gearStages:
  mapping:
    weapon:
      base: Covetous Blade
      mods: [Adds Lightning Damage, Adds Cold Damage, Adds Fire Damage, +Level of all Melee Skills, +Strength]
      runes: ["2× Desert Rune: Adds 7 to 11 Fire Damage"]
    helmet:
      base: Warmonger Greathelm
      mods: [+Maximum Life, Armour, Fire Resistance, Cold Resistance, Lightning Resistance]
      runes: ["Greater Body Rune: +75 to maximum Life"]
    body:
      base: Soldier Cuirass
      mods: [+Maximum Life, Armour, Fire Resistance, Cold Resistance, Lightning Resistance]
      runes: ["2× Body Rune: +60 to maximum Life"]
    gloves:
      base: Knightly Mitts
      mods: [+Maximum Life, +Level of all Melee Skills, Armour, Adds Fire Damage to Attacks, Lightning Resistance, Chaos Resistance]
      runes: ["Rune of Accumulation: Gain 3 Life per Enemy Hit with Attacks, Gain 1 Mana per Enemy Hit with Attacks"]
    boots:
      base: Bulwark Greaves
      mods: [Movement Speed, +Maximum Life, Armour, +Strength, Fire Resistance, Chaos Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      unique: "Hinekora's Sight"
    ring1:
      base: Prismatic Ring
      mods: [+Maximum Life, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Fire Resistance, Cold Resistance, Lightning Resistance]
    ring2:
      base: Prismatic Ring
      mods: [+Maximum Life, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Fire Resistance, Cold Resistance, Lightning Resistance]
    belt:
      base: Plate Belt
      mods: [+Maximum Life, Armour, +Strength, Cold Resistance, Chaos Resistance]
    weapon2:
      base: Dark Blade
      mods: [Increased Attack Speed]
    offhand2:
      base: Dark Blade
      mods: [Increased Attack Speed]
  endgame:
    weapon:
      base: Greatsword
      mods: [Adds Cold Damage, Adds Fire Damage, Adds Lightning Damage, +Level of all Melee Skills, +Strength]
      runes: ["Passion of Aldur: Transforms all Cold and Lightning modifiers on the item into equivalent Fire modifiers", "Farrul's Rune of the Hunt: 50% increased Attack Damage against Rare or Unique Enemies"]
    helmet:
      base: Imperial Greathelm
      mods: [+Maximum Life, Armour, Fire Resistance, Cold Resistance, Lightning Resistance]
      runes: ["Greater Body Rune: +75 to maximum Life"]
    body:
      base: Warlord Cuirass
      mods: [+Maximum Life, Armour applies to Elemental Damage, Armour, Fire Resistance, Cold Resistance]
      runes: ["2× Body Rune: +60 to maximum Life"]
    gloves:
      base: Knightly Mitts
      mods: [+Maximum Life, +Level of all Melee Skills, Armour, Adds Fire Damage to Attacks, Lightning Resistance, Chaos Resistance]
      runes: ["Rune of Accumulation: Gain 3 Life per Enemy Hit with Attacks, Gain 1 Mana per Enemy Hit with Attacks"]
    boots:
      base: Bulwark Greaves
      mods: [Movement Speed, +Maximum Life, Armour, +Strength, Fire Resistance, Chaos Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      unique: "Hinekora's Sight"
    ring1:
      unique: "Berek's Respite"
    ring2:
      unique: "Berek's Pass"
    belt:
      base: Plate Belt
      mods: [+Maximum Life, Armour, +Strength, Cold Resistance, Chaos Resistance]
    weapon2:
      base: Dark Blade
      mods: [Increased Attack Speed]
    offhand2:
      base: Dark Blade
      mods: [Increased Attack Speed]
  minmax:
    weapon:
      base: Greatsword
      mods: [Adds Fire Damage, Adds Cold Damage, Adds Lightning Damage, +Level of all Melee Skills, +Strength]
      runes: ["Jiquani's Soul Core of Severing: +1 to Level of all Strike Skill Gems", "Passion of Aldur: Transforms all Cold and Lightning modifiers on the item into equivalent Fire modifiers"]
    helmet:
      base: Imperial Greathelm
      mods: [+Maximum Life, Armour, Fire Resistance, Cold Resistance, Chaos Resistance]
      runes: ["Greater Body Rune: +75 to maximum Life"]
    body:
      base: Warlord Cuirass
      mods: [+Maximum Life, Armour applies to Elemental Damage, Armour, +Strength, Fire Resistance]
      runes: ["2× Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Massive Mitts
      mods: [+Maximum Life, +Level of all Melee Skills, Adds Fire Damage to Attacks, Armour, +Strength, Chaos Resistance]
      runes: ["Rune of Accumulation: Gain 3 Life per Enemy Hit with Attacks, Gain 1 Mana per Enemy Hit with Attacks"]
    boots:
      base: Tasalian Greaves
      mods: [Movement Speed, Armour, +Maximum Life, +Strength, Fire Resistance, Cold Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      unique: "Hinekora's Sight"
    ring1:
      unique: "Berek's Respite"
    ring2:
      unique: "Berek's Pass"
    belt:
      unique: "Mageblood"
    weapon2:
      base: Dark Blade
      mods: [Increased Attack Speed]
    offhand2:
      base: Dark Blade
      mods: [Increased Attack Speed]
passives:
  attribute: str
  path:
    - "Conservative Casting"
    - "Imbibed Power"
    - "Harness the Elements"
    - "Spray and Pray"
    - "Multitasking"
    - "Insulated Treads"
    - "Tolerant Equipment"
    - "Unexpected Finesse"
    - "Adrenaline Rush"
    - "Iron Reflexes"
    - "Crushing Judgement"
    - "Battle Dance"
    - "Perpetual Motion"
  ascendancy: [Sunder my Enemies..., ...and Scatter Them to the Winds, I am the Thunder..., ...and I Shall Rage]
  weaponSet1: [Vile Wounds, Crashing Wave]
  weaponSet2: [Flow State, Flow Like Water]
farming:
  clear: 3
  single: 2
  tank: 2
  speed: 3
  style: melee
  traits: [armour]
---

## How It Works

You hold [[Cyclone]] and walk through everything. [[Hinekora's Sight]] gives your attacks Inevitable Critical Hits, and Invoker turns melee critical hits into free casts of [[Elemental Expression]]. Critical hits also ignore enemy elemental resistances through Sunder my Enemies..., so you skip curses, exposure and penetration.

Cyclone gets stronger when it is boosted by elemental ground. I am the Thunder... can leave Shocked Ground behind, while [[Berek's Respite]] and [[Berek's Pass]] make Cyclone count as boosted by Ignited and Chilled Ground.

The second engine is stances. [[Blood Rage]] turns full Rage into Frenzy Charges, and [[Gladiator's Prowess]] spends one to put you in Blood Stance and Sand Stance at the same time. Cyclone then deals far more damage until they run out.

Finally, ...and I Shall Rage gives [[Unbound Avatar]], which charges when you apply elemental ailments. Igniting is the easiest way to do that with so many hits, which is why the weapon is turned to fire.

## What 1.0.1 Changed

Cyclone now deals about 28% more base damage at all levels. Its minimum channel time and the pause after it ends are much shorter. That helps this build twice, because its best damage comes from stopping and starting again.

## Playstyle

**Rotation, for packs and bosses.** Cyclone until Rage is full, Blood Rage for up to three charges, Gladiator's Prowess for the stances, then Cyclone again. Press Unbound Avatar when you need more. Any other skill between Gladiator's Prowess and Cyclone knocks you out of the stances.

**Restart Cyclone every three seconds on tough targets.** Ancestral Call II creates clones that can hit the same enemy, and it does so on each fresh use.

## Defences

Armour, life and speed. Iron Reflexes turns evasion into armour. A Rune of Accumulation in the gloves and life per enemy hit on the weapon give most of your recovery, thanks to the number of hits. Add "Armour applies to Elemental Damage" as you upgrade, and cap resistances at 75%.

## Mana

Cyclone and Elemental Expression are expensive together. Three things pay for them: Efficiency II on Elemental Expression, Conservative Casting on the tree, and a high-level [[Mana Remnants]]. That gem asks for a lot of Intelligence, but it is worth it.

## Gear Priorities

- **Required:** Hinekora's Sight and a Rune of Accumulation.
- **Weapon:** a two-handed sword with flat fire, cold and lightning damage. A Passion of Aldur turns the last two into fire. A Perfect Essence of Battle adds levels to all attack skills, which also raises Elemental Expression. Levels to melee skills do not.
- **Weapon set II:** two fast one-handed swords for Gladiator's Prowess.
- **Boots:** as much movement speed as possible.
- **Jewels:** Rubies with Rage on melee hit. They supply all of your Rage.
- **Endgame:** the two Berek's rings, and Engineered Blaze anointed on the amulet for more area.
- **Luxury:** a [[Mageblood]] with Legacy of Quicksilver.

## FAQ

**Which ascendancy order?** Sunder my Enemies..., then ...and Scatter Them to the Winds, I am the Thunder..., and ...and I Shall Rage.

**Why does the weapon need fire damage?** To ignite. Shock and Freeze are harder to apply, and Unbound Avatar needs ailments.

**Can I level with this build?** The source starts around level 68, in maps, and gives no campaign route.
