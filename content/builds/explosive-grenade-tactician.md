---
title: Explosive Grenade Tactician
class: Mercenary
ascendancy: Tactician
author: Exile Codex
updated: 2026-12-12
patch: "1.0"
source:
  title: "Grenade Mercenary Leveling Guide"
  author: "ZiggyD (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/grenade-mercenary-leveling-guide
  updated: 2026-12-12
summary: "Beginner-friendly crossbow Tactician: Flash Grenade stuns and blinds, Explosive and Cluster Grenades blow up packs and bosses over Gas Grenade clouds, and Pin plus heavy armour keeps you safe."
tags: [crossbow, grenade, fire, pin, league start, leveling]
damage: Fire / Physical
playstyle: Ranged
difficulty: easy
budget: low
pros:
  - "Very beginner-friendly and easy to gear with self-found loot"
  - "Huge area damage from overlapping explosions"
  - "Pin and Tactician armour scaling make it very safe"
cons:
  - "Grenades have a fuse: place them where enemies will be"
  - "In 1.0 each grenade fired uses a cooldown charge"
  - "Very bright effects can cost frames"
skills:
  - gem: "Explosive Grenade"
    supports: [Multishot II, Elemental Armament II, Short Fuse I, Fire Penetration II, Magnified Area II]
    note: "Main damage: big overlapping fire explosions after a short fuse"
  - gem: "Cluster Grenade"
    supports: [Payload, Elemental Armament II, Second Wind III, Longshot II, Fire Penetration II]
    note: "Extra boss damage and pack clear"
  - gem: "Flash Grenade"
    supports: [Heft, Payload, Life Leech III, Magnified Area II]
    note: "Near-instant stun and blind; your emergency button"
  - gem: "Mortar Cannon"
    supports: [Gas Grenade, Elemental Armament II, Fire Penetration II, Pinpoint Critical, Rapid Attacks II]
    note: "Fires Gas Grenade automatically on long fights"
  - gem: "Herald of Ash"
    supports: [Magnified Area II, Clarity II]
    note: "Fire clear; pairs with Herald of Thunder through The Three Dragons"
  - gem: "Explosive Shot"
    supports: [Frantic Rapid Attacks, Nimble Reload, Lifetap, Magnified Area II]
    note: "Optional detonator that skips the fuse"
  - gem: "Pounce"
    supports: [Mark of Siphoning II, Cooldown Recovery II, Frantic Rapid Attacks]
    note: "Movement on a Talisman in set II; its mark gives leech on bosses"
rotations:
  - name: "Basic Clearing"
    steps:
      - gem: "Explosive Grenade"
        label: "Explosive Grenades"
      - gem: "Explosive Shot"
        label: "(Optional)"
      - gem: "Flash Grenade"
  - name: "Bigger Packs"
    steps:
      - gem: "Cluster Grenade"
        label: "Cluster"
      - gem: "Flash Grenade"
        label: "Flash"
      - gem: "Mortar Cannon"
        label: "(Only for Longer Fights)"
      - gem: "Gas Grenade"
  - name: "Bosses"
    steps:
      - gem: "Mortar Cannon"
        label: "Place Mortar"
      - gem: "Gas Grenade"
      - gem: "Explosive Grenade"
        label: "Explosive Spam"
      - gem: "Flash Grenade"
        label: "Supplement"
      - gem: "Cluster Grenade"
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
  helmet:
    unique: "The Three Dragons"
  body:
    base: Heavy Plate
    mods: [+Maximum Life, Armour applies to Elemental Damage, Elemental Resistances, Armour]
  gloves:
    base: Feathered Mitts
    mods: [Adds Fire Damage to Attacks, Adds Lightning Damage to Attacks, Elemental Resistances, Increased Attack Speed, +Maximum Life]
  boots:
    base: Elegant Greaves
    mods: [Movement Speed, +Maximum Life, Elemental Resistances]
  amulet:
    base: Bloodstone Amulet
    mods: [+Level of all Projectile Skills, +Maximum Life, Elemental Resistances, Chaos Resistance, +All Attributes]
  ring1:
    base: Amethyst Ring
    mods: [Adds Lightning Damage to Attacks, +Maximum Life, Life on Kill, Life Leech, Elemental Resistances]
  ring2:
    base: Topaz Ring
    mods: [Adds Fire Damage to Attacks, Elemental Resistances, Mana on Kill, Mana Leech, +Maximum Life, +Attributes]
  belt:
    base: Utility Belt
    mods: [Elemental Resistances, +Maximum Life, Armour, +Strength]
