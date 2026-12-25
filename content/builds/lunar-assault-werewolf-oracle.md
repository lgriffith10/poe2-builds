---
title: Lunar Assault Werewolf Oracle
class: Druid
ascendancy: Oracle
author: Exile Codex
updated: 2026-12-25
patch: "1.0"
source:
  title: "Lunar Assault Werewolf Oracle Build Guide"
  author: "zen_m (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/lunar-assault-werewolf-oracle-build-guide
  updated: 2026-12-11
summary: "Werewolf Druid that freezes bosses with Lunar Assault, shreds them while frozen and pulls the ice fragments back in with Cross Slash."
tags: [melee, shapeshift, cold, freeze, crit]
damage: Cold / Physical
playstyle: Melee combo
difficulty: hard
budget: high
tiers:
  starter: C
  endgame: A
  bossing: A
pros:
  - Satisfying combo playstyle with big freeze windows
  - Wolf companions from Predator's Mark add damage
  - Oracle opens up passives no other class can reach
cons:
  - Complex rotation that must follow freeze timings
  - "Melee range: you have to be in the fight"
  - The finished gear uses expensive uniques
skills:
  - gem: "Shred"
    supports: [Rapid Attacks II, Supercritical, Close Combat II, Rage III, Crescendo II]
    note: "Main single-target combo; rips ice fragments out of frozen enemies"
  - gem: "Lunar Assault"
    supports: [Rapid Attacks II, Elemental Armament II, Supercritical, Bhatair's Vengeance, Close Combat II]
    note: "Main clear skill with heavy freeze buildup"
  - gem: "Pounce"
    supports: [Eternal Mark, Blazing Critical, Freezing Mark, Mark of Siphoning II, Ice Bite II]
    note: "Gap closer that applies Predator's Mark and summons wolves"
  - gem: "Cross Slash"
    supports: [Close Combat II, Supercritical, Culmination II, Heavy Swing]
    note: "Combo finisher that pulls ice fragments together"
  - gem: "Lunar Blessing"
    supports: [Magnified Area II, Prolonged Duration II, Elemental Confluence, Cooldown Recovery II]
    note: "Moonbeams from the sky"
  - gem: "Herald of Ice"
    supports: [Elemental Armament II, Magnified Area II, Frozen Spite]
    note: "Shatters frozen enemies for clear"
  - gem: "Savage Fury"
    supports: [Prolonged Duration II]
    note: "About 30% more damage while active; weapon set 2 only"
  - gem: "Rend"
    supports: [Innervate, Blazing Critical, Prolonged Duration II, Rapid Attacks II, Rage III]
    note: "Extra damage buff for attacks"
  - gem: "Arctic Howl"
    supports: [Deep Freeze, Ice Bite II, Tireless, Raging Cry]
    note: "Boss skill: extra cold damage on your next attacks"
  - gem: "Berserk"
    supports: [Cannibalism I, Vitality I]
    note: "Stronger Rage, at the cost of a little life per second"
gemPriority:
  skills:
    - label: "Act 1"
      gems: [Lunar Assault, Entangle, Pounce, Frost Bomb]
    - label: "Act 2"
      gems: [Arctic Howl, Cross Slash]
    - label: "Interludes"
      gems: [Lunar Blessing, Freezing Mark]
  spirit:
    - label: "Act 1"
      gems: [Herald of Ice]
    - label: "Act 3"
      gems: [Savage Fury, Overwhelming Presence]
    - label: "Interludes"
      gems: [Berserk]
    - label: "High Budget"
      gems: [Charge Regulation, Combat Frenzy]
  supports:
    - label: "Act 1"
      gems: [Ice Bite I, Rapid Attacks I, Rage I, Fist of War I]
    - label: "Act 2"
      gems: [Mark for Death I, Magnified Area I, Elemental Armament II, Overabundance I, Compressed Duration I, Execute I, Armour Break, Deep Freeze, Ice Bite I]
    - label: "Act 3"
      gems: [Close Combat I, Ice Bite II, Elemental Armament II, Eternal Mark, Elemental Focus, Magnified Area II, Prolonged Duration II]
    - label: "Act 4"
      gems: [Rapid Attacks II, Supercritical, Blazing Critical, Rage II]
    - label: "Interludes"
      gems: [Close Combat II, Rage III, Supercritical, Mark of Siphoning II, Magnified Area II, Prolonged Duration II, Elemental Armament II, Cannibalism I, Vitality I, Culmination II, Heavy Swing]
    - label: "Maps"
      gems: [Crescendo II, Bhatair's Vengeance, Close Combat II, Ice Bite II, Mark of Siphoning II, Tireless, Raging Cry, Rage III, Armour Explosion, Armour Demolisher II]
    - label: "High Budget"
      gems: [Ailith's Chimes, Garukhan's Resolve, Rakiata's Flow, Dialla's Desire, Prolonged Duration II, Blazing Critical, Rage III, Frantic Rapid Attacks, Innervate, Cooldown Recovery II, Vitality II, Charge Profusion II, Polar Sparks, Uhtred's Augury, Uhtred's Exodus, Uhtred's Omen, Uruk's Smelting]
leveling:
  - name: "Campaign"
    steps:
      - name: "Level 3"
        skills:
          - gem: "Shred"
            supports: [Rapid Attacks I]
          - gem: "Lunar Assault"
            supports: [Ice Bite I]
          - gem: "Entangle"
      - name: "Act 1"
        skills:
          - gem: "Shred"
            supports: [Rapid Attacks I, Rage I]
          - gem: "Lunar Assault"
            supports: [Ice Bite I, Rapid Attacks I]
          - gem: "Pounce"
            supports: [Fist of War I]
          - gem: "Frost Bomb"
          - gem: "Herald of Ice"
      - name: "Act 2"
        skills:
          - gem: "Shred"
            supports: [Rapid Attacks I, Rage I]
          - gem: "Lunar Assault"
            supports: [Ice Bite I, Rapid Attacks I]
          - gem: "Pounce"
            supports: [Fist of War I, Mark for Death I]
          - gem: "Frost Bomb"
            supports: [Overabundance I, Compressed Duration I]
          - gem: "Arctic Howl"
            supports: [Deep Freeze, Ice Bite I]
          - gem: "Cross Slash"
            supports: [Execute I]
          - gem: "Herald of Ice"
            supports: [Magnified Area I, Elemental Armament I]
      - name: "Act 3"
        skills:
          - gem: "Shred"
            supports: [Rapid Attacks I, Rage I, Close Combat I]
          - gem: "Lunar Assault"
            supports: [Rapid Attacks I, Ice Bite II, Elemental Armament II]
          - gem: "Pounce"
            supports: [Fist of War I, Mark for Death I, Eternal Mark]
          - gem: "Frost Bomb"
            supports: [Overabundance I, Compressed Duration I]
          - gem: "Arctic Howl"
            supports: [Deep Freeze, Ice Bite I]
          - gem: "Cross Slash"
            supports: [Execute I, Armour Break]
          - gem: "Herald of Ice"
            supports: [Elemental Armament II, Elemental Focus, Magnified Area II]
          - gem: "Savage Fury"
            supports: [Prolonged Duration II]
          - gem: "Overwhelming Presence"
      - name: "Act 4"
        skills:
          - gem: "Shred"
            supports: [Close Combat I, Rage II, Rapid Attacks II, Supercritical]
          - gem: "Lunar Assault"
            supports: [Ice Bite II, Rapid Attacks II, Elemental Armament II]
          - gem: "Pounce"
            supports: [Mark for Death I, Eternal Mark, Blazing Critical]
          - gem: "Frost Bomb"
            supports: [Overabundance I, Compressed Duration I]
          - gem: "Arctic Howl"
            supports: [Deep Freeze, Ice Bite I]
          - gem: "Cross Slash"
            supports: [Execute I, Armour Break]
          - gem: "Herald of Ice"
            supports: [Elemental Armament II, Elemental Focus, Magnified Area II]
          - gem: "Savage Fury"
            supports: [Prolonged Duration II]
          - gem: "Overwhelming Presence"
      - name: "Act 5+"
        skills:
          - gem: "Shred"
            supports: [Rapid Attacks II, Supercritical, Close Combat II, Rage III]
          - gem: "Lunar Assault"
            supports: [Ice Bite II, Rapid Attacks II, Elemental Armament II, Supercritical]
          - gem: "Pounce"
            supports: [Eternal Mark, Blazing Critical, Mark of Siphoning I, Freezing Mark]
          - gem: "Arctic Howl"
            supports: [Deep Freeze, Ice Bite I]
          - gem: "Cross Slash"
            supports: [Close Combat II, Supercritical, Culmination II, Heavy Swing]
          - gem: "Lunar Blessing"
            supports: [Magnified Area II, Prolonged Duration II, Elemental Confluence]
          - gem: "Herald of Ice"
            supports: [Elemental Armament II, Elemental Focus, Magnified Area II]
          - gem: "Savage Fury"
            supports: [Prolonged Duration II]
          - gem: "Berserk"
            supports: [Cannibalism I, Vitality I]
      - name: "Early Maps"
        skills:
          - gem: "Shred"
            supports: [Rapid Attacks II, Supercritical, Close Combat II, Rage III, Crescendo II]
          - gem: "Lunar Assault"
            supports: [Rapid Attacks II, Elemental Armament II, Supercritical, Bhatair's Vengeance, Close Combat II]
          - gem: "Pounce"
            supports: [Eternal Mark, Blazing Critical, Freezing Mark, Mark of Siphoning II, Ice Bite II]
          - gem: "Arctic Howl"
            supports: [Deep Freeze, Ice Bite II, Tireless, Raging Cry]
          - gem: "Cross Slash"
            supports: [Close Combat II, Supercritical, Culmination II, Heavy Swing]
          - gem: "Lunar Blessing"
            supports: [Magnified Area II, Prolonged Duration II, Elemental Confluence, Cooldown Recovery II]
          - gem: "Herald of Ice"
            supports: [Elemental Armament II, Magnified Area II, Frozen Spite]
          - gem: "Savage Fury"
            supports: [Prolonged Duration II]
          - gem: "Berserk"
            supports: [Cannibalism I, Vitality I]
    rotations:
      - name: "Clear"
        steps:
          - gem: "Lunar Blessing"
          - gem: "Pounce"
          - gem: "Lunar Assault"
          - gem: "Cross Slash"
            label: "Once Every 1 Min"
          - gem: "Rend"
          - gem: "Savage Fury"
      - name: "Bossing"
        steps:
          - gem: "Lunar Blessing"
            label: "Get Buffs"
          - gem: "Shred"
          - gem: "Cross Slash"
          - gem: "Rend"
          - gem: "Savage Fury"
          - gem: "Lunar Assault"
            label: "Freeze Boss"
          - gem: "Arctic Howl"
          - gem: "Shred"
            label: "During Freeze"
          - gem: "Cross Slash"
rotations:
  - name: "Clear"
    steps:
      - gem: "Lunar Blessing"
      - gem: "Pounce"
      - gem: "Lunar Assault"
      - gem: "Cross Slash"
        label: "Once Every 1 Min"
      - gem: "Rend"
      - gem: "Savage Fury"
  - name: "Bossing"
    steps:
      - gem: "Lunar Blessing"
        label: "Get Buffs"
      - gem: "Shred"
      - gem: "Cross Slash"
      - gem: "Rend"
      - gem: "Savage Fury"
      - gem: "Lunar Assault"
        label: "Freeze Boss"
      - gem: "Arctic Howl"
      - gem: "Shred"
        label: "During Freeze"
      - gem: "Cross Slash"
campaignChoices:
  relics: duration
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
gear:
  weapon:
    base: Fungal Talisman
    mods: [Increased Physical Damage, Adds Physical Damage, Gain Damage as Extra Physical, Increased Attack Speed, +Level of all Attack Skills, Onslaught on Kill]
    runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
  helmet:
    base: Cryptic Crown
    mods: [Armour, Energy Shield, Armour and Energy Shield, Lightning Resistance, Armour applies to Elemental Damage]
    runes: ["Idol of Eeshta: 15% increased Cost Efficiency", "Tzamoto's Soul Core of Ferocity: +4 to Maximum Rage"]
  body:
    unique: "Sacrosanctum"
    runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Fox Idol: Other Idols socketed in this item gain the benefits of their Bonded modifiers"]
  gloves:
    unique: "Sine Aequo"
    runes: ["Idol of Sirrius: 8% increased Attack Speed", "Soul Core of Tacati: +13% to Chaos Resistance"]
  boots:
    base: Sekhema Sandals
    mods: [Increased Effect of Socketed Items, Movement Speed, Energy Shield, Fire Resistance, Chaos Resistance]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed", "Estazunti's Soul Core of Convalescence: 15% increased speed of Recoup Effects"]
  amulet:
    base: Gold Amulet
    mods: [+Spirit, Fire Resistance, Chaos Resistance, Grants a Passive Skill]
  ring1:
    base: Topaz Ring
    mods: [Adds Lightning Damage to Attacks, Accuracy Rating, Lightning Resistance, Life Leech, Chaos Resistance]
  ring2:
    base: Sapphire Ring
    mods: [Adds Physical Damage to Attacks, Adds Fire Damage to Attacks, Fire Resistance, Cold Resistance, Chaos Resistance]
  belt:
    base: Utility Belt
    mods: [Armour, +Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
  weapon2:
    base: Fungal Talisman
    mods: [Increased Physical Damage, Increased Attack Speed]
    runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
gearStages:
  campaign:
    weapon:
      base: Frenzied Talisman
      mods: [Increased Physical Damage, Adds Physical Damage, Increased Attack Speed]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    helmet:
      base: Warrior Greathelm
      mods: [+Maximum Life, Cold Resistance, Lightning Resistance]
    body:
      base: Full Plate
      mods: [+Maximum Life, Fire Resistance, Cold Resistance]
    gloves:
      base: Moulded Mitts
      mods: [+Maximum Life, Fire Resistance, Lightning Resistance]
    boots:
      base: Stone Greaves
      mods: [Movement Speed, +Maximum Life, Fire Resistance, Cold Resistance]
    amulet:
      base: Stellar Amulet
      mods: [+Maximum Life, +Strength, +Intelligence, Lightning Resistance]
    ring1:
      base: Prismatic Ring
      mods: [Adds Physical Damage to Attacks, Adds Cold Damage to Attacks, Fire Resistance, Lightning Resistance]
    ring2:
      base: Prismatic Ring
      mods: [Adds Physical Damage to Attacks, Adds Cold Damage to Attacks, Fire Resistance, Cold Resistance]
    belt:
      base: Plate Belt
      mods: [+Maximum Life, Cold Resistance, Lightning Resistance]
  mapping:
    weapon:
      base: Fungal Talisman
      mods: [Adds Physical Damage, Increased Physical Damage, Gain Damage as Extra Physical, +Level of all Attack Skills, Increased Attack Speed]
      runes: ["2× Iron Rune: 16% increased Physical Damage"]
    helmet:
      base: Imperial Greathelm
      mods: [+Maximum Life, Lightning Resistance, Fire Resistance, Chaos Resistance]
      runes: ["Idol of Eeshta: 15% increased Cost Efficiency"]
    body:
      unique: "Cloak of Flame"
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance", "Greater Glacial Rune: +18% to Cold Resistance"]
    gloves:
      unique: "Sine Aequo"
      runes: ["Greater Glacial Rune: +18% to Cold Resistance"]
    boots:
      base: Tasalian Greaves
      mods: [Movement Speed, +Maximum Life, Lightning Resistance, Fire Resistance, Chaos Resistance]
      runes: ["Greater Glacial Rune: +18% to Cold Resistance"]
    amulet:
      unique: "Defiance of Destiny"
    ring1:
      base: Prismatic Ring
      mods: [Life Leech, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, Fire Resistance, Cold Resistance, Chaos Resistance]
    ring2:
      base: Prismatic Ring
      mods: [Adds Physical Damage to Attacks, Adds Cold Damage to Attacks, Cold Resistance, Lightning Resistance, Chaos Resistance]
    belt:
      unique: "Goregirdle"
    weapon2:
      base: Fungal Talisman
      mods: [Increased Attack Speed, Increased Physical Damage, Adds Physical Damage]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
  endgame:
    weapon:
      base: Fungal Talisman
      mods: [Increased Physical Damage, Adds Physical Damage, Gain Damage as Extra Physical, Increased Attack Speed, +Level of all Attack Skills, Onslaught on Kill]
      runes: ["2× Iron Rune: 16% increased Physical Damage"]
    helmet:
      base: Cryptic Crown
      mods: [Armour, Energy Shield, Armour and Energy Shield, Lightning Resistance, Armour applies to Elemental Damage]
      runes: ["Idol of Eeshta: 15% increased Cost Efficiency", "Tzamoto's Soul Core of Ferocity: +4 to Maximum Rage"]
    body:
      unique: "Sacrosanctum"
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Fox Idol: Other Idols socketed in this item gain the benefits of their Bonded modifiers"]
    gloves:
      unique: "Sine Aequo"
      runes: ["Greater Glacial Rune: +18% to Cold Resistance"]
    boots:
      base: Sekhema Sandals
      mods: [Increased Effect of Socketed Items, Movement Speed, Energy Shield, Fire Resistance, Chaos Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed", "Estazunti's Soul Core of Convalescence: 15% increased speed of Recoup Effects"]
    amulet:
      base: Gold Amulet
      mods: [+Spirit, Fire Resistance, Chaos Resistance, Grants a Passive Skill]
    ring1:
      base: Topaz Ring
      mods: [Adds Lightning Damage to Attacks, Accuracy Rating, Lightning Resistance, Life Leech, Chaos Resistance]
    ring2:
      base: Sapphire Ring
      mods: [Adds Physical Damage to Attacks, Adds Fire Damage to Attacks, Fire Resistance, Cold Resistance, Chaos Resistance]
    belt:
      base: Utility Belt
      mods: [Armour, +Maximum Life, Fire Resistance, Cold Resistance, Lightning Resistance]
    weapon2:
      base: Fungal Talisman
      mods: [Increased Physical Damage, Increased Attack Speed]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
  minmax:
    weapon:
      base: Fungal Talisman
      mods: [Adds Physical Damage, Increased Physical Damage, Gain Damage as Extra Physical, Increased Attack Speed, Critical Hit Chance, +Level of all Attack Skills]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    helmet:
      base: Cryptic Crown
      mods: [Armour and Energy Shield, Armour, Energy Shield, Armour applies to Elemental Damage, Lightning Resistance]
      runes: ["Idol of Eeshta: 15% increased Cost Efficiency", "Tzamoto's Soul Core of Ferocity: +4 to Maximum Rage"]
    body:
      unique: "Sacrosanctum"
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Fox Idol: Other Idols socketed in this item gain the benefits of their Bonded modifiers"]
    gloves:
      unique: "Sine Aequo"
      runes: ["Idol of Sirrius: 8% increased Attack Speed", "Soul Core of Tacati: +13% to Chaos Resistance"]
    boots:
      base: Sekhema Sandals
      mods: [Movement Speed, Energy Shield, Fire Resistance, Increased Effect of Socketed Items]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed", "Estazunti's Soul Core of Convalescence: 15% increased speed of Recoup Effects"]
    amulet:
      base: Gold Amulet
      mods: [+Spirit, +Level of all Melee Skills, Energy Shield, Fire Resistance]
    ring1:
      base: Topaz Ring
      mods: [Life Leech, Adds Lightning Damage to Attacks, Lightning Resistance, Chaos Resistance]
    ring2:
      base: Sapphire Ring
      mods: [Adds Physical Damage to Attacks, Adds Fire Damage to Attacks, Cold Resistance, Fire Resistance, Chaos Resistance]
    belt:
      unique: "Headhunter"
    weapon2:
      base: Fungal Talisman
      mods: [Increased Attack Speed, +Level of all Attack Skills]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
passives:
  attribute: str
  path:
    - "Anger Management"
    - "Among the Hordes"
    - "Limitless Pursuit"
    - "Primal Rage"
    - "Calculated Hunter"
    - "Bastion of the Forest"
    - "Natural Essence"
    - "Heart Tissue"
    - "Left Ventricle"
    - "Ancestral Bond"
    - "Flow of Life"
    - "Flow of Time"
    - "Iron Slippers"
    - "Blood Magic"
    - "Enhanced Barrier"
    - "Ruinic Helm"
  ascendancy: [The Unseen Path, The Lesser Harm, Forced Outcome, Entwined Realities]
  weaponSet1: [Radial Force, Comradery, Tribal Fury, Dimensional Weakspot, Dangerous Blossom]
  weaponSet2: [Everlasting Bloom, Grounded in the Earth, Tides of Change, Blessing of the Moon]
farming:
  clear: 2
  single: 3
  tank: 2
  speed: 2
  style: melee
---
## How It Works

Shapeshift into a Werewolf with a talisman. [[Lunar Assault]] attacks in an arc with very high freeze buildup and clears packs, and [[Herald of Ice]] shatters what freezes. On frozen enemies, [[Shred]] rips out ice fragments that fall to the ground and explode a few seconds later; [[Cross Slash]] hits hard and drags all those fragments together.

[[Pounce]] closes the gap and applies Predator's Mark: marked enemies that die summon a wolf companion (up to 7), and a marked target takes more damage for each wolf around it.

As an Oracle, The Unseen Path unlocks passives no other class can take, and Entwined Realities makes travelling across the tree cheaper. Its radius is Very Large since 1.0.1 (it was Medium in 1.0, when the source tree was drawn), so you may reach more notables than the tree above shows. Forced Outcome makes every hit critical; 1.0 raised its penalty to 50% less critical damage bonus per missed roll, so aim for 20-30% critical chance.

## Playstyle

**Mapping.** [[Pounce]] in and use [[Lunar Assault]]; [[Herald of Ice]] does the rest.

**Bossing.** [[Pounce]] to mark the boss, freeze it with [[Lunar Assault]], use Arctic Howl to empower your attacks, [[Shred]] during the freeze, then [[Cross Slash]] just before the boss unfreezes. Bosses are harder to freeze again right after, so use Shred alone for a few seconds.

**Buffs.** Cast [[Lunar Blessing]] with as much Rage as possible: it spends Rage to last longer. [[Rend]] comes from the Wyvern form of a second talisman on weapon set 2. When it consumes a power charge it grants 50% of damage as extra lightning damage, and the skill duration passives on set 2 make that last up to a minute. Pounce every few seconds to keep Blazing Critical up. Arctic Howl only empowers a few attacks, so save it for bosses that are frozen or at 70% freeze buildup. [[Savage Fury]] only needs to be active on weapon set 2 to save Spirit.

## Endgame Progression

**Campaign.** Head for Tribal Fury on the tree: your strikes then deal splash damage, which transforms your clear.

**Maps.** Wear [[Cloak of Flame]] with [[Goregirdle]], [[Sine Aequo]] for freezing, and [[Defiance of Destiny]] for recovery when you can afford it. Cap your resistances and stack armour and life on the rest.

**Recoup setup (shown above).** Switch once you own [[Sacrosanctum]] and reach 100% of damage taken recouped as life: the armour makes recoup apply to energy shield too. Recoup comes from the amulet, a Desecrated modifier on the helmet, Sacrosanctum itself and passives such as Heart Tissue. Pick boots with high energy shield for Iron Slippers, and anoint Pliable Flesh on the amulet.

## Gear Priorities

The talisman wants physical damage, attack speed, crit and +level of attack skills. The finished setup uses Sacrosanctum and Sine Aequo; during the campaign, start with Entangle until you have Werewolf abilities.

## FAQ

**How do I sustain the life cost of my skills after taking Blood Magic?** Get all three sources of recovery: life leech, life on kill and life regeneration. Physical damage leeched as life rolls on rings or gloves, and [[Mark of Siphoning II]] adds more, but that leech only works on physical damage while [[Lunar Assault]] mostly deals elemental damage, so when you are low use [[Shred]] a few times, which costs no life. Life on kill comes from [[Cannibalism I]] or [[Cannibalism II]] depending on your Spirit, or from a jewel. Regeneration from [[Vitality II]], tree nodes and [[Holy Descent]] is hard to stack, so focus on the other two.

**Why take the Ancestral Bond keystone?** Not for its effect: Entwined Realities lets you allocate passives around keystones you own, so Ancestral Bond opens the way to the notables near it.

**I'm short on attributes. What should I do?** Oracle allocates few travel nodes, so attributes can be tight. Wear some items with Strength, Intelligence or Dexterity and take the rest on the tree. During the campaign, pick attributes when choosing your tattoo at the Halls of the Dead in Act 4.

**My damage is low in the campaign. What matters most?** Your weapon. Replace it with a better base from vendors every 5 to 8 levels, using crafting currency and the gold gambler, or better, buy an early weapon with your first one or two Exalted Orbs and upgrade from there.
