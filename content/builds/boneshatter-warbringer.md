---
title: Boneshatter Warbringer
class: Warrior
ascendancy: Warbringer
author: Exile Codex
updated: 2026-12-12
patch: "1.0"
source:
  title: "Boneshatter Warbringer Build Guide"
  author: "cptngarbage (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/boneshatter-warbringer-leveling-guide
  updated: 2026-12-11
summary: "Mace Warbringer that primes packs for stun with Leap Slam and shatters them with Boneshatter, while Earthshatter pillars detonate on their own through stacked Aftershock chance. Two-handed in the campaign, then mace and shield."
tags: [melee, mace, stun, slam, league start, ssf]
damage: Physical / Fire
playstyle: Melee
difficulty: medium
budget: low
pros:
  - "Needs no uniques: fine for SSF and Hardcore"
  - "Huge stun explosions on packs"
  - "Aftershocks detonate Earthshatter pillars without warcries"
  - "Very solid defence with mace and shield"
cons:
  - "Boneshatter needs enemies primed for stun first"
  - "Animation cancelling with dodge roll is needed to feel smooth"
  - "Slow, heavy attacks compared to ranged builds"
skills:
  - gem: "Earthshatter"
    supports: [Aftershock II, Heavy Swing, Close Combat II, Heft]
    weaponSet: 1
    note: "Pillars whose aftershocks deal the explosion damage"
  - gem: "Boneshatter"
    supports: [Impact Shockwave, Close Combat II, Magnified Area II, Armour Explosion]
    weaponSet: 1
    note: "Main clear skill; explodes on enemies primed for stun"
  - gem: "Infernal Cry"
    supports: [Enraged Warcry I, Lifetap, Tireless]
    weaponSet: 2
    note: "Empowers attacks and detonates pillars"
  - gem: "Herald of Ash"
    supports: [Cannibalism I, Magnified Area II]
    note: "Fire damage and burning explosions"
  - gem: "Leap Slam"
    supports: [Brink II, Frantic Rapid Attacks, Holy Descent, Crater]
    weaponSet: 1
    note: "Primes enemies for stun; keep it low level with Brink II"
  - gem: "Hammer of the Gods"
    supports: [Fist of War I, Heavy Swing, Rageforged I, Close Combat I]
    weaponSet: 1
    note: "Heavy finisher; empower it with Infernal Cry first"
  - gem: "Seismic Cry"
    supports: [Raging Cry, Overpowering Fury, Lifetap, Tireless]
    weaponSet: 2
    note: "Detonates Earthshatter pillars"
  - gem: "Forge Hammer"
    supports: [Close Combat II, Elemental Armament II, Fire Penetration II]
    weaponSet: 1
    note: "Extra burst on bosses"
  - gem: "War Banner"
    supports: [Magnified Area II, Prolonged Duration II, Mobility]
    note: "Extra damage on bosses"
  - gem: "Charge Regulation"
    supports: []