passives:
  attribute: str
  path:
    - "Remorseless"
    - "Volatile Catalyst"
    - "Colossal Weapon"
    - "Overwhelm"
    - "Grenadier"
    - "Adrenaline Rush"
    - "Natural Immunity"
    - "Cruel Methods"
    - "Blistering Sandstorm"
    - "Feel no Pain"
    - "Battle-hardened"
    - "Hard to Kill"
    - "Volatile Grenades"
    - "Repeating Explosives"
    - "Iron Reflexes"
    - "Glancing Blows"
    - "Fearful Paralysis"
    - "Multitasking"
    - "Polymathy"
    - "Crushing Judgement"
    - "Authority"
    - "Demolitionist"
    - "Catapult"
    - "Backup Plan"
    - "Forces of Nature"
    - "Giantslayer"
  ascendancy: [Suppressing Fire, Right Where We Want Them, Polish That Gear, "Stay Light, Use Cover"]
farming:
  clear: 3
  single: 2
  tank: 3
  speed: 2
  style: ranged
  traits: [armour]
---
## How It Works

[[Explosive Grenade]] is the main damage: fire explosions that go off after a short fuse, so throw them where enemies are going to be, or pre-stack them on a boss while it finishes talking. [[Gas Grenade]] leaves clouds that explode when a detonator such as Explosive Grenade hits them, and at the endgame it goes in [[Mortar Cannon]] to fire on its own. [[Flash Grenade]] goes off almost instantly, blinds and stuns: it is both the emergency button and enough to clear weak packs. [[Cluster Grenade]] adds boss damage and clear.

The Tactician makes it safe: Suppressing Fire, then Right Where We Want Them in Act 3, Pin enemies with every projectile, grenades included. Armour comes next, with Iron Reflexes, Polish That Gear and Stay Light, Use Cover, which also boosts the "armour applies to elemental damage" stat. The Three Dragons lets fire damage shock, which is a big damage multiplier.

1.0 changed grenades: each grenade fired uses one cooldown charge, and extra grenades fire as a quick barrage. The source dropped some Multishot supports accordingly. Witchhunter and Gemling Legionnaire also work for this playstyle.

## Playstyle

**Packs.** Run behind a wall of [[Explosive Grenade]]. Against fast or dangerous enemies, [[Flash Grenade]] first, then [[Cluster Grenade]].

**Bosses.** Drop the [[Mortar Cannon]] with Gas Grenade, follow with Explosive Grenades, and fill cooldowns with Cluster and Flash. Do not spend everything while the boss is moving: punish it when it is stunned or stops to attack. [[Pounce]] on it now and then to apply its mark for leech (it needs any Talisman in weapon set II; the swap is automatic).

## Gear Priorities

On the crossbow (Siege or Cannonade): combined physical and fire damage, plus levels to projectile skills; attack speed is comfort. Flat physical and fire damage on rings and gloves. Defensively, armour or armour/evasion pieces, as much "armour applies to elemental damage" as possible, life, resistances and strength. 30% movement speed on boots as soon as you can. The Three Dragons is the one unique the build uses and it is common.

## FAQ

**I struggle with attributes.** Take only the Dexterity you need for gear and put the rest in Strength (more life). Polymathy solves most of it.

**I keep dying.** Do not run into packs first: stun them with Flash Grenade, then throw the rest. Throw first, then walk in. Upgrade life flasks, stack life, resistances and Strength.

**How do I fix mana?** Mana flask upgrades, mana on kill on gear, and above all the mark from [[Pounce]] with Mark of Siphoning II on bosses. Later, mana leech on the weapon or jewellery.

**Do I need accuracy?** Rarely in the campaign: Dexterity, Flash Grenade's blind and the sheer number of explosions cover it. One accuracy roll late in the campaign is enough.
