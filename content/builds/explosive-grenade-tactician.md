---
title: Cluster Grenade Tactician
class: Mercenary
ascendancy: Tactician
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Grenade Mercenary Leveling Guide"
  author: "ZiggyD (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/grenade-mercenary-leveling-guide
  updated: 2026-12-18
summary: "Beginner-friendly crossbow Tactician: Cluster Grenade carpets the screen with explosions and feeds Scrap Collector, which keeps every grenade ready, while Pin and heavy armour keep you safe."
tags: [crossbow, grenade, fire, pin, league start, leveling]
damage: Fire / Physical
playstyle: Ranged
difficulty: easy
budget: low
tiers: {endgame: A, bossing: S}
pros:
  - "Very beginner-friendly and easy to gear with self-found loot"
  - "Huge area damage and very high boss damage"
  - "Pin and Tactician armour scaling make it very safe"
cons:
  - "Grenades have a fuse: place them where enemies will be"
  - "Very bright effects can cost frames and hide ground effects"
  - "The source's step by step leveling only covers Act 1 so far"
skills:
  - gem: "Cluster Grenade"
    supports: [Concentrated Area, Payload, Breaking Pin, Elemental Armament II, Second Wind III]
    note: "Main skill: hold it down on packs; it drops the scraps that fuel your other grenades"
  - gem: "Explosive Grenade"
    supports: [Elemental Armament II, Short Fuse I, Fire Attunement, Concentrated Area, Rapid Attacks II]
    note: "Boss damage: spend all its charges, including the free ones from Scrap Collector"
  - gem: "Gas Grenade"
    supports: [Corrosion, Deadly Poison II, Persistent Ground II, Nova Projectiles, Magnified Area II]
    note: "Armour break for longer fights, and bigger explosions"
  - gem: "Oil Grenade"
    supports: [Potent Exposure, Persistent Ground II, Nova Projectiles, Maim, Magnified Area II]
    note: "Lowers resistances and slows tough enemies"
  - gem: "Flash Grenade"
    supports: [Heft, Payload, Life Leech III, Pure Brutality, Concentrated Area]
    note: "Near-instant stun and blind; your emergency button"
  - gem: "Scrap Collector"
    supports: [Abundant Remnants II, Harmonic Remnants II]
    note: "Scraps give extra grenade uses, so you can fire while charges are spent"
  - gem: "Scavenged Plating"
    supports: [Prolonged Duration II, Precision I]
    note: "Armour from breaking enemy armour"
  - gem: "Herald of Ash"
    supports: [Magnified Area II, Fire Mastery]
    note: "Burning explosions for clear"
leveling:
  - steps:
      - name: "Act 1"
        skills:
          - gem: "Fragmentation Rounds"
            supports: [Rapid Attacks I]
          - gem: "Permafrost Bolts"
            supports: [Ice Bite I]
          - gem: "Explosive Grenade"
            supports: [Elemental Armament I, Fire Attunement]
          - gem: "Flash Grenade"
            supports: [Magnified Area I, Brutality I]
          - gem: "Gas Grenade"
            supports: [Elemental Armament I]
          - gem: "Scrap Collector"
      - name: "Early Maps"
        skills:
          - gem: "Explosive Grenade"
            supports: [Elemental Armament II, Short Fuse I, Fire Attunement, Concentrated Area, Rapid Attacks II]
          - gem: "Cluster Grenade"
            supports: [Concentrated Area, Payload, Breaking Pin, Elemental Armament II, Second Wind III]
          - gem: "Gas Grenade"
            supports: [Corrosion, Deadly Poison II, Persistent Ground II, Nova Projectiles, Magnified Area II]
          - gem: "Oil Grenade"
            supports: [Potent Exposure, Persistent Ground II, Nova Projectiles, Maim, Magnified Area II]
          - gem: "Flash Grenade"
            supports: [Heft, Payload, Life Leech III, Pure Brutality, Concentrated Area]
          - gem: "Scrap Collector"
            supports: [Abundant Remnants II, Harmonic Remnants II]
          - gem: "Scavenged Plating"
            supports: [Prolonged Duration II, Precision I]
          - gem: "Herald of Ash"
            supports: [Magnified Area II, Fire Mastery]
rotations:
  - name: "Clear"
    steps:
      - gem: "Gas Grenade"
        label: "For longer fights"
      - gem: "Oil Grenade"
        label: "Against tougher enemies"
      - gem: "Cluster Grenade"
        label: "Hold it"
  - name: "Bosses"
    steps:
      - gem: "Gas Grenade"
        label: "Prepare the area"
      - gem: "Oil Grenade"
        label: "Prepare the area"
      - gem: "Cluster Grenade"
        label: "x2"
      - gem: "Explosive Grenade"
        label: "Spend all charges"
