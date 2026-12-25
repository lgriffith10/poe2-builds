---
title: Shield Wall Titan Endgame
class: Warrior
ascendancy: Titan
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Shield Wall Titan Endgame Build Guide"
  author: "carn (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/shield-wall-titan-endgame-build-guide
  updated: 2026-12-17
summary: "Tanky Titan that spreads Shield Wall fissures across the screen and detonates them with Ferocious Roar, Infernal Cry, slams and Pounce."
tags: [melee, shield, armour, warcry, tanky]
damage: Physical
playstyle: Melee
difficulty: medium
budget: low
pros:
  - "Very good defences from armour and a big shield"
  - "Gear is easy to find"
  - "Good damage and speed on a low budget"
cons:
  - "Slow animations early on"
  - "Scales less than other builds in the very late endgame"
  - "Endgame only: needs level 68 and a finished campaign"
skills:
  - gem: "Shield Wall"
    supports: [Rapid Attacks II, Ahn's Citadel, Kaom's Madness, Heft, Atalui's Bloodletting]
    weaponSet: 1
    note: "Main skill; lineage supports turn it into branching fissures"
  - gem: "Ferocious Roar"
    supports: [Enraged Warcry II]
    weaponSet: 2
    note: "Detonates fissures and builds Rage; Enraged Warcry II spends Rage to skip its cooldown"
  - gem: "Infernal Cry"
    supports: [Raging Cry, Tireless, Echoing Cry, Magnified Area II, Fire Mastery]
    weaponSet: 2
    note: "Empowers attacks, detonates fissures and builds Rage"
  - gem: "Sunder"
    supports: [Rapid Attacks II, Rigwald's Ferocity, Rage III, Prolonged Duration II]
    weaponSet: 1
    note: "Extra damage on armour-broken enemies; also detonates fissures"
  - gem: "Pounce"
    supports: [Mark for Death II, Mark of Siphoning II, Rapid Attacks II, Holy Descent]
    weaponSet: 2
    note: "Mobility and marks; its landing slam detonates fissures"
  - gem: "Leap Slam"
    supports: [Holy Descent, Rage III, Rapid Attacks II, Magnified Area II]
    weaponSet: 1
    note: "Movement that detonates fissures"
  - gem: "War Banner"
    supports: [Daresso's Passion, Magnified Area II, Prolonged Duration II]
    note: "Extra single-target damage"
  - gem: "Scavenged Plating"
    supports: [Prolonged Duration II, Cannibalism I]
    note: "Armour buff"
  - gem: "Herald of Ash"
    supports: [Magnified Area II, Swift Affliction II, Fire Mastery]
    note: "Fire damage and burning explosions"
  - gem: "Mace Strike"
    supports: [Rapid Attacks II, Close Combat I]
    note: "Basic attack"
  - gem: "Raise Shield"
    supports: []
    note: "Block heavy hits"
rotations:
  - name: "Bosses"
    steps:
      - gem: "Infernal Cry"
        label: "Empower your attacks"
      - gem: "Shield Wall"
      - gem: "Ferocious Roar"
        label: "Alternate with Shield Wall"
      - gem: "Sunder"
        label: "Once armour is fully broken"
      - gem: "War Banner"
        label: "When you have the Glory"
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: dexterity
  tasalio: intelligence
  ngamahu: strength
  justice: life
  kaimana: conversion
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
levelingSource:
  title: "Shield Wall Warbringer Build Guide"
  url: https://maxroll.gg/poe2/build-guides/shield-wall-warbringer-build-guide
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
          - gem: "Shield Wall"
            supports: [Rapid Attacks II, Ahn's Citadel, Kaom's Madness, Heft, Atalui's Bloodletting]
          - gem: "Ferocious Roar"
            supports: [Enraged Warcry II]
          - gem: "Infernal Cry"
            supports: [Raging Cry, Tireless, Echoing Cry, Magnified Area II, Fire Mastery]
          - gem: "Sunder"
            supports: [Rapid Attacks II, Rigwald's Ferocity, Rage III, Prolonged Duration II]
          - gem: "Pounce"
            supports: [Mark for Death II, Mark of Siphoning II, Rapid Attacks II, Holy Descent]
          - gem: "Leap Slam"
            supports: [Holy Descent, Rage III, Rapid Attacks II, Magnified Area II]
          - gem: "War Banner"
            supports: [Daresso's Passion, Magnified Area II, Prolonged Duration II]
          - gem: "Scavenged Plating"
            supports: [Prolonged Duration II, Cannibalism I]
          - gem: "Herald of Ash"
            supports: [Magnified Area II, Swift Affliction II, Fire Mastery]
          - gem: "Mace Strike"
            supports: [Rapid Attacks II, Close Combat I]
          - gem: "Raise Shield"
    rotations:
      - name: "Skill Rotation"
        steps:
          - gem: "Infernal Cry"
          - gem: "Shield Wall"
          - gem: "Fortifying Cry"
          - gem: "Shield Wall"
gear:
  weapon:
    base: Fortified Hammer
    mods: [Adds Fire Damage, Increased Attack Speed, Increased Physical Damage, Break Armour on Hit, Gain Damage as Extra Physical, +Level of all Attack Skills]
    runes: ["2× Greater Rune of Alacrity: 8% increased Skill Speed"]
  offhand:
    base: Tawhoan Tower Shield
    mods: [Armour, Armour applies to Elemental Damage, Chaos Resistance, Fire Resistance, Stun Threshold]
    runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
  helmet:
    unique: "Thrillsteel"
    runes: ["Greater Desert Rune: +18% to Fire Resistance"]
  body:
    base: Warlord Cuirass
    mods: [Armour, Armour applies to Elemental Damage, +Maximum Life, Cold Resistance, Lightning Resistance]
    runes: ["3× Soul Core of Jiquani: 5% increased maximum Life"]
  gloves:
    base: Massive Mitts
    mods: [Increased Attack Speed, Armour, Armour applies to Elemental Damage, Adds Lightning Damage to Attacks, +Maximum Life, +Level of all Melee Skills]
    runes: ["Idol of Sirrius: 8% increased Attack Speed", "Greater Storm Rune: +18% to Lightning Resistance"]
  boots:
    base: Tasalian Greaves
    mods: [Movement Speed, +Maximum Life, Armour, Armour applies to Elemental Damage, Fire Resistance, Lightning Resistance]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
  amulet:
    base: Solar Amulet
    mods: [Elemental Resistances, +Maximum Life, Chaos Resistance, +Level of all Melee Skills, Armour]
  ring1:
    base: Ruby Ring
    mods: [Adds Physical Damage to Attacks, Cold Resistance, Evasion Rating, +Maximum Life, Mana Leech, Increased Skill Speed]
  ring2:
    base: Amethyst Ring
    mods: [Elemental Resistances, Life Leech, Fire Resistance, +Maximum Life, +Maximum Mana]
  belt:
    base: Plate Belt
    mods: [Fire Resistance, +Maximum Life, Lightning Resistance, Cold Resistance, Armour]
  weapon2:
    unique: Amor Mandragora
    runes: ["2× Greater Rune of Alacrity: 8% increased Skill Speed"]
gearStages:
  endgame:
    weapon:
      base: Fortified Hammer
      mods: [Adds Fire Damage, Increased Attack Speed, Increased Physical Damage, Break Armour on Hit, Gain Damage as Extra Physical, +Level of all Attack Skills]
      runes: ["2× Greater Rune of Alacrity: 8% increased Skill Speed"]
    offhand:
      base: Tawhoan Tower Shield
      mods: [Armour, Armour applies to Elemental Damage, Chaos Resistance, Fire Resistance, Stun Threshold]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    helmet:
      unique: "Thrillsteel"
      runes: ["Greater Desert Rune: +18% to Fire Resistance"]
    body:
      base: Warlord Cuirass
      mods: [Armour, Armour applies to Elemental Damage, +Maximum Life, Cold Resistance, Lightning Resistance]
      runes: ["3× Soul Core of Jiquani: 5% increased maximum Life"]
    gloves:
      base: Massive Mitts
      mods: [Increased Attack Speed, Armour, Armour applies to Elemental Damage, Adds Lightning Damage to Attacks, +Maximum Life, +Level of all Melee Skills]
      runes: ["Idol of Sirrius: 8% increased Attack Speed", "Greater Storm Rune: +18% to Lightning Resistance"]
    boots:
      base: Tasalian Greaves
      mods: [Movement Speed, +Maximum Life, Armour, Armour applies to Elemental Damage, Fire Resistance, Lightning Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Solar Amulet
      mods: [Elemental Resistances, +Maximum Life, Chaos Resistance, +Level of all Melee Skills, Armour]
    ring1:
      base: Ruby Ring
      mods: [Adds Physical Damage to Attacks, Cold Resistance, Evasion Rating, +Maximum Life, Mana Leech, Increased Skill Speed]
    ring2:
      base: Amethyst Ring
      mods: [Elemental Resistances, Life Leech, Fire Resistance, +Maximum Life, +Maximum Mana]
    belt:
      base: Plate Belt
      mods: [Fire Resistance, +Maximum Life, Lightning Resistance, Cold Resistance, Armour]
    weapon2:
      unique: "Amor Mandragora"
      runes: ["2× Greater Rune of Alacrity: 8% increased Skill Speed"]
  minmax:
    weapon:
      base: Fortified Hammer
      mods: [Adds Fire Damage, Increased Attack Speed, Increased Physical Damage, Break Armour on Hit, Gain Damage as Extra Physical, +Level of all Attack Skills]
      runes: ["2× Greater Rune of Alacrity: 8% increased Skill Speed"]
    offhand:
      base: Tawhoan Tower Shield
      mods: [Armour, Stun Threshold, Armour applies to Elemental Damage, Additional Physical Damage Reduction, Chaos Resistance]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    helmet:
      unique: "Constricting Command"
      runes: ["Greater Desert Rune: +18% to Fire Resistance"]
    body:
      base: Warlord Cuirass
      mods: [Armour, Armour applies to Elemental Damage, +Maximum Life, Cold Resistance, Lightning Resistance]
      runes: ["3× Soul Core of Jiquani: 5% increased maximum Life"]
    gloves:
      base: Massive Mitts
      mods: [Increased Attack Speed, Armour, Armour applies to Elemental Damage, Adds Lightning Damage to Attacks, +Maximum Life, Chaos Resistance]
      runes: ["Idol of Sirrius: 8% increased Attack Speed", "Greater Storm Rune: +18% to Lightning Resistance"]
    boots:
      base: Tasalian Greaves
      mods: [Movement Speed, +Maximum Life, Armour, Armour applies to Elemental Damage, Fire Resistance, Lightning Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Solar Amulet
      mods: [Elemental Resistances, +Maximum Life, +Strength, +Level of all Melee Skills, Armour, Grants a Passive Skill]
    ring1:
      base: Ruby Ring
      mods: [Adds Physical Damage to Attacks, Cold Resistance, Evasion Rating, +Maximum Life, Mana Leech, Increased Skill Speed]
    ring2:
      base: Amethyst Ring
      mods: [Adds Cold Damage to Attacks, Elemental Resistances, Chaos Resistance, +Maximum Life, Increased Skill Speed]
    belt:
      base: Plate Belt
      mods: [Fire Resistance, +Maximum Life, Lightning Resistance, Cold Resistance]
    weapon2:
      unique: "Amor Mandragora"
      runes: ["2× Greater Rune of Alacrity: 8% increased Skill Speed"]
passives:
  attribute: str
  path:
    - "Brutal"
    - "Sturdy Metal"
    - "Relentless"
    - "Smash"
    - "Blood Rush"
    - "Polished Iron"
    - "Light on your Feet"
    - "Battle Trance"
    - "Heatproof"
    - "Crushing Verdict"
    - "Knight of Tarcus"
    - "Momentum"
    - "Gem Enthusiast"
    - "Tempered Defences"
    - "Roaring Cries"
    - "Beef"
    - "Blade Catcher"
  ascendancy: [Colossal Capacity, Hulking Form, Stone Skin, Mysterious Lineage]
  weaponSet1: [Unyielding, Sand in the Eyes, The Molten One's Gift, Devastation, Pile On, Irreparable]
  weaponSet2: [Admonisher, Escalation, Vocal Empowerment, Cacophony, Inherited Strength, Urgent Call, Bolstering Yell]
farming:
  clear: 2
  single: 2
  tank: 3
  speed: 1
  style: melee
  traits: [armour, block, physical]
---

## How It Works

[[Shield Wall]] is linked to the lineage supports Ahn's Citadel and Kaom's Madness, which turn the wall into branching fissures that cover a huge area. Almost every other skill then detonates those fissures. [[Ferocious Roar]] and [[Infernal Cry]] do it while adding damage and Rage, [[Leap Slam]] and [[Pounce]] do it while moving, and [[Sunder]] does it while making armour-broken enemies take even more damage.

In 1.0 Ferocious Roar takes the place of Fortifying Cry. With Enraged Warcry II and the Roaring Cries notable, it spends Rage to skip its cooldown and generates Rage at the same time, so it is almost always ready. It is a bear skill and Pounce is a wolf skill, so the second weapon set holds a talisman (Amor Mandragora).

The Titan's Hulking Form makes every small passive 50% stronger. Stone Skin gives 50% more armour from the body armour, Mysterious Lineage gives 15% more life, and Colossal Capacity adds inventory space.

## Playstyle

**Mapping.** Drop [[Shield Wall]] ahead of you, then roar, [[Leap Slam]] or [[Pounce]] into the fissures.

**Bossing.** Place fissures while the boss spawns or before you open an essence. Empower your attacks with [[Infernal Cry]], then alternate Shield Wall and [[Ferocious Roar]]. When Infernal Cry's empowered attacks run out, use it in place of one roar. Once the boss's armour is fully broken, hit it with [[Sunder]]. Plant [[War Banner]] whenever you have the Glory for it.

**Weapon sets.** The source uses set 1 for everything except the warcries, and set 2 for the warcries. [[Pounce]] also goes on set 2, because it needs the talisman.

## Gear Priorities

Look for the shield with the highest armour you can find, then 75% elemental resistances and life everywhere. A body armour with high life and armour is a big defensive upgrade, and "Armour applies to Elemental Damage" is very valuable. Attack speed on gloves and skill speed on jewellery make the build much smoother. Thrillsteel or Constricting Command are the uniques that take it further.

## FAQ

**Do I need a good weapon to deal more damage?** No. The damage of your weapon plays no part in this build. [[Shield Wall]] scales with the armour on your shield.

**My single target is weak on bosses, how do I fix it?** Swap [[Ahn's Citadel]] and [[Kaom's Madness]] for [[Concentrated Area]] and [[Close Combat II]], and use [[Sunder]] on the boss once its armour is broken.

**How do I fix mana problems?** One mana leech modifier on a ring or gloves solves them. Do not level [[Leap Slam]] or [[Infernal Cry]]. Levelling Infernal Cry is only worth it if your mana is comfortable or you have a fifth socket for [[Lifetap]].

**Can I level with Shield Wall?** Yes. The source includes early trees for it. Swap at level 22 with a level 7 gem, and spend your gold gambling for a shield with as much armour as possible. The leveling steps on this page come from the same author's Shield Wall Warbringer guide, which matches those trees. Ignore the parts tied to the Warbringer ascendancy: as a Titan your warcries keep their cooldown.

**An upgrade left me unable to use a skill or item, what now?** Spend gold at the Hooded One or Doryani to change your attribute points so they meet the new requirements.