leveling:
  - name: "Campaign"
    steps:
      - name: "Act 1"
        skills:
          - gem: "Mace Strike"
            supports: [Concentrated Area, Rapid Attacks I]
          - gem: "Boneshatter"
            supports: [Impact Shockwave, Magnified Area I]
          - gem: "Rolling Slam"
            supports: [Rapid Attacks I, Brink I]
          - gem: "Shockwave Totem"
            supports: [Overabundance I, Execute I]
          - gem: "Infernal Cry"
          - gem: "Perfect Strike"
            supports: [Rapid Attacks I, Window of Opportunity I]
          - gem: "Herald of Ash"
            supports: [Magnified Area I]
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
          - gem: "Earthshatter"
            supports: [Rapid Attacks I, Upheaval]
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
            supports: [Impact Shockwave, Magnified Area I, Armour Explosion]
          - gem: "Forge Hammer"
            supports: [Fist of War II, Execute II]
          - gem: "Shockwave Totem"
            supports: [Overabundance I, Urgent Totems III]
          - gem: "Earthshatter"
            supports: [Rapid Attacks II, Upheaval, Close Combat I]
          - gem: "Infernal Cry"
            supports: [Raging Cry]
          - gem: "Leap Slam"
            supports: [Brink I, Crater, Rapid Attacks II]
          - gem: "Herald of Ash"
            supports: [Cannibalism I]
          - gem: "Hammer of the Gods"
            supports: [Fist of War I, Heavy Swing]
          - gem: "Seismic Cry"
            supports: [Raging Cry]
          - gem: "War Banner"
      - name: "Early Maps"
        skills:
          - gem: "Earthshatter"
            supports: [Aftershock II, Heavy Swing, Close Combat II, Heft]
          - gem: "Boneshatter"
            supports: [Impact Shockwave, Close Combat II, Magnified Area II, Armour Explosion]
          - gem: "Infernal Cry"
            supports: [Enraged Warcry I, Lifetap, Tireless]
          - gem: "Herald of Ash"
            supports: [Cannibalism I, Magnified Area II]
          - gem: "Leap Slam"
            supports: [Brink II, Frantic Rapid Attacks, Holy Descent, Crater]
          - gem: "Hammer of the Gods"
            supports: [Fist of War I, Heavy Swing, Rageforged I, Close Combat I]
          - gem: "Seismic Cry"
            supports: [Raging Cry, Overpowering Fury, Lifetap, Tireless]
          - gem: "Forge Hammer"
            supports: [Close Combat II, Elemental Armament II, Fire Penetration II]
          - gem: "War Banner"
            supports: [Magnified Area II, Prolonged Duration II, Mobility]
          - gem: "Charge Regulation"
    rotations:
      - name: "Clear"
        steps:
          - gem: "Leap Slam"
            label: "Either or"
          - gem: "Mace Strike"
          - gem: "Boneshatter"
            label: "On Primed"
      - name: "Single Target Very Early"
        steps:
          - gem: "Mace Strike"
            label: "Until Primed"
          - gem: "Shockwave Totem"
          - gem: "Boneshatter"
            label: "To Stun"
          - gem: "Infernal Cry"
            label: "2 to 3 times"
          - gem: "Earthquake"
          - gem: "Mace Strike"
            label: "repeat"
          - gem: "Shockwave Totem"
      - name: "Single Target Perfect Strike"
        steps:
          - gem: "Mace Strike"
            label: "Until Primed"
          - gem: "Boneshatter"
            label: "To Stun"
          - gem: "Infernal Cry"
            label: "Whenever Possible (Always on Stun)"
          - gem: "Perfect Strike"
          - gem: "Mace Strike"
            label: "Whenever Perfect Strike is unsafe"
      - name: "Single Target Forge Hammer"
        steps:
          - gem: "Forge Hammer"
          - gem: "Shockwave Totem"
            label: "2x"
          - gem: "Infernal Cry"
            label: "Trigger Hammer"
          - gem: "Leap Slam"
            label: "Leap on Boss or Mace Strike"
          - gem: "Mace Strike"
      - name: "Single Target Late"
        steps:
          - gem: "Earthshatter"
            label: "x3"
          - gem: "Seismic Cry"
            label: "Pop Spikes"
          - gem: "Infernal Cry"
            label: "Trigger Hammer"
          - gem: "Earthshatter"
            label: "Repeat Until Stunned"
          - gem: "Seismic Cry"
          - gem: "Infernal Cry"
            label: "Hammertime"
          - gem: "Hammer of the Gods"
rotations:
  - name: "Clear"
    steps:
      - gem: "Leap Slam"
        label: "Either or"
      - gem: "Mace Strike"
      - gem: "Boneshatter"
        label: "On Primed"
  - name: "Single Target Very Early"
    steps:
      - gem: "Mace Strike"
        label: "Until Primed"
      - gem: "Shockwave Totem"
      - gem: "Boneshatter"
        label: "To Stun"
      - gem: "Infernal Cry"
        label: "2 to 3 times"
      - gem: "Earthquake"
      - gem: "Mace Strike"
        label: "repeat"
      - gem: "Shockwave Totem"
  - name: "Single Target Perfect Strike"
    steps:
      - gem: "Mace Strike"
        label: "Until Primed"
      - gem: "Boneshatter"
        label: "To Stun"
      - gem: "Infernal Cry"
        label: "Whenever Possible (Always on Stun)"
      - gem: "Perfect Strike"
      - gem: "Mace Strike"
        label: "Whenever Perfect Strike is unsafe"
  - name: "Single Target Forge Hammer"
    steps:
      - gem: "Forge Hammer"
      - gem: "Shockwave Totem"
        label: "2x"
      - gem: "Infernal Cry"
        label: "Trigger Hammer"
      - gem: "Leap Slam"
        label: "Leap on Boss or Mace Strike"
      - gem: "Mace Strike"
  - name: "Single Target Late"
    steps:
      - gem: "Earthshatter"
        label: "x3"
      - gem: "Seismic Cry"
        label: "Pop Spikes"
      - gem: "Infernal Cry"
        label: "Trigger Hammer"
      - gem: "Earthshatter"
        label: "Repeat Until Stunned"
      - gem: "Seismic Cry"
      - gem: "Infernal Cry"
        label: "Hammertime"
      - gem: "Hammer of the Gods"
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
    base: Flanged Mace
    mods: [Adds Physical Damage, Increased Physical Damage, Increased Attack Speed]
  offhand:
    base: Fortress Tower Shield
    mods: [+Maximum Life, +Strength, Fire Resistance, Cold Resistance]
  helmet:
    base: Guardian Greathelm
    mods: [Armour, +Maximum Life, +Strength, Fire Resistance]
  body:
    base: Soldier Cuirass
    mods: [Armour, +Strength]
  gloves:
    base: Knightly Mitts
    mods: [Increased Attack Speed, Adds Physical Damage to Attacks, Mana Leech, Life Leech]
  boots:
    base: Bulwark Greaves
    mods: [Movement Speed, +Maximum Life, Armour]
  amulet:
    unique: "Surefooted Sigil"
  ring1:
    base: Topaz Ring
    mods: [Elemental Resistances, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks]
  ring2:
    base: Topaz Ring
    mods: [Elemental Resistances, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks]
  belt:
    base: Utility Belt
    mods: [Chaos Resistance, +Strength, +Maximum Life]
  weapon2:
    base: Solemn Maul
    mods: [Adds Physical Damage, Increased Physical Damage, Increased Attack Speed]
  offhand2:
    base: Solemn Maul
    mods: [Adds Physical Damage, Increased Physical Damage, Increased Attack Speed]