campaignChoices:
  relics: duration
  venom: mana
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: conversion
gear:
  weapon:
    base: Cannonade Crossbow
    mods: [Adds Fire Damage, Adds Lightning Damage, +Level of all Projectile Skills, Increased Elemental Damage with Attacks, Increased Attack Speed]
    runes: ["Storm Rune: Adds 1 to 20 Lightning Damage", "Desert Rune: Adds 7 to 11 Fire Damage"]
  helmet:
    unique: "The Three Dragons"
    runes: ["Bear Idol: 10% increased Area of Effect"]
  body:
    base: Heavy Plate
    mods: [+Maximum Life, Armour applies to Elemental Damage, Elemental Resistances, Armour]
  gloves:
    base: Knightly Mitts
    mods: [Adds Fire Damage to Attacks, Adds Lightning Damage to Attacks, Elemental Resistances, Increased Attack Speed, +Maximum Life]
    runes: ["The Greatwolf's Rune of Claws: Adds 5 to 12 Physical Damage to Attacks"]
  boots:
    base: Elegant Greaves
    mods: [Movement Speed, +Maximum Life, Elemental Resistances]
    runes: ["Storm Rune: +14% to Lightning Resistance"]
  amulet:
    base: Bloodstone Amulet
    mods: [+Level of all Projectile Skills, +Maximum Life, Elemental Resistances, Chaos Resistance, +All Attributes]
  ring1:
    base: Amethyst Ring
    mods: [Adds Lightning Damage to Attacks, +Maximum Life, Life on Kill, Life Leech, Elemental Resistances]
  ring2:
    base: Prismatic Ring
    mods: [Adds Fire Damage to Attacks, Elemental Resistances, Mana on Kill, Mana Leech, +Maximum Life, +Attributes]
  belt:
    base: Utility Belt
    mods: [Elemental Resistances, +Maximum Life, Armour, Life Flask Recovery, +Strength]
gearStages:
  campaign:
    weapon:
      base: Sturdy Crossbow
      mods: [Adds Physical Damage, Increased Attack Speed, Increased Physical Damage]
      runes: ["Lesser Iron Rune: 14% increased Physical Damage", "Lesser Desert Rune: Adds 4 to 6 Fire Damage"]
    helmet:
      base: Brimmed Helm
      mods: [+Maximum Life, Lightning Resistance]
      runes: ["Lesser Glacial Rune: +10% to Cold Resistance"]
    body:
      base: Rogue Armour
      mods: [+Maximum Life, +Dexterity]
      runes: ["Lesser Glacial Rune: +10% to Cold Resistance", "Lesser Storm Rune: +10% to Lightning Resistance"]
    gloves:
      base: Ringmail Gauntlets
      mods: [Adds Physical Damage to Attacks, Adds Fire Damage to Attacks, Increased Attack Speed, Adds Cold Damage to Attacks]
      runes: ["Lesser Body Rune: +30 to maximum Life"]
    boots:
      base: Mail Sabatons
      mods: [Movement Speed, Fire Resistance]
      runes: ["Lesser Desert Rune: +10% to Fire Resistance"]
    amulet:
      base: Crimson Amulet
      mods: [+Maximum Life, +Level of all Projectile Skills]
    ring1:
      base: Iron Ring
      mods: [Adds Physical Damage to Attacks, Fire Resistance, +Maximum Life]
    ring2:
      base: Ruby Ring
      mods: [Adds Physical Damage to Attacks, +Strength, Adds Fire Damage to Attacks]
    belt:
      base: Rawhide Belt
      mods: [+Maximum Life, +Strength]
  endgame:
    weapon:
      base: Cannonade Crossbow
      mods: [Adds Fire Damage, Adds Lightning Damage, +Level of all Projectile Skills, Increased Elemental Damage with Attacks, Increased Attack Speed]
      runes: ["Storm Rune: Adds 1 to 20 Lightning Damage", "Desert Rune: Adds 7 to 11 Fire Damage"]
    helmet:
      unique: "The Three Dragons"
      runes: ["Bear Idol: 10% increased Area of Effect"]
    body:
      base: Heavy Plate
      mods: [+Maximum Life, Armour applies to Elemental Damage, Elemental Resistances, Armour]
    gloves:
      base: Knightly Mitts
      mods: [Adds Fire Damage to Attacks, Adds Lightning Damage to Attacks, Elemental Resistances, Increased Attack Speed, +Maximum Life]
      runes: ["The Greatwolf's Rune of Claws: Adds 5 to 12 Physical Damage to Attacks"]
    boots:
      base: Elegant Greaves
      mods: [Movement Speed, +Maximum Life, Elemental Resistances]
      runes: ["Storm Rune: +14% to Lightning Resistance"]
    amulet:
      base: Bloodstone Amulet
      mods: [+Level of all Projectile Skills, +Maximum Life, Elemental Resistances, +All Attributes]
    ring1:
      base: Amethyst Ring
      mods: [Adds Lightning Damage to Attacks, +Maximum Life, Life on Kill, Life Leech, Elemental Resistances]
    ring2:
      base: Prismatic Ring
      mods: [Adds Fire Damage to Attacks, Elemental Resistances, Mana on Kill, Mana Leech, +Maximum Life, +Attributes]
    belt:
      base: Utility Belt
      mods: [Elemental Resistances, +Maximum Life, Armour, +Strength]
