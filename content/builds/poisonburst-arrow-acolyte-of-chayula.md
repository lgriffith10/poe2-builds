---
title: Poisonburst Arrow Acolyte of Chayula
class: Monk
ascendancy: Acolyte of Chayula
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Poisonburst Arrow Acolyte of Chayula Build Guide"
  author: "goratha (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/poisonburst-arrow-acolyte-of-chayula-build-guide
  updated: 2026-12-24
summary: "Acolyte of Chayula whose Poisonburst Arrows set off chains of poison and chaos explosions, then awakens into the Archon of Chayula and its chaos tornadoes."
tags: [bow, poison, chaos, damage over time, evasion, energy shield]
damage: Chaos / Physical
playstyle: Ranged attack
difficulty: medium
budget: low
tiers:
  starter: S
tierChanges:
  starter: up
pros:
  - "Chain reactions of explosions for clear"
  - "Choice of Power roughly triples damage"
  - "Easy chaos resistance with Chayula's Gift"
cons:
  - "Weak single target before Toxic Growth"
  - "Archon of Chayula has a 20-second lockout"
skills:
  - gem: "Archon of Chayula"
    supports: [Prolonged Duration II, Magnified Area II, Withering Touch, Corrosion]
  - gem: "Into the Breach"
    supports: [Harmonic Remnants II, Remnant Potency, Abundant Remnants II, Khatal's Rejuvenation]
  - gem: "Poisonburst Arrow"
    supports: [Bursting Plague, Escalating Poison, Deadly Poison II, Fork, Swift Affliction II]
  - gem: "Wind Dancer"
    supports: [Maim, Blinding Potency, Life Leech III]
  - gem: "Herald of Plague"
    supports: [Chaos Mastery]
  - gem: "Plague Bearer"
    supports: [Chaos Mastery, Astral Projection, Deadly Poison II, Exploit Weakness, Magnified Area II]
  - gem: "Ghost Dance"
    supports: [Cooldown Recovery II]
  - gem: "Toxic Growth"
    supports: [Concentrated Area, Escalating Poison, Deadly Poison II, Long Fuse II, Arakaali's Lust]
  - gem: "Vine Arrow"
    supports: [Prolonged Duration II, Deliberation, Swift Affliction II, Magnified Area II, Stoicism II]
  - gem: "Gas Arrow"
    supports: [Deadly Poison II, Encroaching Ground, Persistent Ground II, Prolonged Duration II]
  - gem: "Shroud"
    supports: [Rapid Attacks II, Conceal, Beguiling Shades, Rage III]
leveling:
  - name: "Campaign"
    steps:
      - name: "Campaign"
        skills:
          - gem: "Into the Breach"
            supports: [Harmonic Remnants II, Abundant Remnants II, Remnant Potency]
          - gem: "Toxic Growth"
            supports: [Concentrated Area, Escalating Poison, Deadly Poison II, Long Fuse I]
          - gem: "Vine Arrow"
            supports: [Prolonged Duration I, Swift Affliction I, Deliberation]
          - gem: "Poisonburst Arrow"
            supports: [Bursting Plague, Escalating Poison]
          - gem: "Wind Dancer"
          - gem: "Plague Bearer"
            supports: [Magnified Area I, Chaos Mastery]
          - gem: "Herald of Plague"
          - gem: "Blasphemy"
            supports: [Despair]
          - gem: "Gas Arrow"
            supports: [Deadly Poison I, Persistent Ground I, Encroaching Ground]
          - gem: "Shroud"
            supports: [Rapid Attacks I, Conceal]
      - name: "Early Maps"
        skills:
          - gem: "Archon of Chayula"
            supports: [Prolonged Duration II, Magnified Area II, Withering Touch, Corrosion]
          - gem: "Into the Breach"
            supports: [Harmonic Remnants II, Remnant Potency, Abundant Remnants II, Khatal's Rejuvenation]
          - gem: "Poisonburst Arrow"
            supports: [Bursting Plague, Escalating Poison, Deadly Poison II, Fork, Swift Affliction II]
          - gem: "Wind Dancer"
            supports: [Maim, Blinding Potency, Life Leech III]
          - gem: "Herald of Plague"
            supports: [Chaos Mastery]
          - gem: "Plague Bearer"
            supports: [Chaos Mastery, Astral Projection, Deadly Poison II, Exploit Weakness, Magnified Area II]
          - gem: "Ghost Dance"
            supports: [Cooldown Recovery II]
          - gem: "Toxic Growth"
            supports: [Concentrated Area, Escalating Poison, Deadly Poison II, Long Fuse II, Arakaali's Lust]
          - gem: "Vine Arrow"
            supports: [Prolonged Duration II, Deliberation, Swift Affliction II, Magnified Area II, Stoicism II]
          - gem: "Gas Arrow"
            supports: [Deadly Poison II, Encroaching Ground, Persistent Ground II, Prolonged Duration II]
          - gem: "Shroud"
            supports: [Rapid Attacks II, Conceal, Beguiling Shades, Rage III]
    rotations:
      - name: "Clear"
        steps:
          - gem: "Poisonburst Arrow"
            count: 5
            label: "Poisonburst Until 100% Plaguebearer"
          - gem: "Plague Bearer"
            label: "Use Active At 100%"
      - name: "Single Target"
        steps:
          - gem: "Toxic Growth"
          - gem: "Poisonburst Arrow"
          - gem: "Plague Bearer"
rotations:
  - name: "Clear"
    steps:
      - gem: "Poisonburst Arrow"
      - gem: "Plague Bearer"
        label: "Use Active At 100%"
      - gem: "Archon of Chayula"
  - name: "Single Target"
    steps:
      - gem: "Archon of Chayula"
      - gem: "Vine Arrow"
        count: 2
      - gem: "Toxic Growth"
      - gem: "Plague Bearer"
      - gem: "Toxic Growth"
gear:
  weapon:
    base: Obliterator Bow
    mods: [Increased Physical Damage, Adds Physical Damage, Chance to Fire Additional Projectiles, Onslaught on Kill]
    runes: ["Idol of Thruldana: Poisons you inflict deal Damage 10% slower, Targets can be affected by +1 of your Poisons at the same time", "Countess Seske's Rune of Archery: Bow Attacks fire an additional Arrow"]
  offhand:
    base: Primed Quiver
    mods: [Adds Physical Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, +Dexterity, Life on Kill, Chance to Fire Additional Projectiles]
  helmet:
    base: Sorcerous Tiara
    mods: [Energy Shield, +Maximum Life, Fire Resistance, Lightning Resistance, Archon Duration]
    runes: ["Rune of Reach: Remnants you create have 15% increased effect"]
  body:
    base: Corsair Coat
    mods: [Evasion Rating, +Spirit, +Dexterity, Fire Resistance, Deflection]
    runes: ["Greater Desert Rune: +18% to Fire Resistance", "Greater Storm Rune: +18% to Lightning Resistance", "Craiceann's Rune of Warding: 50% reduced effect of Curses on you"]
  gloves:
    unique: "Plaguefinger"
  boots:
    base: Charmed Shoes
    mods: [Movement Speed, Evasion Rating, Energy Shield, Evasion and Energy Shield, +Spirit, Deflection]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
  amulet:
    base: Bloodstone Amulet
    mods: [Evasion Rating, +Spirit, +All Attributes, +Strength, Grants a Passive Skill, Remnant Effect]
  ring1:
    base: Ruby Ring
    mods: [Adds Physical Damage to Attacks, Fire Resistance, Cold Resistance, Remnant Effect]
  ring2:
    base: Sapphire Ring
    mods: [Adds Physical Damage to Attacks, +Maximum Life, Increased Attack Speed, +Intelligence, Lightning Resistance, Remnant Effect]
  belt:
    base: Long Belt
    mods: [+Maximum Life, Cold Resistance, Lightning Resistance]
  weapon2:
    base: Simple Dagger
    mods: [Increased Physical Damage, Movement Speed, +Strength, +Intelligence]
  offhand2:
    base: Simple Dagger
    mods: [Increased Attack Speed, +Intelligence]
gearStages:
  campaign:
    weapon:
      unique: "Splinterheart"
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    offhand:
      base: Toxic Quiver
      mods: [Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Mana on Kill]
    helmet:
      base: Leatherbound Hood
      mods: [Evasion Rating, +Maximum Life, Lightning Resistance]
      runes: ["Greater Glacial Rune: +18% to Cold Resistance"]
    body:
      base: Ascetic Garb
      mods: [Evasion Rating, Energy Shield, Evasion and Energy Shield, +Maximum Life, +Spirit, Fire Resistance]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield", "Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Buckled Wraps
      mods: [Evasion and Energy Shield, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, +Dexterity, Cold Resistance, Mana on Kill]
      runes: ["Lesser Desert Rune: +10% to Fire Resistance"]
    boots:
      base: Runeforged Feathered Sandals
      mods: [Movement Speed, Energy Shield, +Maximum Life, Lightning Resistance]
      runes: ["Greater Glacial Rune: +18% to Cold Resistance"]
    amulet:
      base: Jade Amulet
      mods: [+Maximum Life, +Spirit]
    ring1:
      base: Sapphire Ring
      mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, Evasion Rating, +Dexterity, +Intelligence, Fire Resistance]
    ring2:
      unique: "Blackheart"
    belt:
      base: Wide Belt
      mods: [+Maximum Life, +Strength, Cold Resistance, Lightning Resistance]
    weapon2:
      base: Simple Dagger
      mods: [Increased Physical Damage, Adds Lightning Damage, Accuracy Rating, Increased Attack Speed]
    offhand2:
      base: Simple Dagger
      mods: [Increased Attack Speed]
  mapping:
    weapon:
      base: Obliterator Bow
      mods: [Increased Physical Damage, Adds Physical Damage, Chance to Fire Additional Projectiles, Onslaught on Kill]
      runes: ["Countess Seske's Rune of Archery: Bow Attacks fire an additional Arrow", "Idol of Thruldana: Poisons you inflict deal Damage 10% slower, Targets can be affected by +1 of your Poisons at the same time"]
    offhand:
      base: Primed Quiver
      mods: [Adds Physical Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, +Dexterity, Life on Kill, Chance to Fire Additional Projectiles]
    helmet:
      base: Sorcerous Tiara
      mods: [Energy Shield, +Maximum Life, Fire Resistance, Lightning Resistance, Archon Duration]
      runes: ["Rune of Reach: Remnants you create have 15% increased effect"]
    body:
      base: Corsair Coat
      mods: [Evasion Rating, +Spirit, +Dexterity, Fire Resistance, Deflection]
      runes: ["Greater Desert Rune: +18% to Fire Resistance", "Craiceann's Rune of Warding: 50% reduced effect of Curses on you"]
    gloves:
      unique: "Plaguefinger"
    boots:
      base: Charmed Shoes
      mods: [Movement Speed, Evasion Rating, Energy Shield, Evasion and Energy Shield, +Spirit, Deflection]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Bloodstone Amulet
      mods: [Evasion Rating, +Spirit, +All Attributes, +Strength, Grants a Passive Skill, Remnant Effect]
    ring1:
      base: Ruby Ring
      mods: [Adds Physical Damage to Attacks, Fire Resistance, Cold Resistance, Remnant Effect]
    ring2:
      base: Sapphire Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life, Increased Attack Speed, +Intelligence, Lightning Resistance, Remnant Effect]
    belt:
      base: Long Belt
      mods: [+Maximum Life, Cold Resistance, Lightning Resistance]
    weapon2:
      base: Simple Dagger
      mods: [Increased Physical Damage, Movement Speed, +Strength, +Intelligence]
    offhand2:
      base: Simple Dagger
      mods: [Increased Attack Speed, +Intelligence]
  minmax:
    weapon:
      base: Obliterator Bow
      mods: [Increased Physical Damage, Adds Physical Damage, Accuracy Rating, Critical Hit Chance, Critical Damage Bonus, Onslaught on Kill]
      runes: ["Idol of Thruldana: Poisons you inflict deal Damage 10% slower, Targets can be affected by +1 of your Poisons at the same time", "Countess Seske's Rune of Archery: Bow Attacks fire an additional Arrow"]
    offhand:
      base: Primed Quiver
      mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, Increased Damage with Bow Skills, Attack Critical Hit Chance, Critical Damage Bonus, Increased Attack Speed]
    helmet:
      base: Ancestral Tiara
      mods: [Energy Shield, +Maximum Life, Critical Hit Chance, Lightning Resistance, Archon Duration]
      runes: ["Rune of Reach: Remnants you create have 15% increased effect", "Raven-Touched Shard"]
    body:
      base: Corsair Coat
      mods: [Evasion Rating, +Spirit, Chaos Resistance, Deflection]
      runes: ["Greater Desert Rune: +18% to Fire Resistance", "Greater Storm Rune: +18% to Lightning Resistance", "Craiceann's Rune of Warding: 50% reduced effect of Curses on you"]
    gloves:
      unique: "Plaguefinger"
    boots:
      base: Charmed Shoes
      mods: [Movement Speed, Evasion Rating, Energy Shield, Evasion and Energy Shield, +Spirit, Deflection]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Absent Amulet
      mods: [+Spirit, +Level of all Projectile Skills, Critical Hit Chance, Grants a Passive Skill, Remnant Effect]
    ring1:
      base: Ruby Ring
      mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, Fire Resistance, Cold Resistance, Chaos Resistance, Remnant Effect]
    ring2:
      base: Sapphire Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life, Increased Attack Speed, +Intelligence, Lightning Resistance, Remnant Effect]
    belt:
      unique: "Mageblood"
    weapon2:
      base: Simple Dagger
      mods: [Increased Physical Damage, Movement Speed, +Strength, +Intelligence]
    offhand2:
      base: Simple Dagger
      mods: [Increased Attack Speed, +Intelligence]