passives:
  attribute: str
  path:
    - "Sturdy Metal"
    - "Blood Rush"
    - "Relentless"
    - "Polished Iron"
    - "Blade Catcher"
    - "Split the Earth"
    - "Skullcrusher"
    - "Made to Last"
    - "Giants Bellow"
    - "Hunker Down"
    - "Vigilance"
    - "Lay Siege"
    - "Splitting Ground"
    - "Defender's Resolve"
    - "Primal Growth"
    - "Battle Fever"
    - "Impact Force"
    - "Impact Area"
    - "Clawed Hammer"
    - "Honourless"
  ascendancy: [Anvil's Weight, Warcaller's Bellow, Imploding Impacts, Renly's Training]
  weaponSet1: [Unyielding, Crushing Verdict, Tribal Fury, Devastation, Ruination, Groundbreaking]
  weaponSet2: [Admonisher, Vocal Empowerment, Escalation, Roaring Cries, Cacophony, Inherited Strength, Guttural Roar, Deafening Cries]
farming:
  clear: 2
  single: 2
  tank: 3
  speed: 2
  style: melee
  traits: [armour, physical, block]
---
## How It Works

Enemies primed for stun explode when [[Boneshatter]] hits them. [[Leap Slam]] into a pack primes it, then Boneshatter shatters the whole group. A glowing orb above a monster shows that it is primed.

The Warbringer version adds a second engine: [[Earthshatter]] raises up to nine rock pillars that explode when you use [[Infernal Cry]] or [[Seismic Cry]]. An aftershock repeats a slam, and Earthshatter's aftershocks use the damage of the pillar explosion rather than the weak initial hit. With enough aftershock chance you can just hold the button: the pillars explode on their own, no warcry needed.

The ascendancy takes Anvil's Weight first (armour break everywhere, which enables Armour Explosion), then Warcaller's Bellow for warcries, Imploding Impacts for damage, and Renly's Training with the one-handed mace and shield. Swap Warcaller's Bellow for Turtle Charm once you have Svalinn. The build plays a two-handed mace through the campaign before moving to mace and shield.

## Playstyle

**Packs.** [[Leap Slam]], dodge roll out of the landing, [[Boneshatter]] a primed enemy, roll again. [[Mace Strike]] anything that did not get primed.

**Bosses.** [[Earthshatter]] until the boss is heavy stunned, then [[Seismic Cry]] and [[Infernal Cry]] to detonate the pillars, then [[Hammer of the Gods]]. Pre-place pillars while a boss spawns or before opening an essence. In the early campaign, Perfect Strike and Shockwave Totem handle single target.

## Gear Priorities

Resistances and life first, then attributes. Most of your physical damage reduction comes from the body armour: wear the highest armour chest you can. On the mace: high base physical damage, then added elemental damage, Iron Runes in empty sockets, and upgrade about every 10 levels. Movement speed on boots, attack speed on gloves. No uniques required; Sadist's Mercy is a cheap, strong weapon later and Kaom's Madness replaces Upheaval II.

## FAQ

**Why doesn't Leap Slam prime enemies?** Keep it at a low level so it does not kill them, link it to Brink (it stops the heavy stun so they stay primed) and to Overpower so a low level Leap Slam still builds enough stun.

**Bosses take too long.** Follow the rotation: without warcries Hammer of the Gods deals a fraction of its damage. Infernal Cry has a short cooldown and boosts Earthshatter too.

**How do I fix mana?** One mana leech roll on a ring or the gloves. Do not level Leap Slam, Infernal Cry or Seismic Cry unless you have a fifth socket for Lifetap.

**I die after leaping into packs.** Most levelling damage is physical, so wear the highest armour chest, and dodge roll right after landing so monsters swing at nothing.

**Perfect Strike deals no damage.** Release it as the mace flashes during the backswing; if the timing does not click, replace Window of Opportunity with Fire Infusion.
