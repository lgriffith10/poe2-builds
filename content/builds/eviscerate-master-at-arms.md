---
title: Eviscerate Master at Arms
class: Duelist
ascendancy: Master at Arms
author: Exile Codex
updated: 2026-12-25
patch: "1.0"
source:
  title: "Eviscerate Master at Arms Build Guide"
  author: "Carn_ (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/eviscerate-master-at-arms-build-guide
  updated: 2026-12-21
summary: "Two-button sword Duelist: Engage with Greentusk builds Frenzy Charges, then Eviscerate spends them to dash from enemy to enemy until the screen is empty."
tags: [sword, melee, physical, frenzy charges, leech, league start]
damage: Physical
playstyle: Melee
difficulty: medium
budget: medium
tiers:
  starter: S
tierChanges:
  starter: new
pros:
  - "Two buttons clear maps: Engage, then Eviscerate"
  - "Eviscerate moves you from target to target on its own"
  - "Full boss setup can kill most bosses with one Eviscerate"
  - "Strong life leech from Blood of the Arena and Abundance"
cons:
  - "Much smoother with Greentusk; without it you need a buckler and Parry"
  - "The full boss combo is a nine-step opener"
  - "Mana needs a fix: leech on gear, or paying with life"
skills:
  - gem: "Parry"
    supports: [Mobility]
    note: "Granted by Greentusk; only used by hand if you play without Greentusk"
  - gem: "Blood of the Arena"
    supports: [Cannibalism II]
    note: "From the Formative Years node: physical damage causes Blood Loss that you leech back"
  - gem: "Eviscerate"
    supports: [Heightened Charges, Atalui's Bloodletting, Vampirism, Momentum, Close Combat II]
    weaponSet: 1
    note: "Main damage; spends Frenzy Charges. Use Heavy Swing if Atalui's Bloodletting is too expensive"
  - gem: "Ferocious Roar"
    supports: [Tireless, Echoing Cry, Enraged Warcry II]
    note: "Weapon set III with the talisman: empowers Eviscerate"
  - gem: "Slicing Winds"
    supports: [Prolonged Duration II, Heightened Charges, Perpetual Charge]
    weaponSet: 1
    note: "Boss buff: spends Frenzy Charges so your attacks apply Wind Blades"
  - gem: "Rending Dash"
    supports: [Cooldown Recovery II, Rapid Attacks II, Magnified Area II]
    weaponSet: 2
    note: "Sets off the Wind Blades left by Eviscerate; also a movement skill"
  - gem: "War Banner"
    supports: [Magnified Area II, Prolonged Duration II, Daresso's Passion]
    note: "Boss damage; Daresso's Passion keeps it up all the time"
  - gem: "Infernal Cry"
    supports: [Enraged Warcry II, Tireless, Echoing Cry]
    weaponSet: 1
    note: "Empowers Eviscerate before the burst"
  - gem: "Engage"
    supports: [Charge Profusion II, Rapid Attacks II, Ancestral Call II]
    weaponSet: 2
    note: "Builds the Frenzy Charges; higher gem levels give more of them"
  - gem: "Pounce"
    supports: [Bloodhound's Mark, Mark for Death II, Charged Mark]
    note: "Weapon set III: movement, and marks bosses with Bloodhound's Mark"
  - gem: "Herald of Ash"
    supports: [Magnified Area II, Fire Mastery, Swift Affliction I]
    note: "Extra clear; Eternal Rage is the upgrade if you have the Spirit"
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
      - name: "Eviscerate Swap"
        skills:
          - gem: "Engage"
            supports: [Rapid Attacks II, Charge Profusion I, Rage II]
          - gem: "Eviscerate"
            supports: [Heightened Charges, Momentum, Vampirism, Close Combat I]
          - gem: "Infernal Cry"
            supports: [Raging Cry, Tireless, Echoing Cry]
          - gem: "Herald of Ash"
          - gem: "Skewer"
            supports: [Rapid Attacks II]
          - gem: "War Banner"
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: conversion
rotations:
  - name: "Map Clear"
    steps:
      - gem: "Engage"
      - gem: "Eviscerate"
  - name: "Bossing (simple)"
    steps:
      - gem: "Ferocious Roar"
        label: "Opener"
      - gem: "War Banner"
      - gem: "Engage"
        label: "Loop"
      - gem: "Eviscerate"
  - name: "Bossing (maximum damage)"
    steps:
      - gem: "Engage"
        label: "Opener"
      - gem: "Slicing Winds"
      - gem: "War Banner"
      - gem: "Pounce"
      - gem: "Infernal Cry"
      - gem: "Ferocious Roar"
      - gem: "Engage"
      - gem: "Eviscerate"
      - gem: "Rending Dash"
      - gem: "Engage"
        label: "Loop"
      - gem: "Eviscerate"
gear:
  weapon:
    base: Greatsword
    mods: [Increased Physical Damage, Adds Physical Damage, +Level of all Melee Skills]
    runes: ["2× Perfect Iron Rune: 20% increased Physical Damage"]
  offhand:
    base: Greatsword
    mods: [+Level of all Melee Skills, Increased Physical Damage, Adds Physical Damage]
    runes: ["2× Perfect Iron Rune: 20% increased Physical Damage"]
    note: "Second two-handed sword: needs Giant's Blood"
  helmet:
    base: Imperial Greathelm
    mods: [+Maximum Life, Armour applies to Elemental Damage, Armour]
    runes: ["Greater Storm Rune: +18% to Lightning Resistance"]
  body:
    base: Warlord Cuirass
    mods: [+Maximum Life, Armour applies to Elemental Damage, Armour, Chaos Resistance]
    runes: ["Greater Body Rune: +75 to maximum Life", "Greater Storm Rune: +18% to Lightning Resistance"]
  gloves:
    base: Massive Mitts
    mods: [Lightning Resistance, Adds Lightning Damage to Attacks, +Maximum Life, +Level of all Melee Skills, Life Leech, Armour]
    runes: ["Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
  boots:
    base: Tasalian Greaves
    mods: [Movement Speed, +Maximum Life, Armour applies to Elemental Damage]
    runes: ["Greater Storm Rune: +18% to Lightning Resistance"]
  amulet:
    base: Jade Amulet
    mods: [+Level of all Melee Skills, +Maximum Life]
  ring1:
    base: Prismatic Ring
    mods: [Fire Resistance, Chaos Resistance, +Maximum Mana, +Maximum Life, Mana Leech]
  ring2:
    base: Ruby Ring
    mods: [Mana Leech]
  belt:
    base: Plate Belt
    mods: [Fire Resistance, Lightning Resistance, +Maximum Life, Armour, Chaos Resistance]
  weapon2:
    unique: "Greentusk"
    note: "Weapon set II, for Engage. Weapon set III holds Amor Mandragora for Pounce and Ferocious Roar"
  offhand2:
    unique: "Greentusk"
gearStages:
  campaign:
    weapon:
      base: Bastard Sword
      mods: [Increased Physical Damage]
    helmet:
      base: Rusted Greathelm
      mods: [+Maximum Life, Cold Resistance]
    body:
      base: Fur Plate
      mods: [Armour, +Maximum Life, Fire Resistance]
    gloves:
      base: Stocky Mitts
      mods: [Adds Lightning Damage to Attacks]
    boots:
      base: Rough Greaves
      mods: [Movement Speed]
    ring1:
      base: Iron Ring
      mods: [Adds Physical Damage to Attacks]
    ring2:
      base: Iron Ring
      mods: [Adds Physical Damage to Attacks]
    belt:
      base: Rawhide Belt
      mods: [+Maximum Life, Lightning Resistance]
    weapon2:
      base: Changeling Talisman
      mods: []
  mapping:
    weapon:
      base: Arced Blade
      mods: [Increased Physical Damage, Adds Physical Damage]
    helmet:
      base: Commander Greathelm
      mods: [+Maximum Life, Fire Resistance, Cold Resistance, Armour applies to Elemental Damage]
    body:
      base: Vaal Cuirass
      mods: [+Maximum Life, Cold Resistance, Lightning Resistance, Armour applies to Elemental Damage]
    gloves:
      base: Runemastered Riveted Mitts
      mods: [Adds Physical Damage to Attacks, +Maximum Life, +Level of all Melee Skills]
    boots:
      base: Plated Greaves
      mods: [Movement Speed, Armour applies to Elemental Damage]
    amulet:
      base: Amber Amulet
      mods: [+Maximum Life, Elemental Resistances]
    ring1:
      base: Topaz Ring
      mods: [Adds Lightning Damage to Attacks, Cold Resistance]
    ring2:
      base: Ruby Ring
      mods: [Adds Lightning Damage to Attacks, +Maximum Life, Fire Resistance]
    belt:
      base: Plate Belt
      mods: [+Maximum Life, Fire Resistance, Lightning Resistance]
    weapon2:
      unique: "Greentusk"
    offhand2:
      unique: "Greentusk"
  endgame:
    weapon:
      base: Greatsword
      mods: [Increased Physical Damage, Adds Physical Damage, +Level of all Melee Skills]
      runes: ["2× Perfect Iron Rune: 20% increased Physical Damage"]
    offhand:
      base: Greatsword
      mods: [+Level of all Melee Skills, Increased Physical Damage, Adds Physical Damage]
      runes: ["2× Perfect Iron Rune: 20% increased Physical Damage"]
    helmet:
      base: Imperial Greathelm
      mods: [+Maximum Life, Armour applies to Elemental Damage, Armour]
      runes: ["Greater Storm Rune: +18% to Lightning Resistance"]
    body:
      base: Warlord Cuirass
      mods: [+Maximum Life, Armour applies to Elemental Damage, Armour, Chaos Resistance]
      runes: ["Greater Body Rune: +75 to maximum Life", "Greater Storm Rune: +18% to Lightning Resistance"]
    gloves:
      base: Massive Mitts
      mods: [Lightning Resistance, Adds Lightning Damage to Attacks, +Maximum Life, +Level of all Melee Skills, Life Leech, Armour]
      runes: ["Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
    boots:
      base: Tasalian Greaves
      mods: [Movement Speed, +Maximum Life, Armour applies to Elemental Damage]
      runes: ["Greater Storm Rune: +18% to Lightning Resistance"]
    amulet:
      base: Jade Amulet
      mods: [+Level of all Melee Skills, +Maximum Life]
    ring1:
      base: Prismatic Ring
      mods: [Fire Resistance, Chaos Resistance, +Maximum Mana, +Maximum Life, Mana Leech]
    ring2:
      base: Ruby Ring
      mods: [Mana Leech]
    belt:
      base: Plate Belt
      mods: [Fire Resistance, Lightning Resistance, +Maximum Life, Armour, Chaos Resistance]
    weapon2:
      unique: "Greentusk"
    offhand2:
      unique: "Greentusk"
passives:
  attribute: str
  path:
    - "Guts and Glory"
    - "Armed to the Teeth"
    - "Prolonged Fury"
    - "Blood Rush"
    - "Light on your Feet"
    - "Momentum"
    - "Gem Enthusiast"
    - "Battle Trance"
    - "For Justice"
    - "For Honour"
    - "Giant's Blood"
    - "Cruel Methods"
    - "Tempered Defences"
    - "Polished Iron"
    - "Blade Catcher"
    - "Beef"
    - "Redblade Discipline"
    - "Brinerot Ferocity"
    - "Mutewind Agility"
    - "Path of the Renegade"
  ascendancy: [Manifold Master, Formative Years, Defensive Styles, Traditions of Combat]
  weaponSet1: [Devastation, Combat Prowess, Overwhelm, For Battle, Singular Purpose]
  weaponSet2: [Mass Hysteria, Full Counter, Sand in the Eyes, Reverberating Parry]
farming:
  clear: 3
  single: 3
  tank: 2
  speed: 3
  style: melee
  traits: [armour, physical]
---

## How It Works

[[Eviscerate]] spends your Frenzy Charges to dash between enemies and slash everything around you, until the targets or the charges run out. [[Engage]] supplies those charges. Normally it only does so against a Parried target, but with [[Greentusk]] in the main hand every hit counts as if the target were Parried. A second Greentusk in the off hand of weapon set II makes Engage apply the debuff for real, which raises the damage the target takes.

Weapon sets matter here, because Manifold Master gives you a third one:

- **Set I:** the big two-handed swords, for Eviscerate.
- **Set II:** Greentusk, for Engage.
- **Set III:** a talisman for [[Pounce]] and [[Ferocious Roar]] in the version shown here, or a sword for [[Slicing Winds]], [[Sandblast]] and [[Infernal Cry]] in the sand version.

The page can only label sets I and II, so skills without a label belong to set III or do not care.

The ascendancy starts with Manifold Master. Put Weapon Mastery: Ruin on set I for splash damage, Determination on set II for a longer Parried debuff, and Pinpoint on set III for cooldowns. Formative Years gives [[Blood of the Arena]], Defensive Styles gives Abundance so leeched life can overflow, and Traditions of Combat comes last.

## Leveling

Up to level 41 you play another combo: hold [[Bloodied Blade]] to enter Ready Stance, then release [[Charged Slash]]. Add Infernal Cry on bosses while you are in the stance. Once you have [[Skewer]], open boss fights with it and use it again after a Heavy Stun. Eviscerate takes over after that.

## Playstyle

**Mapping.** Engage, Eviscerate, repeat. In the sand version, start with Sandblast.

**Bosses, simple version.** Ferocious Roar and [[War Banner]], then loop Engage and Eviscerate.

**Bosses, full version.** Engage, Slicing Winds, War Banner, Pounce, Infernal Cry, Ferocious Roar, Engage, Eviscerate, then [[Rending Dash]] to set off the Wind Blades. After that, go back to Engage and Eviscerate. You rarely need all of it.

**Sand version.** Sandblast with Eroding Sands breaks armour very quickly, which turns on [[Scavenged Plating]] for defence. It drops the talisman and its two skills.

## Defences

Life comes first, because Abundance lets leech go past your maximum. Then armour, with "Armour applies to Elemental Damage" wherever it costs you neither life nor resistances. The body armour carries most of it. Cap resistances at 75%. With Karui Artefacts, the mana flask also works as a guard skill: press it when in danger, along with the life flask.

## Gear Priorities

- **Two-handed sword:** high physical damage and +levels to melee skills. Raw damage beats attack speed.
- **[[Greentusk]]:** the build works without it, but feels much better with it. Patch 1.0.1 also gave it a Verisium upgrade.
- **Giant's Blood:** optional. It pays off once both swords have +melee levels. If attributes are a problem, take Vaal Artefacts instead of Karui Artefacts.
- **Amulet anoint:** Frenetic early, Fervour later.
- **Supports to buy last:** Atalui's Bloodletting (Heavy Swing until then) and Daresso's Passion.

## FAQ

**How do I play without Greentusk?** Put a one-handed sword and a buckler in weapon set II. Hold Bloodied Blade for Ready Stance, use [[Parry]], then Engage.

**How do I get three Frenzy Charges per Engage?** Raise the level of the Engage gem.

**I run out of mana.** Look for physical damage leeched as mana on a ring or gloves. Price of Freedom on the tree also helps, and so does a Sapphire jewel with mana on kill. [[Blood Price]] removes the problem by making skills cost life.
