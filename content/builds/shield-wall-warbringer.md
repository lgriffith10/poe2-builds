---
title: Shield Wall Warbringer
class: Warrior
ascendancy: Warbringer
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Shield Wall Warbringer Build Guide"
  author: "carn (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/shield-wall-warbringer-build-guide
  updated: 2026-12-17
summary: "Armour-stacking Warrior that raises Shield Wall fissures and detonates them with warcries that have no cooldown, breaking enemy armour for huge physical hits."
tags: [mace, shield, warcry, physical, tanky, league start]
damage: Physical
playstyle: Melee
difficulty: easy
budget: low
tiers: {starter: S}
tierChanges:
  starter: up
pros:
  - "Easy-to-find gear"
  - "Satisfying corpse and fissure explosions"
  - "Good damage and speed on a low budget"
cons:
  - "Slow animations early in the campaign"
  - "Scales less than top builds in the very late endgame"
skills:
  - gem: "Shield Wall"
    supports: [Rapid Attacks II, Ahn's Citadel, Kaom's Madness, Heft, Rageforged II]
    weaponSet: 1
    note: "Creates fissures that the other skills detonate"
  - gem: "Fortifying Cry"
    supports: [Raging Cry, Heavy Swing, Pure Brutality, Atalui's Bloodletting, Heft]
    weaponSet: 2
    note: "Guard, damage and fissure detonation"
  - gem: "Infernal Cry"
    supports: [Raging Cry, Tireless, Echoing Cry, Magnified Area II]
    weaponSet: 2
    note: "Empowers attacks, detonates fissures, generates Rage"
  - gem: "Sunder"
    supports: [Rigwald's Ferocity, Rage III, Prolonged Duration II, Rapid Attacks II]
    weaponSet: 1
    note: "Use after armour is broken"
  - gem: "Leap Slam"
    supports: [Holy Descent, Rage III, Magnified Area II, Rapid Attacks II]
    weaponSet: 1
    note: "Movement that also detonates fissures"
  - gem: "Shield Charge"
    supports: [Rage III, Magnified Area I, Close Combat II, Rapid Attacks II]
    weaponSet: 1
    note: "Movement that also detonates fissures"
  - gem: "War Banner"
    supports: [Daresso's Passion, Magnified Area II, Prolonged Duration II]
    note: "Extra single-target damage for bosses"
  - gem: "Scavenged Plating"
    supports: [Prolonged Duration II, Cannibalism I]
    note: "Armour buff"
  - gem: "Encase in Jade"
    supports: [Prolonged Duration II, Physical Mastery]
    note: "Guard skill granted by Jade Heritage"
  - gem: "Herald of Ash"
    supports: [Magnified Area II, Swift Affliction II, Fire Mastery]
    note: "Fire damage and burning explosions"
  - gem: "Mace Strike"
    supports: [Rapid Attacks II, Close Combat I]
    note: "Basic attack"
  - gem: "Raise Shield"
    supports: []
    note: "Block heavy hits"
gemPriority:
  skills:
    - label: "Level first"
      gems: [Shield Wall, Fortifying Cry]
    - label: "Level carefully only if mana is comfortable"
      gems: [Infernal Cry]
    - label: "Do not level"
      gems: [Shield Charge, Leap Slam, Tame Beast]
  spirit:
    - label: "Lower prio"
      gems: [Herald of Ash]
  supports:
    - label: "Act Ii"
      gems: [Urgent Totems I, Fire Attunement]
    - label: "Act Iii"
      gems: [Magnified Area II, Raging Cry, Brutality II]
    - label: "Act Iv"
      gems: [Rapid Attacks II, Heavy Swing, Impale, Echoing Cry]
leveling:
  - name: "Level 1-22"
    steps:
      - name: "Level 1-22"
        skills:
          - gem: "Mace Strike"
            supports: [Rapid Attacks II, Concentrated Area]
          - gem: "Rolling Slam"
            supports: [Brink I]
          - gem: "Boneshatter"
            supports: [Impact Shockwave, Magnified Area I]
          - gem: "Infernal Cry"
            supports: [Tireless]
          - gem: "Herald of Ash"
          - gem: "Perfect Strike"
            supports: [Window of Opportunity I, Rapid Attacks I]
    rotations:
      - name: "Clear"
        steps:
          - gem: "Rolling Slam"
          - gem: "Boneshatter"
      - name: "Single Target"
        steps:
          - gem: "Infernal Cry"
          - gem: "Perfect Strike"
            count: 2
  - name: "Shield Wall Campaign"
    steps:
      - name: "Shield Wall Swap"
        skills:
          - gem: "Shield Wall"
            supports: [Rapid Attacks I, Fire Attunement, Magnified Area I]
          - gem: "Shockwave Totem"
            supports: [Urgent Totems I]
          - gem: "Leap Slam"
            supports: [Rapid Attacks I]
          - gem: "Shield Charge"
            supports: [Rapid Attacks I]
          - gem: "Infernal Cry"
            supports: [Tireless, Raging Cry]
          - gem: "Herald of Ash"
          - gem: "Fortifying Cry"
            supports: [Brutality II, Raging Cry]
      - name: "Shield Wall Campaign"
        skills:
          - gem: "Shield Wall"
            supports: [Rapid Attacks II, Fire Attunement, Magnified Area II, Impale]
          - gem: "Shockwave Totem"
            supports: [Urgent Totems I]
          - gem: "Leap Slam"
            supports: [Rapid Attacks I]
          - gem: "Shield Charge"
            supports: [Rapid Attacks I]
          - gem: "Infernal Cry"
            supports: [Tireless, Raging Cry, Echoing Cry]
          - gem: "Herald of Ash"
          - gem: "Fortifying Cry"
            supports: [Brutality II, Raging Cry, Heavy Swing]
      - name: "Endgame"
        skills:
          - gem: "Mace Strike"
            supports: [Rapid Attacks II, Close Combat I]
          - gem: "Raise Shield"
          - gem: "Shield Wall"
            supports: [Rapid Attacks II, Ahn's Citadel, Kaom's Madness, Heft, Rageforged II]
          - gem: "Fortifying Cry"
            supports: [Raging Cry, Heavy Swing, Pure Brutality, Atalui's Bloodletting, Heft]
          - gem: "Infernal Cry"
            supports: [Raging Cry, Tireless, Echoing Cry, Magnified Area II]
          - gem: "Sunder"
            supports: [Rigwald's Ferocity, Rage III, Prolonged Duration II, Rapid Attacks II]
          - gem: "Leap Slam"
            supports: [Holy Descent, Rage III, Magnified Area II, Rapid Attacks II]
          - gem: "Shield Charge"
            supports: [Rage III, Magnified Area I, Close Combat II, Rapid Attacks II]
          - gem: "War Banner"
            supports: [Daresso's Passion, Magnified Area II, Prolonged Duration II]
          - gem: "Scavenged Plating"
            supports: [Prolonged Duration II, Cannibalism I]
          - gem: "Encase in Jade"
            supports: [Prolonged Duration II, Physical Mastery]
          - gem: "Herald of Ash"
            supports: [Magnified Area II, Swift Affliction II, Fire Mastery]
    rotations:
      - name: "Skill Rotation"
        steps:
          - gem: "Infernal Cry"
          - gem: "Shield Wall"
          - gem: "Fortifying Cry"
          - gem: "Shield Wall"
rotations:
  - name: "Skill Rotation"
    steps:
      - gem: "Infernal Cry"
      - gem: "Shield Wall"
      - gem: "Fortifying Cry"
      - gem: "Shield Wall"
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: dexterity
  tasalio: intelligence
  ngamahu: strength
  justice: life
  kaimana: conversion
gear:
  weapon:
    base: Fortified Hammer
    mods: [+Level of all Attack Skills, Gain Damage as Extra Physical, Increased Damage against Enemies with Fully Broken Armour, Increased Attack Speed]
    runes: ["2× Greater Rune of Alacrity: 8% increased Skill Speed"]
  offhand:
    base: Tawhoan Tower Shield
    mods: [Armour, Stun Threshold, Armour applies to Elemental Damage, Additional Physical Damage Reduction, Chaos Resistance]
    note: "Gamble for the highest Armour shield you can find when you unlock Shield Wall."
    runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
  helmet:
    unique: "Thrillsteel"
    runes: ["Tzamoto's Soul Core of Ferocity: +4 to Maximum Rage", "Greater Body Rune: +75 to maximum Life"]
  body:
    base: Warlord Cuirass
    mods: [Armour applies to Elemental Damage, Armour, +Maximum Life, Cold Resistance, Lightning Resistance]
    runes: ["3× Soul Core of Jiquani: 5% increased maximum Life"]
  gloves:
    base: Massive Mitts
    mods: [+Maximum Life, Increased Attack Speed, Armour applies to Elemental Damage, Adds Lightning Damage to Attacks, Chaos Resistance, Armour]
    runes: ["Idol of Sirrius: 8% increased Attack Speed", "Greater Storm Rune: +18% to Lightning Resistance"]
  boots:
    base: Tasalian Greaves
    mods: [Movement Speed, +Maximum Life, Armour applies to Elemental Damage, Fire Resistance, Lightning Resistance, Armour]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
  amulet:
    base: Solar Amulet
    mods: [+Level of all Melee Skills, +Maximum Life, Elemental Resistances, +Strength, Armour, Grants a Passive Skill]
  ring1:
    base: Ruby Ring
    mods: [+Maximum Life, Mana Leech, Increased Skill Speed, Cold Resistance, Adds Physical Damage to Attacks, Evasion Rating]
  ring2:
    base: Amethyst Ring
    mods: [+Maximum Life, Increased Skill Speed, Chaos Resistance, Adds Cold Damage to Attacks, Elemental Resistances]
  belt:
    base: Plate Belt
    mods: [+Maximum Life, Fire Resistance, Lightning Resistance, Cold Resistance]
gearStages:
  campaign:
    weapon:
      base: Slim Mace
      mods: [+Level of all Melee Skills]
    offhand:
      base: Rampart Tower Shield
      mods: [Armour]
    helmet:
      base: Wrapped Greathelm
      mods: [+Maximum Life]
    body:
      base: Maraketh Cuirass
      mods: []
    gloves:
      base: Tempered Mitts
      mods: [+Level of all Melee Skills, Increased Attack Speed]
    boots:
      base: Bronze Greaves
      mods: [Movement Speed]
    amulet:
      base: Bloodstone Amulet
      mods: [+Level of all Melee Skills]
    ring1:
      base: Ruby Ring
      mods: [Mana Leech]
    ring2:
      base: Topaz Ring
      mods: [Life Leech]
    belt:
      base: Rawhide Belt
      mods: []
  endgame:
    weapon:
      base: Fortified Hammer
      mods: [+Level of all Attack Skills, Gain Damage as Extra Physical, Increased Damage against Enemies with Fully Broken Armour, Increased Attack Speed]
      runes: ["2× Greater Rune of Alacrity: 8% increased Skill Speed"]
    offhand:
      base: Tawhoan Tower Shield
      mods: [Armour, Stun Threshold, Armour applies to Elemental Damage, Additional Physical Damage Reduction, Chaos Resistance]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    helmet:
      unique: "Thrillsteel"
      runes: ["Tzamoto's Soul Core of Ferocity: +4 to Maximum Rage", "Greater Body Rune: +75 to maximum Life"]
    body:
      base: Warlord Cuirass
      mods: [Armour applies to Elemental Damage, Armour, +Maximum Life, Cold Resistance, Lightning Resistance]
      runes: ["3× Soul Core of Jiquani: 5% increased maximum Life"]
    gloves:
      base: Massive Mitts
      mods: [+Maximum Life, Increased Attack Speed, Armour applies to Elemental Damage, Adds Lightning Damage to Attacks, Chaos Resistance, Armour]
      runes: ["Idol of Sirrius: 8% increased Attack Speed", "Greater Storm Rune: +18% to Lightning Resistance"]
    boots:
      base: Tasalian Greaves
      mods: [Movement Speed, +Maximum Life, Armour applies to Elemental Damage, Fire Resistance, Lightning Resistance, Armour]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Solar Amulet
      mods: [+Level of all Melee Skills, +Maximum Life, Elemental Resistances, +Strength, Armour, Grants a Passive Skill]
    ring1:
      base: Ruby Ring
      mods: [+Maximum Life, Mana Leech, Increased Skill Speed, Cold Resistance, Adds Physical Damage to Attacks, Evasion Rating]
    ring2:
      base: Amethyst Ring
      mods: [+Maximum Life, Increased Skill Speed, Chaos Resistance, Adds Cold Damage to Attacks, Elemental Resistances]
    belt:
      base: Plate Belt
      mods: [+Maximum Life, Fire Resistance, Lightning Resistance, Cold Resistance]
passives:
  attribute: str
  path:
    - "Brutal"
    - "Sturdy Metal"
    - "Relentless"
    - "Devastation"
    - "Smash"
    - "Blood Rush"
    - "Polished Iron"
    - "Crushing Verdict"
    - "Pile On"
    - "Irreparable"
    - "Beef"
    - "Blade Catcher"
    - "Battle Trance"
    - "Tempered Defences"
    - "Knight of Tarcus"
    - "Light on your Feet"
    - "Momentum"
    - "Gem Enthusiast"
    - "Lay Siege"
  ascendancy: [Warcaller's Bellow, Anvil's Weight, Imploding Impacts, Jade Heritage]
  weaponSet1: [The Molten One's Gift, Unyielding, Sand in the Eyes, Reverberating Impact, Burning Strikes, Crushing Fear]
  weaponSet2: [Admonisher, Vocal Empowerment, Cacophony, Urgent Call, Roaring Cries]
farming:
  clear: 2
  single: 2
  tank: 3
  speed: 1
  style: melee
  traits: [armour, block, physical]
---

## How It Works

[[Shield Wall]], supported by the lineage gems [[Ahn's Citadel]] and [[Kaom's Madness]], sends out large fissures. Almost every other skill in the build detonates them: [[Fortifying Cry]], [[Infernal Cry]], [[Sunder]], [[Leap Slam]] and [[Shield Charge]]. You can set fissures up in advance while a boss spawns or just before opening an essence.

The Warbringer ascendancy turns this into a loop. Warcaller's Bellow stops warcries from spending their cooldown, so you can detonate fissures at will, and warcries also explode nearby corpses. Anvil's Weight makes all your hits break armour without spending a support gem, and Imploding Impacts lets you break armour below 0. Jade Heritage adds a strong Guard skill, [[Encase in Jade]].

## Playstyle

1. Empower your attacks with [[Infernal Cry]].
2. Raise [[Shield Wall]] in front of the pack or boss.
3. Detonate it with [[Fortifying Cry]], which also grants Guard, then keep alternating the two.
4. When Infernal Cry's empowered attacks run out, use it in place of one Fortifying Cry. Simply alternating the two cries also works and costs little damage.
5. Once the target's armour is fully broken, hit it with [[Sunder]] for the extra damage taken.
6. Plant [[War Banner]] on bosses, and move with [[Leap Slam]] and [[Shield Charge]], which detonate fissures too.

**Weapon sets.** The source uses set 1 for everything except the warcries, and set 2 for the warcries.

## Leveling

Up to level 22, Rolling Slam primes packs for [[Boneshatter]], and [[Perfect Strike]] after Infernal Cry handles bosses. At level 22, use a level 7 gem for [[Shield Wall]] and spend your gold gambling for a shield with as much armour as possible.

Answered Call is a good first ascendancy point, since totems then bring Ancestral Spirits with strong buffs. Swap it for Warcaller's Bellow once you have Fortifying Cry.

Take only the Intelligence and Dexterity your gear and gems need, and put everything else into Strength for life.

## Gear Priorities

Armour, life and "Armour applies to Elemental Damage" on every armour slot, 75% elemental resistances, plus a shield with high base armour. The mace's own damage does not matter for this build: look for levels to attack skills, extra physical damage and damage against fully broken armour. Attack speed on gloves and skill speed on jewellery make it smoother. [[Thrillsteel]] grants permanent Onslaught.

## FAQ

**Which last ascendancy notable?** The source's text and skill list use Jade Heritage. Its planner tree for the Thrillsteel setup takes Renly's Training instead, which sets the shield's base block chance to 35%. Without Jade Heritage you lose Encase in Jade.

**My single target is weak on bosses, how do I fix it?** Swap [[Ahn's Citadel]] and [[Kaom's Madness]] for [[Concentrated Area]] and [[Close Combat II]], and use [[Sunder]] on the boss once its armour is broken.

**How do I fix mana problems?** One mana leech modifier on a ring or gloves solves them. Do not level [[Leap Slam]], [[Infernal Cry]] or [[Shield Charge]]. Levelling Infernal Cry is only worth it if your mana is comfortable or you have a fifth socket for [[Lifetap]].

**An upgrade left me unable to use a skill or item, what now?** Spend gold at the Hooded One or Doryani to change your attribute points so they meet the new requirements.
