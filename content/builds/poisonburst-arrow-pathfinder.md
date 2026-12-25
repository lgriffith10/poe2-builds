---
title: Poisonburst Arrow Pathfinder
class: Ranger
ascendancy: Pathfinder
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Poisonburst Arrow Pathfinder Build Guide"
  author: "Crouching_Tuna (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/poisonburst-arrow-pathfinder
  updated: 2026-12-23
summary: "Ranger Pathfinder who doubles the poison limit with Overwhelming Toxicity, clears with Poisonburst Arrow and Herald of Plague, and bursts bosses with Toxic Growth pustules."
tags: [bow, poison, chaos, damage over time, evasion]
damage: Physical / Chaos
playstyle: Ranged attack
difficulty: medium
budget: low
tiers:
  starter: A
  endgame: A
  bossing: B
tierChanges:
  starter: up
pros:
  - "Poison spreads from pack to pack on its own"
  - "Immune to slows and heavy stuns while sprinting"
  - "Strong single target with Toxic Growth"
cons:
  - "Damage depends almost entirely on the bow and quiver"
  - "Few sources of life"
skills:
  - gem: "Poisonburst Arrow"
    supports: [Deadly Poison II, Bursting Plague, Multishot II, Volt]
  - gem: "Toxic Growth"
    supports: [Arakaali's Lust, Long Fuse II, Deadly Poison II, Concentrated Area]
  - gem: "Vine Arrow"
    supports: [Prolonged Duration II, Overabundance II, Magnified Area II, Swift Affliction II]
  - gem: "Gas Arrow"
    supports: [Persistent Ground II, Encroaching Ground, Deadly Poison II, Prolonged Duration II]
  - gem: "Despair"
    supports: [Heightened Curse, Chaos Mastery, Ritualistic Curse, Focused Curse]
  - gem: "Ghost Dance"
    supports: [Uhtred's Omen, Cooldown Recovery II]
  - gem: "Wind Dancer"
    supports: [Blinding Potency, Maim, Life Leech III]
  - gem: "Herald of Plague"
    supports: [Chaos Mastery, Clarity II]
  - gem: "Withering Presence"
    supports: [Prolonged Duration II, Chaos Mastery]
  - gem: "Acidic Concoction"
    supports: [Persistent Ground II, Encroaching Ground, Deadly Poison II, Prolonged Duration II]
gemPriority:
  skills:
    - label: "Act I"
      gems: [Lightning Arrow, Lightning Rod, Frost Bomb, Stormcaller Arrow]
    - label: "Act Ii"
      gems: [Gas Arrow, Toxic Growth, Vine Arrow, Poisonburst Arrow]
    - label: "Act Iii"
      gems: [Despair]
  spirit:
    - label: "Level 1-22"
      gems: [Herald of Thunder]
    - label: "Act Ii"
      gems: [Wind Dancer, Withering Presence]
    - label: "Act Iii"
      gems: [Herald of Plague]
    - label: "Hybrid"
      gems: [Ghost Dance]
  supports:
    - label: "Act I"
      gems: [Multishot I, Elemental Armament I, Chain I]
    - label: "Act Ii"
      gems: [Concentrated Area, Deadly Poison I, Persistent Ground I, Encroaching Ground, Bursting Plague]
    - label: "Act Iii"
      gems: [Long Fuse I]
leveling:
  - name: "Campaign"
    steps:
      - name: "Level 1-22"
        skills:
          - gem: "Lightning Arrow"
            supports: [Chain I]
          - gem: "Lightning Rod"
            supports: [Multishot I, Elemental Armament I]
          - gem: "Frost Bomb"
          - gem: "Stormcaller Arrow"
            supports: [Multishot I, Elemental Armament I]
          - gem: "Herald of Thunder"
            supports: [Elemental Armament I]
      - name: "22-35"
        skills:
          - gem: "Poisonburst Arrow"
            supports: [Bursting Plague, Multishot II]
          - gem: "Toxic Growth"
            supports: [Concentrated Area, Deadly Poison I]
          - gem: "Vine Arrow"
            supports: [Prolonged Duration II, Overabundance II]
          - gem: "Gas Arrow"
            supports: [Persistent Ground I, Encroaching Ground]
          - gem: "Despair"
            supports: [Heightened Curse, Focused Curse]
          - gem: "Herald of Plague"
          - gem: "Wind Dancer"
            supports: [Surprise Attack, Maim]
          - gem: "Withering Presence"
            supports: [Prolonged Duration II]
      - name: "35+"
        skills:
          - gem: "Poisonburst Arrow"
            supports: [Bursting Plague, Multishot II, Deadly Poison II]
          - gem: "Toxic Growth"
            supports: [Concentrated Area, Deadly Poison I, Long Fuse I]
          - gem: "Vine Arrow"
            supports: [Prolonged Duration II, Overabundance II]
          - gem: "Gas Arrow"
            supports: [Persistent Ground I, Encroaching Ground]
          - gem: "Despair"
            supports: [Heightened Curse, Focused Curse]
          - gem: "Herald of Plague"
          - gem: "Wind Dancer"
            supports: [Surprise Attack, Maim]
          - gem: "Withering Presence"
            supports: [Prolonged Duration II]
      - name: "Early Maps"
        skills:
          - gem: "Poisonburst Arrow"
            supports: [Deadly Poison II, Bursting Plague, Multishot II, Volt]
          - gem: "Toxic Growth"
            supports: [Arakaali's Lust, Long Fuse II, Deadly Poison II, Concentrated Area]
          - gem: "Vine Arrow"
            supports: [Prolonged Duration II, Overabundance II, Magnified Area II, Swift Affliction II]
          - gem: "Gas Arrow"
            supports: [Persistent Ground II, Encroaching Ground, Deadly Poison II, Prolonged Duration II]
          - gem: "Despair"
            supports: [Heightened Curse, Chaos Mastery, Ritualistic Curse, Focused Curse]
          - gem: "Ghost Dance"
            supports: [Uhtred's Omen, Cooldown Recovery II]
          - gem: "Wind Dancer"
            supports: [Blinding Potency, Maim, Life Leech III]
          - gem: "Herald of Plague"
            supports: [Chaos Mastery, Clarity II]
          - gem: "Withering Presence"
            supports: [Prolonged Duration II, Chaos Mastery]
          - gem: "Acidic Concoction"
            supports: [Persistent Ground II, Encroaching Ground, Deadly Poison II, Prolonged Duration II]
    rotations:
      - name: "Single Target"
        steps:
          - gem: "Vine Arrow"
            label: "Pre-emptive"
          - gem: "Despair"
            label: "On Spawn"
          - gem: "Gas Arrow"
            label: "Maintain"
          - gem: "Toxic Growth"
            label: "Spam"
      - name: "Clear"
        steps:
          - gem: "Poisonburst Arrow"
          - gem: "Toxic Growth"
            label: "On tanky rares"
rotations:
  - name: "Single Target"
    steps:
      - gem: "Vine Arrow"
        label: "Pre-emptive"
      - gem: "Despair"
        label: "On Spawn"
      - gem: "Gas Arrow"
        label: "Maintain"
      - gem: "Toxic Growth"
        label: "Spam"
  - name: "Clear"
    steps:
      - gem: "Poisonburst Arrow"
      - gem: "Toxic Growth"
        label: "On tanky rares"
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: mana
  kaimana: defences
gear:
  weapon:
    unique: "Slivertongue"
    runes: ["2× Lesser Iron Rune: 14% increased Physical Damage"]
  offhand:
    base: Visceral Quiver
    mods: [Adds Physical Damage to Attacks, Adds Fire Damage to Attacks, Adds Lightning Damage to Attacks, Adds Cold Damage to Attacks, Increased Damage with Bow Skills, Attack Critical Hit Chance]
  helmet:
    base: Freebooter Cap
    mods: [Evasion Rating, +Maximum Life, Elemental Resistances]
    runes: ["Desert Rune: +14% to Fire Resistance"]
  body:
    base: Hardleather Coat
    mods: [Evasion Rating, Elemental Resistances, +Maximum Life]
    runes: ["Desert Rune: +14% to Fire Resistance", "Glacial Rune: +14% to Cold Resistance"]
  gloves:
    unique: "Plaguefinger"
    runes: ["Greater Body Rune: +75 to maximum Life"]
  boots:
    base: Embroidered Boots
    mods: [Movement Speed, Evasion Rating, +Maximum Life, Elemental Resistances]
    runes: ["Lesser Glacial Rune: +10% to Cold Resistance"]
  amulet:
    base: Jade Amulet
    mods: [+Spirit, +Dexterity, +Maximum Life, Elemental Resistances]
  ring1:
    base: Amethyst Ring
    mods: [Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, +Maximum Life, Chaos Resistance, Elemental Resistances]
  ring2:
    base: Amethyst Ring
    mods: [Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Chaos Resistance, +Maximum Life, Elemental Resistances]
  belt:
    base: Heavy Belt
    mods: [+Strength, +Maximum Life, Mana Flask Recovery, Elemental Resistances]
gearStages:
  campaign:
    weapon:
      base: Cultist Bow
      mods: [Adds Physical Damage, Increased Physical Damage, Adds Cold Damage, Adds Fire Damage, Adds Lightning Damage, Increased Attack Speed]
      runes: ["2× Lesser Iron Rune: 14% increased Physical Damage"]
    offhand:
      base: Broadhead Quiver
      mods: [Adds Physical Damage to Attacks, Adds Cold Damage to Attacks, Adds Fire Damage to Attacks, Adds Lightning Damage to Attacks, Elemental Resistances, +Dexterity]
    helmet:
      base: Freebooter Cap
      mods: [Evasion Rating, +Maximum Life]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    body:
      base: Hardleather Coat
      mods: [Elemental Resistances, Evasion Rating, +Maximum Life]
      runes: ["Desert Rune: +14% to Fire Resistance", "Glacial Rune: +14% to Cold Resistance"]
    gloves:
      unique: "Plaguefinger"
      runes: ["Greater Body Rune: +75 to maximum Life"]
    boots:
      base: Embroidered Boots
      mods: [Movement Speed, Elemental Resistances, Evasion Rating, +Maximum Life]
      runes: ["Lesser Glacial Rune: +10% to Cold Resistance"]
    amulet:
      base: Jade Amulet
      mods: [+Level of all Projectile Skills, +Maximum Life, Elemental Resistances]
    ring1:
      base: Prismatic Ring
      mods: [Adds Physical Damage to Attacks, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Elemental Resistances, +Maximum Life]
    ring2:
      base: Prismatic Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life]
    belt:
      base: Heavy Belt
      mods: [+Strength, +Maximum Life]
  mapping:
    weapon:
      unique: "Slivertongue"
      runes: ["2× Lesser Iron Rune: 14% increased Physical Damage"]
    offhand:
      base: Visceral Quiver
      mods: [Adds Physical Damage to Attacks, Adds Fire Damage to Attacks, Adds Lightning Damage to Attacks, Adds Cold Damage to Attacks, Increased Damage with Bow Skills, Attack Critical Hit Chance]
    helmet:
      base: Freebooter Cap
      mods: [Evasion Rating, +Maximum Life, Elemental Resistances]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    body:
      base: Hardleather Coat
      mods: [Evasion Rating, Elemental Resistances, +Maximum Life]
      runes: ["Desert Rune: +14% to Fire Resistance", "Glacial Rune: +14% to Cold Resistance"]
    gloves:
      unique: "Plaguefinger"
      runes: ["Greater Body Rune: +75 to maximum Life"]
    boots:
      base: Embroidered Boots
      mods: [Movement Speed, Evasion Rating, +Maximum Life, Elemental Resistances]
      runes: ["Lesser Glacial Rune: +10% to Cold Resistance"]
    amulet:
      base: Jade Amulet
      mods: [+Spirit, +Dexterity, +Maximum Life, Elemental Resistances]
    ring1:
      base: Amethyst Ring
      mods: [Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, +Maximum Life, Chaos Resistance, Elemental Resistances]
    ring2:
      base: Amethyst Ring
      mods: [Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Chaos Resistance, +Maximum Life, Elemental Resistances]
    belt:
      base: Heavy Belt
      mods: [+Strength, +Maximum Life, Mana Flask Recovery, Elemental Resistances]
  endgame:
    weapon:
      unique: "Voltaxic Rift"
      runes: ["Idol of Thruldana: Poisons you inflict deal Damage 10% slower, Targets can be affected by +1 of your Poisons at the same time", "Fenumus' Rune of Agony: Gain 13% of Damage as Extra Chaos Damage"]
    offhand:
      base: Visceral Quiver
      mods: [Adds Lightning Damage to Attacks, Attack Critical Hit Chance, Critical Damage Bonus, Increased Damage with Bow Skills, +Level of all Projectile Skills]
    helmet:
      base: Ancestral Tiara
      mods: [Critical Hit Chance, Energy Shield, +Maximum Life, Elemental Resistances]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    body:
      base: Falconer's Jacket
      mods: [Evasion and Energy Shield, Evasion Rating, Energy Shield, +Maximum Life, Elemental Resistances]
      runes: ["Craiceann's Rune of Recovery: 30% increased Energy Shield Recharge Rate", "Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Vaal Gloves
      mods: [Energy Shield, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, +Dexterity, Critical Damage Bonus, Increased Effect of Socketed Items]
      runes: ["Courtesan Mannan's Rune of Cruelty: 20% increased Magnitude of Damaging Ailments you inflict", "Fenumus' Rune of Draining: 20% increased Withered Magnitude"]
    boots:
      base: Quickslip Shoes
      mods: [Movement Speed, Evasion and Energy Shield, Evasion Rating, Energy Shield, Increased Effect of Socketed Items, Elemental Resistances]
      runes: ["Farrul's Rune of Grace: 8% increased Deflection Rating while moving", "Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Lapis Amulet
      mods: [+Spirit, +Level of all Projectile Skills, Critical Damage Bonus, Energy Shield, Elemental Resistances]
    ring1:
      base: Amethyst Ring
      mods: [Adds Lightning Damage to Attacks, Elemental Resistances, Chaos Resistance, +Dexterity, +Maximum Life]
    ring2:
      base: Amethyst Ring
      mods: [Adds Lightning Damage to Attacks, Elemental Resistances, Chaos Resistance, +Dexterity, +Maximum Life]
    belt:
      unique: "Darkness Enthroned"
      runes: ["Courtesan Mannan's Rune of Cruelty", "Fenumus' Rune of Draining"]
  minmax:
    weapon:
      base: Fanatic Bow
      mods: [Increased Physical Damage, Adds Physical Damage, Critical Hit Chance, Chance to Fire Additional Projectiles, Increased Attack Speed]
      runes: ["Countess Seske's Rune of Archery: Bow Attacks fire an additional Arrow", "Idol of Thruldana: Poisons you inflict deal Damage 10% slower, Targets can be affected by +1 of your Poisons at the same time"]
    offhand:
      base: Visceral Quiver
      mods: [Adds Physical Damage to Attacks, Attack Critical Hit Chance, Critical Damage Bonus, Increased Damage with Bow Skills, +Level of all Projectile Skills]
    helmet:
      base: Ancestral Tiara
      mods: [Critical Hit Chance, Energy Shield, +Maximum Life, Elemental Resistances]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    body:
      base: Falconer's Jacket
      mods: [Evasion and Energy Shield, Evasion Rating, Energy Shield, +Maximum Life, Elemental Resistances]
      runes: ["Craiceann's Rune of Recovery: 30% increased Energy Shield Recharge Rate", "Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Vaal Gloves
      mods: [Adds Physical Damage to Attacks, Energy Shield, +Dexterity, Critical Damage Bonus, Increased Effect of Socketed Items, Elemental Resistances]
      runes: ["Courtesan Mannan's Rune of Cruelty: 20% increased Magnitude of Damaging Ailments you inflict", "Fenumus' Rune of Draining: 20% increased Withered Magnitude"]
    boots:
      base: Quickslip Shoes
      mods: [Evasion and Energy Shield, Evasion Rating, Energy Shield, Movement Speed, Increased Effect of Socketed Items, Elemental Resistances]
      runes: ["Farrul's Rune of Grace: 8% increased Deflection Rating while moving", "Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Lapis Amulet
      mods: [+Spirit, +Level of all Projectile Skills, Critical Damage Bonus, Energy Shield, Elemental Resistances]
    ring1:
      base: Amethyst Ring
      mods: [Adds Physical Damage to Attacks, Elemental Resistances, Chaos Resistance, +Dexterity, +Maximum Life]
    ring2:
      base: Amethyst Ring
      mods: [Adds Physical Damage to Attacks, Elemental Resistances, Chaos Resistance, +Dexterity, +Maximum Life]
    belt:
      unique: "Ryslatha's Coil"
passives:
  attribute: str
  path:
    - "Honed Instincts"
    - "Vile Wounds"
    - "Blinding Strike"
    - "Stacking Toxins"
    - "Lasting Toxins"
    - "Crippling Toxins"
    - "Clean Shot"
    - "Low Tolerance"
    - "Escalating Toxins"
    - "Building Toxins"
    - "Chakra of Impact"
    - "Material Solidification"
    - "Escape Velocity"
    - "Moment of Truth"
    - "Crashing Wave"
    - "Killer Instinct"
    - "Honed Blade"
    - "Leeching Toxins"
    - "Beastial Skin"
    - "Cooked"
    - "Tenfold Attacks"
    - "Preemptive Strike"
    - "Enhanced Reflexes"
    - "Toxic Tolerance"
    - "Flow Like Water"
    - "Mindful Awareness"
    - "Step Like Mist"
  ascendancy: [Overwhelming Toxicity, Relentless Pursuit, Running Assault, Brew Concoction]
farming:
  clear: 3
  single: 2
  tank: 1
  speed: 3
  style: ranged
  traits: [evasion, dot]
---
## How It Works

[[Poisonburst Arrow]] fires projectiles that explode and poison everything nearby; Bursting Plague also explodes for part of the enemy's maximum life, and [[Herald of Plague]] passes your poisons on to nearby enemies, so ailments cascade through packs. Patch 1.0.1 helps here: the herald now spreads poison to 3 to 5 enemies at gem levels 8 to 20, instead of one. On bosses, [[Toxic Growth]] spawns pustules that [[Gas Arrow]] or Poisonburst Arrow poison until they explode, [[Vine Arrow]] adds a slowing plant whose chaos damage scales when poisoned, and [[Despair]] lowers chaos resistance.

The Pathfinder's Overwhelming Toxicity doubles your maximum poisons on any target; its 35% less poison duration is offset by Toxic Growth applying many stacks at once. Brew Concoction gives you [[Acidic Concoction]], which replaces Gas Arrow to pop the pustules. Relentless Pursuit grants immunity to all slows, and Running Assault halves the movement penalty while using skills and prevents heavy stuns while sprinting.

Defences come from evasion on item bases and [[Wind Dancer]] (more evasion, and it blinds enemies through Gale Force when you are hit), hybrid evasion and energy shield bases, and [[Ghost Dance]] for recovery. [[Withering Presence]] withers nearby enemies.

## Leveling

Start with a [[Lightning Rod]] into [[Lightning Arrow]] combo, with [[Frost Bomb]] for Exposure on tougher enemies; [[Stormcaller Arrow]] gets strong once you have Herald of Thunder. After your first Trial of the Sekhemas, take Overwhelming Toxicity and swap to Gas Arrow: respec the tree and find a bow with high physical damage, since other damage types do not add to poison magnitude unless you use Plaguefinger. Scattershot applies several poisons at once, and Toxic Growth detonates enemies already inside a gas cloud. Gas Arrow costs a lot of mana, so use the best mana flask you can find. Poisonburst Arrow takes over for clear once your bow and quiver are good enough. [[Slivertongue]] can be equipped from level 39 and carries you for a while.

Vendor regex for useful bases (sockets, movement speed, physical and flat damage, + Projectile levels, attack speed): `"ts: S|\d+% i.+mov|d Ph|ds .+Da|ll P|k Sp"`.

## Playstyle

**Mapping.** Poisonburst Arrow into packs; Herald of Plague and Bursting Plague carry poison from normal monsters to magic and rare ones.

**Bossing.** Fire Vine Arrow before the boss spawns, apply Despair once it is active (pre-cast it on bosses with delayed spawns), then Toxic Growth and pop the pustules with Poisonburst Arrow or Gas Arrow. Extra arrows overlap gas clouds to stack poisons, letting you spam Toxic Growth on the area.

## Endgame Progression

**Maps.** The reference setup is evasion based and uses two uniques: [[Slivertongue]] for the bow and [[Plaguefinger]] for the gloves. Plaguefinger lets elemental damage add to your poisons, which makes bows, rings and quivers much easier to find. Until you own it, look for physical and chaos damage only.

**Hybrid Voltaxic.** Move to evasion and energy shield bases, and to a pure energy shield helmet once you take Subterfuge Mask. [[Voltaxic Rift]] lets chaos damage shock and makes added lightning damage useful on the rest of the gear. The source guide calls a well-rolled one the strongest bow until an expensive physical one.

**Hybrid Phys.** A rare bow with high physical damage and critical chance, which makes your increased critical chance notables much more effective. A Visceral Quiver adds critical chance, and [[Cadiro's Gambit]] is good value until you can afford a great rare quiver. With [[Rigwald's Ferocity]], lock your weapon to the off-hand set and put Poisonburst Arrow on weapon set 2 in the gem panel. Headhunter is the best mapping belt, otherwise [[Ryslatha's Coil]].

**Jewels.** Roughly by priority: increased damage with bows, global physical damage, evasion, mana on kill, projectile and attack damage, ailment and poison magnitude, quiver bonuses, movement speed, poison duration, attack speed and energy shield. The same stats are good on a Time-Lost Emerald covering many nodes. Jewels like Against the Darkness can add a lot if you build the tree around them.

## Gear Priorities

The bow and quiver are most of your power: physical damage, critical chance and attack speed on the bow, flat damage and + Projectile levels on the quiver. Then evasion and energy shield, and mana on kill.

## FAQ

**Which damage scales my poison?** Poison is based on the hit, so anything that makes the hit bigger counts. Bonuses to chaos damage do not help a poison that comes from a physical hit, even though poison deals chaos damage over time.

**How do I fix mana?** A good mana flask, at least one Sapphire with Recover 2% of Mana on Kill, and mana gained per enemy killed on the bow or quiver.

**How do I get tankier?** Life sources are limited, so hybrid evasion and energy shield bases do most of the work for your maximum hit. Wind Dancer adds evasion, and Ghost Dance restores energy shield when a hit lands.
