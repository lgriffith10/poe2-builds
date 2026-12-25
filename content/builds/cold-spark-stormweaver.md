---
title: Cold Spark Stormweaver
class: Sorceress
ascendancy: Stormweaver
author: Exile Codex
updated: 2026-11-18
patch: 0.5.5
legacy: true
source:
  title: PoE 2 Stormweaver Build - Cold Spark - Sorceress Build | 0.5.5 Path of Exile 2
  author: Byankuu (YouTube)
  url: https://www.youtube.com/watch?v=Whry_2VPJrk
  updated: 2026-09-07
origin: creator
summary: Chaos Inoculation Stormweaver whose Sparks are converted to cold by Call of the Brotherhood, freezing packs while critical hits cast Comet and Snap.
tags: [spell, cold, critical, energy shield, projectile]
damage: Cold
playstyle: Projectile caster
difficulty: medium
budget: medium
pros:
  - "Spark fills the screen with projectiles: fast, safe clear"
  - Freeze and Heavy Frost make frozen enemies take much more damage
  - Cast on Critical adds Comet and Snap with no extra button
cons:
  - "Call of the Brotherhood is required: without it Spark stays lightning and the cold tree does nothing"
  - "Chaos Inoculation sets life to 1: everything rests on energy shield"
  - Spark projectiles wander, so single target is less reliable than the clear
  - "No written guide at the source: the campaign comes from Maxroll's Arc Stormweaver guide"
