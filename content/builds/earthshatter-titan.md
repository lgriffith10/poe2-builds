---
title: Earthshatter Titan
class: Warrior
ascendancy: Titan
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Earthshatter Titan Build Guide"
  author: "Palsteron (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/earthshatter-titan-build-guide
  updated: 2026-12-23
summary: "Fast, tanky mace Titan for maps: overlapping Earthshatter fissures and their aftershocks do the work of the pillar explosions, with Sunder on broken armour and Shroud from a dagger set to dash around."
tags: [melee, mace, slam, physical, armour]
damage: Physical / Fire
playstyle: Melee
difficulty: medium
budget: low
pros:
  - "Very high damage with little gear investment"
  - "Aftershocks deal the pillar explosion damage: no need to detonate"
  - "Tanky, with heavy armour, block and Strength"
  - "Shroud keeps it mobile"
cons:
  - "Endgame only: needs level 68 and a finished campaign"
  - "Pillars misbehave at point blank range or next to walls and rocks"
  - "Needs two weapon sets set up correctly"
skills:
  - gem: "Earthshatter"
    supports: [Aftershock II, Heavy Swing, Rapid Attacks II, Vorana's Siege, Armour Explosion]
    weaponSet: 2
    note: "Main skill: overlapping fissures whose aftershocks hit for the explosion damage"
  - gem: "Sunder"
    supports: [Rage III, Rapid Attacks II, Magnified Area II, Efficiency II]
    weaponSet: 2
    note: "Hit once the armour is broken to add Sundered Armour"
  - gem: "Shroud"
    supports: [Cooldown Recovery II, Rapid Attacks II, Rage III, Cadence]
    weaponSet: 1
    note: "Dash; kills reset its cooldown. Needs the dagger set"
  - gem: "Herald of Ash"
    supports: [Magnified Area II, Fire Attunement, Elemental Armament II, Fire Mastery]
    note: "Burning explosions for clear"
  - gem: "Seismic Cry"
    supports: [Tireless, Echoing Cry, Magnified Area II, Raging Cry, Exposing Cry]
    weaponSet: 1
    note: "Power and Rage. Keep it on the dagger set only, with Redblade Banner"
  - gem: "Scavenged Plating"
    supports: [Prolonged Duration II]
    note: "Armour from breaking enemy armour"
  - gem: "Magma Barrier"
    supports: [Clarity I]
    note: "Defensive buff"
levelingSource:
  title: "Earthquake Titan Twink Leveling Guide"
  url: https://maxroll.gg/poe2/build-guides/earthquake-titan-twink-leveling-guide
leveling:
  - steps:
      - name: "Level 1-44"
        skills:
          - gem: "Earthquake"
            supports: [Short Fuse II, Rapid Attacks II, Brutality II, Aftershock II, Rage III]
          - gem: "Pounce"
            supports: [Cooldown Recovery II, Rapid Attacks II, Rage III]
          - gem: "Herald of Ash"
            supports: [Magnified Area II, Fire Attunement, Fire Mastery, Elemental Armament II]
      - name: "Level 45+"
        skills:
          - gem: "Earthquake"
            supports: [Short Fuse II, Rapid Attacks II, Aftershock II, Armour Explosion, Rage III]
          - gem: "Herald of Ash"
            supports: [Magnified Area II, Elemental Armament II, Fire Attunement, Fire Mastery]
          - gem: "Pounce"
            supports: [Cooldown Recovery II, Rapid Attacks II, Rage III]
          - gem: "Sunder"
            supports: [Rapid Attacks II, Rage III, Efficiency II, Magnified Area II]
          - gem: "Scavenged Plating"
      - name: "Level 54+"
        skills:
          - gem: "Earthquake"
            supports: [Rapid Attacks II, Brutality II, Aftershock II, Armour Explosion, Short Fuse I]
          - gem: "Herald of Ash"
            supports: [Magnified Area II, Elemental Armament II, Fire Attunement, Fire Mastery]
          - gem: "Pounce"
            supports: [Cooldown Recovery II, Rapid Attacks II, Rage III]
          - gem: "Sunder"
            supports: [Rapid Attacks II, Rage III, Efficiency II, Magnified Area II]
          - gem: "Scavenged Plating"
rotations:
  - name: "Clear"
    steps:
      - gem: "Seismic Cry"
        label: "For Rage and empowered attacks"
      - gem: "Earthshatter"
        label: "Aim a little away from you"
      - gem: "Shroud"
        label: "Dash to the next pack"
  - name: "Bosses"
    steps:
      - gem: "Seismic Cry"
      - gem: "Earthshatter"
        label: "Until armour is broken"
      - gem: "Sunder"
        label: "Once, to apply Sundered Armour"
      - gem: "Earthshatter"
campaignChoices:
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: conversion
gear:
  weapon:
    base: Simple Dagger
    mods: [Adds Physical Damage, Life on Kill, Increased Attack Speed]
    runes: ["Greater Robust Rune: +12 to Strength"]
  offhand:
    unique: "Redblade Banner"
  helmet:
    unique: "The Honoured Dead"
    runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
  body:
    base: Warlord Cuirass
    mods: [Cold Resistance, +Maximum Life, Armour, Life Regeneration, Armour applies to Elemental Damage]
    runes: ["2× Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
  gloves:
    base: Ornate Mitts
    mods: [Fire Resistance, +Maximum Life, Armour, Increased Attack Speed, Chaos Resistance]
    runes: ["Idol of Sirrius: 8% increased Attack Speed"]
  boots:
    base: Bulwark Greaves
    mods: [Cold Resistance, Lightning Resistance, +Maximum Life, Armour, Movement Speed, Immune to Chill]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
  amulet:
    unique: "Hinekora's Sight"
  ring1:
    base: Gold Ring
    mods: [Fire Resistance, Cold Resistance, +Maximum Life, Adds Physical Damage to Attacks]
  ring2:
    base: Prismatic Ring
    mods: [Lightning Resistance, +Maximum Life, +Maximum Mana, Life Leech]
  belt:
    base: Double Belt
    mods: [Fire Resistance, Cold Resistance, Lightning Resistance, +Maximum Life, +Maximum Mana, Mana Flask Recovery]
  weapon2:
    base: Flanged Mace
    mods: [Adds Physical Damage, Increased Physical Damage, Accuracy Rating, Mana Leech, Life on Kill, Increased Attack Speed]
    runes: ["Soul Core of Quipolatl: 5% increased Attack Speed"]
  offhand2:
    unique: Chernobog's Pillar
    runes: ["Ox Idol: 15% increased Block chance"]
gearStages:
  mapping:
    weapon:
      base: Simple Dagger
      mods: [Adds Physical Damage, Life on Kill, Increased Attack Speed]
      runes: ["Greater Robust Rune: +12 to Strength"]
    offhand:
      unique: "Redblade Banner"
    helmet:
      base: Imperial Greathelm
      mods: [Armour, +Maximum Life, Lightning Resistance, Cold Resistance]
      runes: ["Raven-Touched Shard", "Legacy of Keeper of the Arc"]
    body:
      base: Warlord Cuirass
      mods: [Cold Resistance, +Maximum Life, Armour, Armour applies to Elemental Damage]
      runes: ["2× Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Massive Mitts
      mods: [Adds Physical Damage to Attacks, Increased Attack Speed, +Maximum Life, Cold Resistance]
      runes: ["Idol of Sirrius: 8% increased Attack Speed"]
    boots:
      base: Vaal Greaves
      mods: [Movement Speed, Armour, +Maximum Life, Chaos Resistance, Fire Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Gold Amulet
      mods: [+Level of all Melee Skills, +Maximum Life]
    ring1:
      base: Gold Ring
      mods: [Fire Resistance, Cold Resistance, +Maximum Life, Adds Physical Damage to Attacks]
    ring2:
      base: Prismatic Ring
      mods: [Lightning Resistance, +Maximum Life, +Maximum Mana, Life Leech, Adds Physical Damage to Attacks]
    belt:
      base: Double Belt
      mods: [Fire Resistance, Cold Resistance, Lightning Resistance, +Maximum Life, +Maximum Mana, Mana Flask Recovery]
    weapon2:
      unique: Sadist's Mercy
    offhand2:
      unique: Chernobog's Pillar
      runes: ["Ox Idol: 15% increased Block chance"]
  endgame:
    weapon:
      base: Simple Dagger
      mods: [Adds Physical Damage, Life on Kill, Increased Attack Speed]
      runes: ["Greater Robust Rune: +12 to Strength"]
    offhand:
      unique: "Redblade Banner"
    helmet:
      unique: "The Honoured Dead"
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    body:
      base: Warlord Cuirass
      mods: [Cold Resistance, +Maximum Life, Armour, Life Regeneration, Armour applies to Elemental Damage]
      runes: ["2× Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Ornate Mitts
      mods: [Fire Resistance, +Maximum Life, Armour, Increased Attack Speed, Chaos Resistance]
      runes: ["Idol of Sirrius: 8% increased Attack Speed"]
    boots:
      base: Bulwark Greaves
      mods: [Cold Resistance, Lightning Resistance, +Maximum Life, Armour, Movement Speed, Immune to Chill]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      unique: "Hinekora's Sight"
    ring1:
      base: Gold Ring
      mods: [Fire Resistance, Cold Resistance, +Maximum Life, Adds Physical Damage to Attacks]
    ring2:
      base: Prismatic Ring
      mods: [Lightning Resistance, +Maximum Life, +Maximum Mana, Life Leech]
    belt:
      base: Double Belt
      mods: [Fire Resistance, Cold Resistance, Lightning Resistance, +Maximum Life, +Maximum Mana, Mana Flask Recovery]
    weapon2:
      base: Flanged Mace
      mods: [Adds Physical Damage, Increased Physical Damage, Accuracy Rating, Mana Leech, Life on Kill, Increased Attack Speed]
      runes: ["Soul Core of Quipolatl: 5% increased Attack Speed"]
    offhand2:
      unique: Chernobog's Pillar
      runes: ["Ox Idol: 15% increased Block chance"]
  minmax:
    weapon:
      base: Simple Dagger
      mods: [Adds Physical Damage, Life on Kill, Increased Attack Speed]
      runes: ["Greater Robust Rune: +12 to Strength"]
    offhand:
      unique: "Redblade Banner"
    helmet:
      base: Imperial Greathelm
      mods: [+Maximum Life, Armour, Armour applies to Elemental Damage, +Strength, Lightning Resistance]
      runes: ["Raven-Touched Shard", "Legacy of Keeper of the Arc"]
    body:
      base: Warlord Cuirass
      mods: [Cold Resistance, +Maximum Life, Armour, Life Regeneration, Armour applies to Elemental Damage]
      runes: ["2× Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Ornate Mitts
      mods: [Fire Resistance, +Maximum Life, Armour, Increased Attack Speed, Chaos Resistance]
      runes: ["Idol of Sirrius: 8% increased Attack Speed"]
    boots:
      base: Bulwark Greaves
      mods: [Cold Resistance, Lightning Resistance, +Maximum Life, Armour, Movement Speed, Immune to Chill]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Gold Amulet
      mods: [+Level of all Melee Skills, +Maximum Life, Elemental Resistances, +Strength]
    ring1:
      base: Gold Ring
      mods: [Fire Resistance, +Maximum Life, Adds Physical Damage to Attacks, Mana Leech]
    ring2:
      base: Prismatic Ring
      mods: [Lightning Resistance, +Maximum Life, +Maximum Mana, Life Leech]
    belt:
      unique: "Headhunter"
    weapon2:
      base: Flanged Mace
      mods: [Adds Physical Damage, Increased Physical Damage, Accuracy Rating, Increased Attack Speed]
      runes: ["Soul Core of Quipolatl: 5% increased Attack Speed"]
    offhand2:
      unique: Chernobog's Pillar
      runes: ["Ox Idol: 15% increased Block chance"]
passives:
  attribute: str
  path:
    - "Relentless"
    - "Defender's Resolve"
    - "Sturdy Metal"
    - "Devastation"
    - "Blade Catcher"
    - "Beef"
    - "Aftershocks"
    - "Prism Guard"
    - "Groundbreaking"
    - "Battle Fever"
    - "Impact Force"
    - "Impact Area"
    - "Behemoth"
    - "Honourless"
    - "Clawed Hammer"
    - "Breaking Blows"
    - "Unimpeded"
    - "Made to Last"
    - "Split the Earth"
    - "Skullcrusher"
    - "Giants Bellow"
    - "Pile On"
  ascendancy: [Earthbreaker, Colossal Capacity, Hulking Form, Crushing Impacts]
  weaponSet1: [Admonisher, Bolstering Yell, Deafening Cries, Guttural Roar, Urgent Call]
  weaponSet2: [Splitting Ground, Breakage, Ruination, Punctured Lung, The Molten One's Gift]
farming:
  clear: 3
  single: 3
  tank: 3
  speed: 2
  style: melee
  traits: [armour, block, physical]
---

## How It Works

[[Earthshatter]] sends out a fissure and leaves an earth pillar that explodes for far more damage than the slam itself. Its aftershocks count that explosion damage, so you never need to detonate the pillars. It is also a fissure skill: passives that add fissures or make them branch create overlapping pillars, and each one multiplies your damage.

So the build scales with aftershock chance, extra fissures, fissure branching, attack speed, damage and armour break.

The Titan ascendancy:
- **Earthbreaker** gives your slams a 35% surpassing chance to cause an aftershock.
- **Crushing Impacts** gives very consistent stuns and 25% more damage against heavy stunned enemies.
- **Hulking Form** makes every small passive 50% stronger. **Colossal Capacity** is the step before it.

Take Earthbreaker first, then Crushing Impacts. For the third trial, take Ancestral Empowerment, because Colossal Capacity alone adds no power. After the fourth, respec it into Colossal Capacity and Hulking Form.

Patch 1.0.1 buffed the aftershocks of Molten Fissures. Earthshatter does not create Molten Fissures, so nothing changes for this build.

## Leveling

The source guide starts at level 68. For the campaign it recommends its author's Earthquake twink guide, which the leveling steps on this page follow: [[Earthquake]] as the only damage button, [[Pounce]] to move and [[Herald of Ash]] to clear, then [[Sunder]] and [[Scavenged Plating]] from level 45.

That guide is meant for a second character with a few uniques and some currency. If this is your first character of the league, follow our [Boneshatter Titan](/builds/boneshatter-titan) guide, which needs no unique and already uses Earthshatter from Act 3.

## Playstyle

**Weapon sets.** Set 1 holds a dagger with attack speed and [[Redblade Banner]]. Use it for [[Shroud]] and [[Seismic Cry]]. Set 2 holds the mace and [[Chernobog's Pillar]], for Earthshatter and Sunder. Redblade Banner doubles the power your warcry counts, so Seismic Cry on the wrong set loses half of its empowered attacks.

**Mapping.** Aim [[Earthshatter]] a little away from your character and keep slamming. Dash with Shroud, which resets when you kill monsters. Use Seismic Cry on the move for Rage.

**Bossing.** Once the armour is broken, hit with [[Sunder]] to apply Sundered Armour, then go back to Earthshatter.

## Endgame Progression

**First maps.** [[Sadist's Mercy]] is only there as a good cheap mace. Chernobog's Pillar gives a lot of damage and resistances. Check your block chance and cap it at 50%. Earthshatter uses Seismic Upheaval at this stage.

**Endgame.** [[The Honoured Dead]] with [[Hinekora's Sight]] is the key combo. Hinekora's Sight guarantees critical hits, and the helmet makes critical hits break armour. That sets off Armour Explosion, which replaces Seismic Upheaval on Earthshatter. Then swap Sadist's Mercy for a rare one-handed mace with more damage and good attack speed. [[Vorana's Siege]] is a strong midgame upgrade over Magnified Area II.

**Late upgrades.** [[Uul-Netol's Embrace]] breaks armour on its own, so you can wear a rare helmet and amulet and get much tankier. Do not swap them before you own that gem. Headhunter or Mageblood depends on what you farm.

## Gear Priorities

Capped resistances first, then as much armour and life as possible. Get exactly one mana leech roll and one life leech roll, on rings or gloves. The mace wants high physical damage and attack speed, and the dagger only attack speed. For charms, take freeze, ignite and bleed immunity.

## FAQ

**My damage is inconsistent, why?** You are standing too close. Fissure branches bug out at point blank range. Pillars also fail to appear next to rocks and other impassable terrain.

**Armour Explosion does nothing, what is wrong?** Check that you did not socket Armour Implosion by mistake.

**Shroud does not work.** It needs a dagger, so assign it to the dagger set only.
