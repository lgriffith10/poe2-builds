---
title: Walking Calamity Shaman
class: Druid
ascendancy: Shaman
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Walking Calamity Shaman Build Guide"
  author: "cptngarbage (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/walking-calamity-shaman-build-guide
  updated: 2026-12-11
summary: "Bear-form Druid that fills Rage with Ferocious Roar, then walks through maps under a long Walking Calamity meteor shower; Polcirkeln adds chill and shatter."
tags: [shapeshift, bear, rage, melee]
damage: Fire / Physical
playstyle: Melee
difficulty: hard
budget: low
tiers:
  starter: B
  endgame: S
  bossing: A
pros:
  - "Huge area damage from Walking Calamity"
  - "Armour-stacking bear form is tanky"
  - "Strong rage-based burst"
cons:
  - "Several buffs to refresh about every 30 seconds"
  - "Several uniques to unlock the full build"
skills:
  - gem: "Rampage"
    supports: [Momentum, Burgeon II, Close Combat II, Stomping Ground, Aftershock II]
  - gem: "Walking Calamity"
    supports: [Prolonged Duration II, Elemental Armament II, Rigwald's Ferocity, Magnified Area II]
  - gem: "Maul"
    supports: [Rapid Attacks II, Armour Demolisher II, Close Combat II]
  - gem: "Ferocious Roar"
    supports: [Echoing Cry, Raging Cry, Enraged Warcry II, Magnified Area II, Cooldown Recovery II]
  - gem: "Herald of Ice"
    supports: [Magnified Area II, Elemental Armament II, Elemental Penetration, Close Combat II, Cold Mastery]
  - gem: "Savage Fury"
    supports: [Prolonged Duration II]
  - gem: "Charge Regulation"
    supports: [Her Declaration, Vitality II, Precision I]
  - gem: "Lunar Assault"
    supports: [Bhatair's Vengeance, Ancestral Call II, Rapid Attacks II, Rage III]
  - gem: "Furious Slam"
    supports: [Fist of War II, Aftershock II, Close Combat II, Rapid Attacks II]
  - gem: "Herald of Ash"
    supports: [Magnified Area II, Fire Mastery]
leveling:
  - name: "Campaign"
    steps:
      - name: "Act 1"
        skills:
          - gem: "Maul"
            supports: [Rapid Attacks I, Concentrated Area]
          - gem: "Furious Slam"
            supports: [Fist of War I, Magnified Area I]
          - gem: "Shockwave Totem"
            supports: [Urgent Totems I, Overabundance I]
          - gem: "Pounce"
          - gem: "Frost Bomb"
          - gem: "Herald of Ash"
          - gem: "Fury of the Mountain"
            supports: [Upheaval, Elemental Armament I]
          - gem: "Volcano"
      - name: "Act 2"
        skills:
          - gem: "Maul"
            supports: [Rapid Attacks I, Armour Break]
          - gem: "Furious Slam"
            supports: [Fist of War II, Magnified Area I, Aftershock I]
          - gem: "Ferocious Roar"
            supports: [Infernal Cry, Raging Cry]
          - gem: "Shockwave Totem"
            supports: [Urgent Totems I, Overabundance I]
          - gem: "Pounce"
          - gem: "Frost Bomb"
          - gem: "Herald of Ash"
            supports: [Magnified Area I]
          - gem: "Fury of the Mountain"
            supports: [Upheaval, Elemental Armament I]
      - name: "Act 3+"
        skills:
          - gem: "Rampage"
            supports: [Momentum, Burgeon I, Stomping Ground]
          - gem: "Walking Calamity"
            supports: [Prolonged Duration II, Elemental Armament II, Close Combat I]
          - gem: "Maul"
            supports: [Rapid Attacks I, Armour Break]
          - gem: "Furious Slam"
            supports: [Fist of War II, Magnified Area I, Aftershock I]
          - gem: "Fury of the Mountain"
            supports: [Upheaval, Elemental Penetration]
          - gem: "Ferocious Roar"
            supports: [Echoing Cry, Raging Cry, Enraged Warcry II]
          - gem: "Savage Fury"
          - gem: "Charge Regulation"
          - gem: "Herald of Ash"
            supports: [Magnified Area I]
      - name: "Early Maps"
        skills:
          - gem: "Rampage"
            supports: [Momentum, Burgeon II, Close Combat II, Stomping Ground, Aftershock II]
          - gem: "Walking Calamity"
            supports: [Prolonged Duration II, Elemental Armament II, Close Combat II, Magnified Area II]
          - gem: "Maul"
            supports: [Rapid Attacks II, Armour Demolisher II, Close Combat II]
          - gem: "Ferocious Roar"
            supports: [Echoing Cry, Raging Cry, Enraged Warcry II]
          - gem: "Herald of Ice"
            supports: [Magnified Area II, Elemental Armament II, Elemental Penetration]
          - gem: "Savage Fury"
            supports: [Prolonged Duration II]
          - gem: "Charge Regulation"
            supports: [Vitality II, Precision I]
          - gem: "Lunar Assault"
            supports: [Bhatair's Vengeance, Ancestral Call II, Freeze, Elemental Armament II]
          - gem: "Scavenged Plating"
            supports: [Prolonged Duration II]
          - gem: "Herald of Ash"
            supports: [Magnified Area II, Fire Mastery]
    rotations:
      - name: "Early Single Target"
        steps:
          - gem: "Maul"
            label: "Until 30 Rage"
          - gem: "Furious Slam"
            label: "Slam"
          - gem: "Maul"
            label: "x2"
          - gem: "Furious Slam"
            label: "Slam"
          - gem: "Shockwave Totem"
            label: "Use any of these if needed"
          - gem: "Ferocious Roar"
          - gem: "Volcano"
          - gem: "Frost Bomb"
          - gem: "Savage Fury"
            label: "Maintain"
      - name: "Early Clear"
        steps:
          - gem: "Maul"
            label: "Until 30 Rage"
          - gem: "Furious Slam"
            label: "Slam"
          - gem: "Maul"
            label: "2x to regain rage"
          - gem: "Furious Slam"
            label: "Fist of War if possible"
          - gem: "Pounce"
            label: "Use for mobility"
          - gem: "Savage Fury"
            label: "Maintain"
      - name: "Later Single Target"
        steps:
          - gem: "Ferocious Roar"
            label: "Generate Rage"
          - gem: "Walking Calamity"
          - gem: "Entangle"
            label: "Entangle for Critical Weakness"
          - gem: "Rampage"
            label: "Run around Boss"
          - gem: "Savage Fury"
            label: "Maintain"
      - name: "Late Clear"
        steps:
          - gem: "Ferocious Roar"
            label: "Generate Rage"
          - gem: "Lunar Assault"
            label: "Proc Bhatair's every second Calamity Cast"
          - gem: "Walking Calamity"
            label: "Calamity for 25+ seconds"
          - gem: "Rampage"
            label: "Rampage on tanky mobs"
          - gem: "Savage Fury"
            label: "Maintain"
rotations:
  - name: "Early Single Target"
    steps:
      - gem: "Maul"
        label: "Until 30 Rage"
      - gem: "Furious Slam"
        label: "Slam"
      - gem: "Maul"
        label: "x2"
      - gem: "Furious Slam"
        label: "Slam"
      - gem: "Shockwave Totem"
        label: "Use any of these if needed"
      - gem: "Ferocious Roar"
      - gem: "Volcano"
      - gem: "Frost Bomb"
      - gem: "Savage Fury"
        label: "Maintain"
  - name: "Early Clear"
    steps:
      - gem: "Maul"
        label: "Until 30 Rage"
      - gem: "Furious Slam"
        label: "Slam"
      - gem: "Maul"
        label: "2x to regain rage"
      - gem: "Furious Slam"
        label: "Fist of War if possible"
      - gem: "Pounce"
        label: "Use for mobility"
      - gem: "Savage Fury"
        label: "Maintain"
  - name: "Later Single Target"
    steps:
      - gem: "Ferocious Roar"
        label: "Generate Rage"
      - gem: "Walking Calamity"
      - gem: "Entangle"
        label: "Entangle for Critical Weakness"
      - gem: "Rampage"
        label: "Run around Boss"
      - gem: "Savage Fury"
        label: "Maintain"
  - name: "Late Clear"
    steps:
      - gem: "Ferocious Roar"
        label: "Generate Rage"
      - gem: "Lunar Assault"
        label: "Proc Bhatair's every second Calamity Cast"
      - gem: "Walking Calamity"
        label: "Calamity for 25+ seconds"
      - gem: "Rampage"
        label: "Rampage on tanky mobs"
      - gem: "Savage Fury"
        label: "Maintain"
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
    base: Maji Talisman
    mods: [Increased Physical Damage, Adds Physical Damage, Adds Cold Damage, Adds Lightning Damage, Adds Fire Damage, Critical Hit Chance]
    runes: ["Saqawal's Rune of the Sky: Gain 5% of Damage as Extra Damage of all Elements", "Farrul's Rune of the Hunt: 50% increased Attack Damage against Rare or Unique Enemies"]
  helmet:
    base: Warmonger Greathelm
    mods: [Elemental Resistances, Armour applies to Elemental Damage, Armour, +Maximum Life, Chaos Resistance]
    runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
  body:
    unique: "Cloak of Flame"
    runes: ["Tecrod's Gaze: Regenerate 1.5% of maximum Life per second", "Soul Core of Tacati: +13% to Chaos Resistance"]
  gloves:
    base: Knightly Mitts
    mods: [Armour applies to Elemental Damage, +Maximum Life, Armour, Elemental Resistances]
    runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
  boots:
    base: Ornate Greaves
    mods: [Movement Speed, Armour applies to Elemental Damage, Elemental Resistances, +Maximum Life, Armour]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
  amulet:
    unique: "Defiance of Destiny"
  ring1:
    base: Gold Ring
    mods: [+Maximum Life, Elemental Resistances, Mana Regeneration, Adds Cold Damage to Attacks, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks]
  ring2:
    unique: "Polcirkeln"
  belt:
    unique: "Goregirdle"
gearStages:
  campaign:
    weapon:
      base: Vicious Talisman
      mods: [Increased Physical Damage, Adds Physical Damage, Adds Lightning Damage, Adds Cold Damage, Adds Fire Damage, Increased Attack Speed]
      runes: ["2× Iron Rune: 16% increased Physical Damage"]
    helmet:
      base: Warrior Greathelm
      mods: [Elemental Resistances, Armour, +Maximum Life, Armour applies to Elemental Damage]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    body:
      base: Vaal Cuirass
      mods: [Armour, Elemental Resistances, +Maximum Life, Armour applies to Elemental Damage]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    gloves:
      base: Moulded Mitts
      mods: [Elemental Resistances, Increased Attack Speed, Adds Physical Damage to Attacks, Adds Cold Damage to Attacks, Adds Fire Damage to Attacks, Adds Lightning Damage to Attacks]
      runes: ["Glacial Rune: +14% to Cold Resistance"]
    boots:
      base: Stone Greaves
      mods: [Movement Speed, +Maximum Life, Elemental Resistances, Armour applies to Elemental Damage, Armour]
      runes: ["Storm Rune: +14% to Lightning Resistance"]
    amulet:
      base: Jade Amulet
      mods: [Elemental Resistances, +Level of all Melee Skills, +Maximum Life]
    ring1:
      base: Topaz Ring
      mods: [Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life]
    ring2:
      base: Topaz Ring
      mods: [Elemental Resistances, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life, Adds Cold Damage to Attacks, Adds Fire Damage to Attacks]
    belt:
      base: Rawhide Belt
      mods: [+Maximum Life, Elemental Resistances]
  mapping:
    weapon:
      base: Maji Talisman
      mods: [Increased Physical Damage, Adds Physical Damage, Adds Cold Damage, +Level of all Melee Skills, Adds Lightning Damage, Increased Attack Speed]
      runes: ["Saqawal's Rune of the Sky: Gain 5% of Damage as Extra Damage of all Elements", "Farrul's Rune of the Hunt: 50% increased Attack Damage against Rare or Unique Enemies"]
    helmet:
      base: Warmonger Greathelm
      mods: [Armour applies to Chaos Damage, Armour, Armour applies to Elemental Damage]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    body:
      unique: "Cloak of Flame"
      runes: ["Tecrod's Gaze: Regenerate 1.5% of maximum Life per second", "Soul Core of Tacati: +13% to Chaos Resistance"]
    gloves:
      base: Knightly Mitts
      mods: [Mana Leech, Armour, +Maximum Life, Armour applies to Elemental Damage, Elemental Resistances]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    boots:
      base: Bulwark Greaves
      mods: [Movement Speed, Elemental Resistances, Armour, +Maximum Life, Armour applies to Elemental Damage]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      unique: "Surefooted Sigil"
    ring1:
      base: Topaz Ring
      mods: [Elemental Resistances, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, +Maximum Life]
    ring2:
      base: Topaz Ring
      mods: [Elemental Resistances, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, Adds Cold Damage to Attacks, Adds Fire Damage to Attacks, +Maximum Life]
    belt:
      unique: "Goregirdle"
  endgame:
    weapon:
      base: Maji Talisman
      mods: [Increased Physical Damage, Adds Physical Damage, Adds Cold Damage, Adds Lightning Damage, Adds Fire Damage, Critical Hit Chance]
      runes: ["Saqawal's Rune of the Sky: Gain 5% of Damage as Extra Damage of all Elements", "Farrul's Rune of the Hunt: 50% increased Attack Damage against Rare or Unique Enemies"]
    helmet:
      base: Warmonger Greathelm
      mods: [Elemental Resistances, Armour applies to Elemental Damage, Armour, +Maximum Life, Chaos Resistance]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    body:
      unique: "Cloak of Flame"
      runes: ["Tecrod's Gaze: Regenerate 1.5% of maximum Life per second", "Soul Core of Tacati: +13% to Chaos Resistance"]
    gloves:
      base: Knightly Mitts
      mods: [Armour applies to Elemental Damage, +Maximum Life, Armour, Elemental Resistances]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    boots:
      base: Ornate Greaves
      mods: [Movement Speed, Armour applies to Elemental Damage, Elemental Resistances, +Maximum Life, Armour]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      unique: "Defiance of Destiny"
    ring1:
      base: Gold Ring
      mods: [+Maximum Life, Elemental Resistances, Mana Regeneration, Adds Cold Damage to Attacks, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks]
    ring2:
      unique: "Polcirkeln"
    belt:
      unique: "Goregirdle"
passives:
  attribute: str
  path:
    - "Guardian of the Wilds"
    - "Radial Force"
    - "Primal Spirit"
    - "Viciousness"
    - "Sharpened Claw"
    - "Swift Claw"
    - "Battle Fever"
    - "Primal Rage"
    - "Groundbreaking"
    - "Behemoth"
    - "Clawed Hammer"
    - "Craving Slaughter"
    - "Blood Rush"
    - "Piercing Claw"
    - "Vengeful Fury"
    - "Overheating Blow"
    - "One With Flame"
    - "Fulmination"
    - "Molten Being"
    - "Self Immolation"
    - "Molten Carapace"
    - "Nimble Strength"
    - "Unyielding"
    - "Heatproof"
    - "Honourless"
    - "Prism Guard"
  ascendancy: [Reactive Growth, Sacred Flow, Avatar of Evolution, Wisdom of the Maji]
  weaponSet1: [Roaring Cries, Guttural Roar]
  weaponSet2: [Protraction, Tides of Change]
farming:
  clear: 3
  single: 3
  tank: 3
  speed: 1
  style: melee
  traits: [armour]
---

## How It Works

[[Walking Calamity]] makes meteors rain around you for more than 20 seconds while you walk. It costs Glory, which you gain by generating Rage while already at maximum Rage. [[Ferocious Roar]] does both jobs: it fills your Rage, then your Glory. [[Savage Fury]] is a damage boost to keep active.

With [[Polcirkeln]] and added cold damage on your gear, the enemies you chill can shatter as though frozen, so [[Herald of Ice]] chains explosions through the pack. [[Rampage]] and [[Furious Slam]] deal with tougher targets.

## Defences

The build turns physical damage into elemental damage, then reduces it. [[Cloak of Flame]] and Avatar of Evolution shift about 65% of physical damage taken to elemental. Three layers then apply: high armour with "Armour also applies to Elemental Damage", [[Goregirdle]], and Reactive Growth, which lowers the damage of an element each time it hits you.

The 1.0 version of the source uses a different ascendancy order:

- **Reactive Growth** first, for the elemental damage reduction.
- **Sacred Flow** gives 40 Spirit per empty charm slot, so leave enough slots empty to run your reservations.
- **Avatar of Evolution** adds the damage shift and doubles your adaptations.
- **Wisdom of the Maji** unlocks the Bonded modifiers of your runes and idols. It gets better with every extra socket.

The source skips Lord of the Wilds: it says the node leaves you with less usable Spirit, even with a 200 Spirit sceptre.

## Playstyle

**Early.** [[Maul]] until you have 30 Rage, then [[Furious Slam]], and repeat. Use [[Shockwave Totem]], [[Volcano]] or [[Frost Bomb]] on bosses when needed, and [[Pounce]] to move.

**Mapping.** Use [[Ferocious Roar]] to fill Rage and Glory, then [[Walking Calamity]], and walk. Use [[Lunar Assault]] before every second Walking Calamity to trigger Bhatair's Vengeance. [[Rampage]] finishes tanky monsters.

**Bossing.** Same start, then run around the boss with Rampage while the meteors fall. An [[Entangle]] cast can apply Critical Weakness.

## Endgame Progression

**Campaign.** Upgrade your talisman about every 10 levels: base damage makes or breaks the build. Look for physical damage first, then attack speed and flat elemental damage. The body armour gives most of your armour, so take the highest value you can.

**Early maps.** Get high armour on every piece and a good talisman first. Then buy Cloak of Flame and Goregirdle together.

**Endgame.** Look for "Armour also applies to Elemental Damage" on helmet, gloves and boots, and "Armour also applies to Chaos Damage" on the helmet. A Cloak of Flame corrupted above 50% is the upgrade to chase. [[Defiance of Destiny]] makes you very hard to kill, but it costs you resistances. [[Lavianga's Spirits]] replaces the mana flask button with passive regeneration.

**Luxury.** [[Headhunter]] and [[Mageblood]] are strong but very expensive. Headhunter takes the place of Goregirdle, so go back to Goregirdle or Mageblood for difficult bosses.

## Gear Priorities

The talisman first, then armour, life and resistances. The core uniques are [[Cloak of Flame]], [[Goregirdle]] and [[Polcirkeln]], with [[Defiance of Destiny]] as a costly addition.

## FAQ

**I'm running into mana issues, what should I check?** A well rolled mana flask, a Sapphire jewel with "Recover 2% of Mana on Kill", and [[Pounce]] linked to [[Mark of Siphoning II]].

**Can I use a rare body armour?** Yes, once your armour is high enough: it frees up your other affixes, but you take bigger physical hits. Never wear one together with [[Goregirdle]], though.