passives:
  attribute: str
  path:
    - "Remorseless"
    - "Volatile Catalyst"
    - "Grenadier"
    - "Volatile Grenades"
    - "Repeating Explosives"
    - "Demolitionist"
    - "Crushing Judgement"
    - "Authority"
    - "Overwhelm"
    - "Colossal Weapon"
    - "Cruel Methods"
    - "The Molten One's Gift"
    - "Glancing Blows"
    - "Iron Reflexes"
    - "Fearful Paralysis"
    - "Catapult"
    - "Multitasking"
    - "Feel no Pain"
    - "Battle-hardened"
    - "Polymathy"
    - "Leather Bound Gauntlets"
    - "Alchemical Oil"
    - "Hard to Kill"
    - "Devastation"
  ascendancy: [Suppressing Fire, Right Where We Want Them, Polish That Gear, "Stay Light, Use Cover"]
farming:
  clear: 3
  single: 3
  tank: 3
  speed: 2
  style: ranged
  traits: [armour]
---

## How It Works

[[Cluster Grenade]] became the main skill of this build in 1.0. Each one throws out a ring of mini grenades, and every detonation can leave a scrap on the ground thanks to [[Scrap Collector]]. Collected scraps give extra uses of your grenade cooldowns. Cluster Grenade makes so many of them that it feeds itself and the rest of your grenades.

That matters because of a 1.0 change: each grenade fired now spends its own cooldown use, and extra grenades leave as a quick barrage. The source dropped most Multishot supports for that reason.

[[Gas Grenade]] and [[Oil Grenade]] prepare longer fights. Gas helps break armour, and oil lowers resistances and slows. [[Flash Grenade]] goes off almost instantly, stuns, blinds and leeches life.

The Tactician makes it safe. Suppressing Fire and Right Where We Want Them Pin enemies with every projectile, grenades included. Breaking Pin on Cluster Grenade then breaks the armour of Pinned enemies, The Molten One's Gift makes broken armour raise fire damage taken too, and [[Scavenged Plating]] turns it into armour for you. Witchhunter and Gemling Legionnaire also work for this playstyle.

## Leveling

You start with [[Fragmentation Rounds]] and [[Permafrost Bolts]]: freeze with one, shatter with the other. Take [[Explosive Grenade]] with your second level 1 gem, Flash Grenade with your first level 3 gem and Gas Grenade at level 5. From there, grenades do most of the work. Fire Explosive Grenade first and Gas Grenade right after for a quick blast, or gas first for a wider one.

The source has only finished its detailed skill steps for Act 1. Its passive tree is meant for both the campaign and the endgame, with the grenade clusters first.

Patch 1.0.1 made Fragmentation Rounds about 10% cheaper in mana. The patch notes list no change to the grenades of this build.

## Playstyle

**Packs.** Hold [[Cluster Grenade]] while you walk through packs, and pick up the scraps on the way. Add [[Oil Grenade]] and [[Explosive Grenade]] when a rare rushes you.

**Bosses.** Prepare the ground with [[Gas Grenade]] and Oil Grenade. Fire two Cluster Grenades to get scraps, then spend every charge of Explosive Grenade. Go back to Cluster Grenade when you run out, and keep gas and oil up.

**Emergencies.** [[Flash Grenade]] at your feet stuns what surrounds you.

## Defences

Iron Reflexes turns evasion into armour, and Polish That Gear gives Deflection from armour. Stay Light, Use Cover doubles the armour you defend with but caps physical reduction at 50%. That cap does not touch elemental damage, so "armour applies to elemental damage" on gear is worth a lot here. Second Wind III on Cluster Grenade heals you as you fire.

## Gear Priorities

On the crossbow (Siege or Cannonade), look for combined physical and fire damage and levels to projectile skills. Attack speed is only comfort. Put flat physical and fire damage on rings and gloves. Defensively, take armour or armour and evasion pieces, life, resistances and Strength. Get 30% movement speed on boots as soon as you can.

[[The Three Dragons]] is the one unique the build uses. It lets fire damage shock, which is a large damage multiplier, and it is common.

## FAQ

**I struggle with attributes.** Take only the Dexterity you need for gear and put the rest in Strength for more life. Polymathy solves most of it.

**I keep dying.** Do not run into packs first. Stun or slow them with Flash or Oil Grenade, throw the rest, then walk in. Upgrade life flasks and stack life, resistances and Strength.

**How do I fix mana?** Upgrade your mana flask first, then look for mana on kill on gear. On campaign bosses, [[Pounce]] with [[Mark of Siphoning II]] gives leech from all your damage. Later, mana leech on the weapon or jewellery works well with a mostly physical crossbow.

**Do I need accuracy?** Rarely. Dexterity, the blind from Flash Grenade and the number of explosions cover the campaign. One accuracy roll or one or two passives fill the gap at the end.