passives:
  attribute: str
  path:
    - "Flow Like Water"
    - "Mindful Awareness"
    - "Step Like Mist"
    - "Flow State"
    - "Blinding Strike"
    - "Subterfuge Mask"
    - "Escape Velocity"
    - "Crippling Toxins"
    - "Killer Instinct"
    - "Tenfold Attacks"
    - "Concussive Attack"
    - "Shimmering"
    - "Kite Runner"
    - "Deep Trance"
    - "Remnant Attraction"
    - "The Soul Meridian"
    - "Instilled Venom"
    - "First Teachings of the Keeper"
    - "First Principle of the Hollow"
    - "The Hollowkeeper"
    - "Toxic Tolerance"
    - "Building Toxins"
    - "Escalating Toxins"
    - "Spectral Ward"
    - "Stacking Toxins"
    - "Lasting Toxins"
  ascendancy: [Waking Dream, Lucid Dreaming, Chayula's Gift, Archon of Chayula]
farming:
  clear: 3
  single: 1
  tank: 2
  speed: 2
  style: ranged
  traits: [evasion, es, dot]
  adjust:
    breach: 1
  notes:
    breach: "Archon of Chayula, the last ascendancy notable, unlocks after killing Tul and Esh in the Breach questline."
---
## How It Works

[[Poisonburst Arrow]] starts the chain reaction. Bursting Plague makes poisoned enemies explode, and [[Herald of Plague]] carries your poisons to the next enemies. Since patch 1.0.1 the herald spreads them to 3 to 5 enemies at gem levels 8 to 20, instead of a single one. [[Toxic Growth]] is the single-target skill, and [[Plague Bearer]] adds a burst each time it is fully charged.

The Acolyte's Waking Dream spawns flame remnants around you: purple flames give 7% of damage as extra chaos, red and blue ones leech life and mana. Lucid Dreaming's Choice of Power adds damage as chaos and roughly triples the build's damage. Chayula's Gift doubles your chaos resistance, adds +10% maximum chaos resistance and, since 1.0, makes 20% of physical damage taken count as chaos damage. The last point, [[Archon of Chayula]], gives 20% more physical and chaos damage and summons Chaos Tornadoes that Wither enemies and detonate Toxic Growth almost instantly. It needs Glory (gained within a second of attacking) and has a 20-second lockout after it ends. It unlocks after killing Tul and Esh in the endgame Breach questline.

Defences are evasion, energy shield and deflection. [[Shroud]], used with fast daggers on the second weapon set, is your mobility skill.

## Leveling

Poisonburst Arrow works from level 1 but lacks single target without flat damage on gear: grenades, Twister or Lightning Arrow are alternatives until level 14. Link Bursting Plague to Poisonburst Arrow and use [[Contagion]] early in Act 1. [[Vine Arrow]] takes damage supports such as Swift Affliction I and Deliberation. At level 14, [[Toxic Growth]] with Concentrated Area becomes your single target, combined with [[Gas Arrow]].

Plague Bearer is the first Spirit gem and Herald of Plague the second. [[Blasphemy]] with [[Despair]] comes later, once you have Spirit on gear and enough Intelligence.

Gear: flat damage on rings, gloves and quiver. Splinterheart is a great early bow that can be runeforged (with Medved's Crest of the Circle) at level 40 and lasts into maps. Watch for + attributes, and keep the fastest daggers you find for Shroud.

## Playstyle

**Mapping.** Spam Poisonburst Arrow and use Plague Bearer's active once it reaches 100%. Early on, weave in Vine Arrow and Toxic Growth for magic packs.

**Bossing before Archon of Chayula.** Vine Arrow, then Gas Arrow, then Toxic Growth. Use Plague Bearer at 100% and refresh Gas Arrow as needed.

**Bossing with Archon of Chayula.** Use it whenever it is up and drop Gas Arrow. Cast Vine Arrow a few times, then Toxic Growth every other attack: it overrides its own pustules if they do not explode fast enough. Use Plague Bearer between. With very high damage you can spam Toxic Growth while Archon is active.

## Endgame Progression

**Early maps.**
- A high evasion body armour and a pure energy shield helmet, for Subterfuge Mask and later Spectral Ward. Keep stacking flat damage on gloves, rings and quiver; a Primed Quiver is ideal for attack speed.
- [[Plaguefinger]] gloves are a very good option: elemental damage also poisons, and Archon of Chayula gets a chance to poison.
- + Projectile levels anywhere (amulet, bow, quiver, "Marksman" gloves) add a lot of damage. More Spirit lets you run [[Ghost Dance]] for recovery (its cost drops with quality).
- A cheap amulet anoint: Serrated Edges for damage, or Beastial Skin defensively until you take it on the tree.
- Support Waking Dream with Remnant Potency and Harmonic Remnants II, plus [[Khatal's Rejuvenation]] for Ghost Dance cooldown. Fork on Poisonburst Arrow for clear. Prolonged Duration II on Archon of Chayula for longer tornadoes. [[Arakaali's Lust]] is a cheap, strong boost for Toxic Growth, especially at +5 poisons.

**Weapon sets.** Weapon set 1 is used for everything except Shroud and Despair. Set 2 holds the daggers: attack speed for Shroud, and Intelligence to meet Despair's requirement. Attacking from stealth with this set also hits much harder through the Ambushing mechanic.

**Endgame.**
- Craft the helmet with Cyclonic Alloy for better Archon uptime. Remnant effect on rings and amulet (Omen of the Liege with a Preserved Collarbone, an Amanamu prefix) and a Rune of Reach in the helmet make the purple flames much stronger.
- In the bow, an Idol of Thruldana (+1 poison cap) and Countess Seske's Rune of Archery (an extra arrow); aim for 100% surpassing chance of an additional arrow for a third.
- Craiceann's Rune of Warding with The Hollowkeeper makes you immune to curses.

**Min-max.** A bow with high physical damage, critical chance and Onslaught on Kill. An Absent Amulet with Eternal Rage (enables [[Tacati's Ire]] on Plague Bearer) with Spirit and + Projectile levels; Dominion as an instill keeps Archon always active at reduced effect. [[Garukhan's Resolve]] on Toxic Growth is only worth its price near 50% critical chance. [[Vorana's Siege]] on Plague Bearer, [[Her Declaration]] on Ghost Dance, [[Esh's Radiance]] and [[Uul-Netol's Embrace]] on Archon for shock and armour break. [[Viper's Bite]] can replace Despair if you like combos: it turns the poisons applied by the bow into necrotic poisons. Mageblood (Diamond flask if under 50% crit), Headhunter, and Rite of Passage (Cat, or Serpent as a cheaper option).

## Gear Priorities

Flat damage on rings, gloves and quiver and the bow's damage, + Projectile levels, then evasion and energy shield, Spirit for the auras, and remnant effect for Waking Dream.

## FAQ

**Do I have to level with Poisonburst Arrow?** No. It works, even with modest gear, but its single target is weak until Toxic Growth. Grenades or Twister make Act 1 easier.

**Why is my single target weak?** Use Concentrated Area on Toxic Growth, only recast Toxic Growth after the first pustules explode, and get as much flat damage on rings, quiver and gloves and damage on the bow as possible.