skills:
  - gem: Spark
    supports: [Zenith II, Vilenta's Propulsion, Pierce III, Efficiency II, Pinpoint Critical]
    note: Main skill. Pierce III and Vilenta's Propulsion spread and speed up the projectiles, Pinpoint Critical makes them crit more often
  - gem: Spellslinger
    supports: []
    note: Granted by the wand
  - gem: Sigil of Power
    supports: [Prolonged Duration I, Magnified Area II, Cooldown Recovery II, Rapid Casting II]
    note: Granted by the weapon set 2 staff
  - gem: Elemental Weakness
    supports: [Prolonged Duration I, Heightened Curse, Magnified Area II, Efficiency II]
  - gem: Comet
    supports: [Spell Cascade, Boundless Energy II, Energy Retention]
    note: Cast automatically by Cast on Critical
  - gem: Snap
    supports: [Spell Cascade, Boundless Energy II, Energy Retention]
    note: Cast automatically by Cast on Critical
  - gem: Cast on Critical
    supports: []
    note: Casts Comet and Snap when your spells crit
  - gem: Orb of Storms
    supports: [Overabundance I, Considered Casting, Zenith II]
    note: Places an orb that strikes nearby enemies and creates remnants
  - gem: Unleash
    supports: []
  - gem: Mana Remnants
    supports: [Harmonic Remnants II, Remnant Potency]
  - gem: Siphon Elements
    supports: [Harmonic Remnants II]
  - gem: Frost Bomb
    supports: [Short Fuse II, Spell Cascade, Overabundance I, Harmonic Remnants II]
    note: Applies exposure
  - gem: Charge Regulation
    supports: []
levelingSource:
  title: "Arc Stormweaver Build Guide"
  url: https://maxroll.gg/poe2/build-guides/arc-stormweaver-build-guide
leveling:
  - name: "Campaign"
    steps:
      - name: "Level 2: Clearfell"
        skills:
          - gem: "Firebolt"
          - gem: "Spark"
          - gem: "Frost Bomb"
          - gem: "Flame Wall"
      - name: "Level 2: Defeat Areagne"
        skills:
          - gem: "Firebolt"
          - gem: "Spark"
            supports: [Unleash]
          - gem: "Frost Bomb"
          - gem: "Flame Wall"
      - name: "Level 3 to 5"
        skills:
          - gem: "Firebolt"
          - gem: "Spark"
            supports: [Unleash, Zenith I]
          - gem: "Frost Bomb"
          - gem: "Flame Wall"
      - name: "Level 6 to 13"
        skills:
          - gem: "Lightning Bolt"
            supports: [Unleash, Concentrated Area]
          - gem: "Spark"
            supports: [Unleash, Zenith I]
          - gem: "Orb of Storms"
            supports: [Overabundance I, Zenith I]
          - gem: "Frost Bomb"
          - gem: "Flame Wall"
          - gem: "Arctic Armour"
      - name: "Act 1"
        skills:
          - gem: "Lightning Bolt"
            supports: [Unleash, Concentrated Area]
          - gem: "Arc"
            supports: [Unleash, Zenith I]
          - gem: "Orb of Storms"
            supports: [Overabundance I, Zenith I]
          - gem: "Frost Bomb"
            supports: [Rapid Casting I]
          - gem: "Arctic Armour"
            supports: [Deep Freeze]
      - name: "Act 2"
        skills:
          - gem: "Sigil of Power"
            supports: [Magnified Area I, Prolonged Duration I]
          - gem: "Lightning Bolt"
            supports: [Unleash, Concentrated Area]
          - gem: "Arc"
            supports: [Unleash, Considered Casting, Zenith I]
          - gem: "Orb of Storms"
            supports: [Overabundance I, Zenith I]
          - gem: "Frost Bomb"
            supports: [Potent Exposure, Rapid Casting I]
          - gem: "Elemental Weakness"
            supports: [Prolonged Duration I, Heightened Curse]
          - gem: "Mana Tempest"
            supports: [Efficiency I]
          - gem: "Arctic Armour"
            supports: [Deep Freeze, Freeze]
      - name: "Act 3"
        skills:
          - gem: "Sigil of Power"
            supports: [Magnified Area I, Prolonged Duration I]
          - gem: "Lightning Bolt"
            supports: [Unleash, Concentrated Area]
          - gem: "Arc"
            supports: [Unleash, Considered Casting, Zenith II]
          - gem: "Orb of Storms"
            supports: [Overabundance I, Zenith II, Harmonic Remnants II]
          - gem: "Frost Bomb"
            supports: [Potent Exposure, Cooldown Recovery I]
          - gem: "Elemental Weakness"
            supports: [Prolonged Duration I, Cursed Ground]
          - gem: "Mana Tempest"
            supports: [Efficiency II, Rapid Casting II]
          - gem: "Arctic Armour"
            supports: [Deep Freeze, Freeze]
          - gem: "Mana Remnants"
            supports: [Harmonic Remnants II, Remnant Resonance]
      - name: "Act 4"
        skills:
          - gem: "Sigil of Power"
            supports: [Magnified Area I, Prolonged Duration I]
          - gem: "Lightning Bolt"
            supports: [Unleash, Concentrated Area, Considered Casting]
          - gem: "Arc"
            supports: [Unleash, Considered Casting, Zenith II]
          - gem: "Orb of Storms"
            supports: [Overabundance I, Zenith II, Harmonic Remnants II]
          - gem: "Frost Bomb"
            supports: [Potent Exposure, Cooldown Recovery II]
          - gem: "Elemental Weakness"
            supports: [Prolonged Duration II, Cursed Ground, Heightened Curse]
          - gem: "Mana Tempest"
            supports: [Efficiency II, Rapid Casting II]
          - gem: "Arctic Armour"
            supports: [Deep Freeze, Freeze]
          - gem: "Mana Remnants"
            supports: [Harmonic Remnants II, Remnant Potency III]
      - name: "Act 5 / End of Campaign"
        skills:
          - gem: "Sigil of Power"
            supports: [Magnified Area II, Prolonged Duration II, Rapid Casting II]
          - gem: "Lightning Bolt"
            supports: [Unleash, Concentrated Area, Considered Casting]
          - gem: "Arc"
            supports: [Unleash, Considered Casting, Zenith II, Lightning Mastery]
          - gem: "Orb of Storms"
            supports: [Overabundance I, Zenith II, Harmonic Remnants II]
          - gem: "Frost Bomb"
            supports: [Potent Exposure, Cooldown Recovery II, Long Fuse II]
          - gem: "Elemental Weakness"
            supports: [Prolonged Duration II, Cursed Ground, Heightened Curse]
          - gem: "Mana Tempest"
            supports: [Efficiency II, Rapid Casting II, Lightning Mastery]
          - gem: "Arctic Armour"
            supports: [Deep Freeze, Freeze]
          - gem: "Mana Remnants"
            supports: [Harmonic Remnants II, Remnant Potency III]
          - gem: "Siphon Elements"
            supports: [Harmonic Remnants II, Remnant Potency III, Clarity I]
    rotations:
      - name: "Arc Clear"
        steps:
          - gem: "Orb of Storms"
          - gem: "Arc"
          - gem: "Mana Tempest"
            label: "Extra Clear (Optional)"
      - name: "Arc Single Target"
        steps:
          - gem: "Sigil of Power"
            label: "Before the Boss Spawns"
          - gem: "Orb of Storms"
          - gem: "Elemental Weakness"
          - gem: "Orb of Storms"
            label: "As the Boss Spawns"
          - gem: "Frost Bomb"
          - gem: "Orb of Storms"
            label: "Deal Damage"
          - gem: "Arc"
          - gem: "Frost Bomb"
            label: "Recast as Necessary"
          - gem: "Orb of Storms"
          - gem: "Mana Tempest"
            label: "Bonus Damage after Mana Remnant Ramp"
campaignChoices:
  relics: duration
  venom: mana
  tawhoa: dexterity
  tasalio: intelligence
  ngamahu: strength
  justice: mana
  kaimana: defences
gear:
  weapon:
    base: Dueling Wand
    implicits: ["Grants Skill: Level 17 Spellslinger"]
    mods: [Gain 28% of Damage as Extra Fire Damage, 42% increased Spell Damage, +39 to maximum Mana, +5 to Level of all Lightning Spell Skills, 51% increased Critical Hit Chance for Spells, 31% increased Cast Speed, Gain 11% of Elemental Damage as Extra Cold Damage, Gain 25% of Damage as Extra Lightning Damage]
    runes:
      - "Hedgewitch Assandra's Rune of Wisdom: +1 to Level of all Spell Skills"
  weapon2:
    base: Chiming Staff
    implicits: ["Grants Skill: Level 18 Sigil of Power"]
    mods: [172% increased Chaos Damage, +26 to Intelligence]
  offhand:
    base: Tasalian Focus
    mods: [96% increased Energy Shield, +110 to maximum Mana, +2 to Level of all Spell Skills, 53% increased Critical Hit Chance for Spells, 26% increased Cast Speed, Gain 11% of Elemental Damage as Extra Cold Damage, +77 to maximum Energy Shield]
    runes:
      - 18% increased Armour, Evasion and Energy Shield
  helmet:
    base: Sorcerous Tiara
    mods: [99% increased Energy Shield, +137 to maximum Mana, 30% increased Critical Hit Chance, 20.8 Life Regeneration per second, +32% to Fire Resistance, +71 to maximum Energy Shield]
    runes:
      - "Idol of Eeshta: 15% increased Cost Efficiency"
  body:
    base: Vile Robe
    mods: [105% increased Energy Shield, +50 to Spirit, +35% to Cold Resistance, +33% to Lightning Resistance, 20.1 Life Regeneration per second, +76 to maximum Energy Shield]
    runes:
      - "Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"
      - "Craiceann's Rune of Recovery: 30% increased Energy Shield Recharge Rate"
  gloves:
    unique: Maligaro's Virtuosity
    runes:
      - "Fenumus' Rune of Spinning: 8% increased Cast Speed"
  boots:
    base: Sekhema Sandals
    mods: [30% increased Movement Speed, +44 to maximum Energy Shield, 84% increased Energy Shield, +16% to Cold Resistance, +35% to Fire Resistance, +37% to Lightning Resistance]
    runes:
      - "Greater Desert Rune: +18% to Fire Resistance"
  amulet:
    base: Lapis Amulet
    implicits: [Allocates Infusion of Power, +13 to Intelligence]
    mods: [13% increased Spell Damage, +52 to maximum Energy Shield, +37 to Spirit, +5% to all Elemental Resistances, +12% to Chaos Resistance, +2 to Level of all Spell Skills]
  ring1:
    unique: Call of the Brotherhood
  ring2:
    base: Gold Ring
    implicits: [11% increased Rarity of Items found]
    mods: [Adds 7 to 9 Physical Damage to Attacks, +156 to Evasion Rating, 16% increased Rarity of Items found, 22% increased Cast Speed, +15% to all Elemental Resistances, +39% to Cold Resistance]
  belt:
    base: Rawhide Belt
    implicits: [29% increased Life Recovery from Flasks, Has 3 Charm Slots]
    mods: [+36 to maximum Energy Shield, 28% increased Flask Life Recovery rate, +30 to Strength, 27.6 Life Regeneration per second, 13% increased Cast Speed during any Flask Effect, 49% increased Spell Damage during any Flask Effect]
passives:
  attribute: int
  path:
    - Raw Power
    - Practiced Signs
    - Elemental Force
    - Pure Energy
    - Critical Overload
    - Dampening Shield
    - Melding
    - Sudden Escalation
    - Efficient Casting
    - Lightning Storm
    - Insightfulness
    - Empowering Infusions
    - Endless Blizzard
    - Ingenuity
    - Glaciation
    - Inescapable Cold
    - Secrets of the Orb
    - Enhanced Barrier
    - Patient Barrier
    - Archon of the Storm
    - Preservation
    - Turn the Clock Forward
    - Chaos Inoculation
    - Heavy Frost
    - Thin Ice
    - Invocated Efficiency
    - Evocational Practitioner
  ascendancy: [Strike Twice, Constant Gale, Shaper of Storms, Storm's Recollection]
farming:
  clear: 3
  single: 2
  tank: 2
  speed: 3
  style: ranged
  traits: [es, ci]
---

## How It Works

This page comes from the Path of Building that Byankuu published with the video: skills, gear and tree are those of the creator's level 93 character. The write-up is ours, based on that build and on what the video describes.

[[Spark]] fires a spread of erratic projectiles. Its supports make it a clear skill: Pierce III lets them pass through enemies, Vilenta's Propulsion makes cast speed also speed up the projectiles, Pinpoint Critical makes them crit more often and Zenith II adds damage above 90% mana.

**Why "Cold" Spark.** [[Call of the Brotherhood]] converts 100% of lightning damage to cold. Spark becomes a cold skill, so it freezes, and the whole tree is built for that:
- **Glaciation** penetrates cold resistance and adds extra cold damage.
- **Thin Ice** gives 50% more damage with hits against frozen enemies.
- **Heavy Frost** makes hits ignore the positive elemental resistances of frozen enemies.
- Inescapable Cold and Endless Blizzard build freeze faster.

**Critical hits.** [[Maligaro's Virtuosity]] fixes the critical damage bonus at 250%, and the tree takes Critical Overload, Critical Exploit and Careful Assassin. Each crit also feeds [[Cast on Critical]], which casts [[Comet]] and [[Snap]] for you.

**Stormweaver.** Strike Twice and Shaper of Storms work on shock, Constant Gale gives Arcane Surge, and Storm's Recollection makes remnants come back once. [[Mana Remnants]], [[Siphon Elements]] and [[Orb of Storms]] create those remnants.

**Defence.** **Chaos Inoculation** sets life to 1 and makes you immune to chaos damage: all your defence is energy shield. Archon of the Storm grants Elemental Archon after spending your maximum mana.

## Leveling

The creator only shows the finished character, so the campaign on this page comes from Maxroll's Arc Stormweaver guide, a lightning Sorceress route close to this one. Spark itself works from the start of the campaign.

Keep Spark as lightning while leveling: the cold notables only pay off once Call of the Brotherhood converts it. Take Chaos Inoculation only when your energy shield is high enough to carry you.

## Playstyle

**Mapping.** Cast Spark in the direction you are going: the projectiles spread through the corridor and freeze what they hit. Cast on Critical drops Comets and Snaps on the way.

**Bossing.** Curse the boss with [[Elemental Weakness]], throw [[Frost Bomb]] for exposure and place Sigil of Power (weapon set 2 staff) where you stand. Then cast Spark from close enough that most projectiles hit the boss.

## Endgame Progression

**Key pieces.** Call of the Brotherhood comes first: it is what makes the build cold. Maligaro's Virtuosity follows for the fixed 250% critical damage bonus.

**Weapons.** A wand and a focus with + lightning spell levels, + spell levels, critical hit chance for spells, cast speed and extra elemental damage as cold.

**Jewels.** Sapphires with spell damage, critical chance and energy shield. A Time-Lost Sapphire near the critical notables adds critical hit chance for spells.

## Gear Priorities

1. Call of the Brotherhood, then Maligaro's Virtuosity.
2. Wand and focus: + spell levels, critical hit chance for spells, cast speed.
3. Energy shield on every armour piece: life is 1 with Chaos Inoculation.
4. Capped elemental resistances; chaos resistance does not matter (Chaos Inoculation).

## FAQ

**Why is my Spark still lightning?** Only Call of the Brotherhood converts it. Without the ring, the freeze notables do little.

**Why do I die at "1 life"?** Chaos Inoculation sets life to 1. Energy shield is your only buffer: raise it before taking the keystone.

**Where do Comet and Snap come from?** Cast on Critical casts them when your spells crit. They need no button.
