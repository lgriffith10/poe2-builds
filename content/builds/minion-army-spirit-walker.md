---
title: Minion Army Spirit Walker
class: Huntress
ascendancy: Spirit Walker
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Minion Army Spirit Walker Build Guide"
  author: "helmbreaker (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/minion-army-spirit-walker-build-guide
  updated: 2026-12-23
summary: "Huntress minion commander combining Spirit Walker's Wild Protector with a tamed unique boss and a few skeletons, becoming very tanky after Chaos Inoculation."
tags: [minion, companion, energy shield, league starter]
damage: Physical
playstyle: Minions
difficulty: easy
budget: medium
tiers:
  starter: S
  endgame: A
  bossing: A
tierChanges:
  starter: up
pros:
  - "Very high damage"
  - "Few buttons once the army is up"
  - "Tanky with Chaos Inoculation"
  - "Switches to minions early, in Act 2"
cons:
  - "Not everyone enjoys minion builds"
  - "Levels without minions in Act 1 and early Act 2"
  - "Needs specific tamed companions"
skills:
  - gem: "Tame Beast"
    supports: [Rapid Attacks II, Feeding Frenzy II, Rage III, Tangmazu's Thurible, Minion Mastery]
    note: "Supports of the main companion (Mighty Silverfist, then Zekoa). The Haste Aura beast takes the same ones with Minion Splash II"
  - gem: "Wild Protector"
    supports: [Feeding Frenzy II, Loyalty, Minion Splash II, Hulking Minions, Rage III]
    note: "Permanent companion from your first ascendancy"
  - gem: "Pain Offering"
    supports: [Danse Macabre, Prolonged Duration II, Sacrificial Offering, Meat Shield II, Magnified Area II]
    note: "Cast it on a Skeletal Warrior: more damage and attack speed for companions"
  - gem: "Sniper's Mark"
    supports: [Mark for Death II, Eternal Mark, Charged Mark, Second Wind III, Cooldown Recovery II]
    note: "Shocks the target and breaks its armour faster"
  - gem: "Despair"
    supports: [Heightened Curse, Cursed Ground, Efficiency II, Prolonged Duration II, Magnified Area II]
    note: "Curse; stronger with Evergrasping Ring"
  - gem: "Skeletal Warrior"
    supports: [Last Gasp, Deathmarch, Meat Shield II, Maim]
    note: "Bodies in front and target for Pain Offering"
  - gem: "Skeletal Cleric"
    supports: [Meat Shield II, Rapid Casting II, Deathmarch, Last Gasp, Prolonged Duration II]
    note: "Heals the army and strengthens Muster"
  - gem: "Ghost Dance"
    supports: [Cooldown Recovery II]
    note: "Energy shield recovery"
  - gem: "Convalescence"
    supports: [Second Wind II, Cooldown Recovery II, Prolonged Duration II, Rapid Casting II]
    note: "Replaces Ravenous Swarm once you take Chaos Inoculation"
  - gem: "Wind Dancer"
    supports: [Surprise Attack, Maim, Magnified Area II]
    note: "Extra defence from early maps on"
leveling:
  - name: "Campaign Crossbow"
    steps:
      - name: "Act 1 Spear start"
        skills:
          - gem: "Whirling Slash"
          - gem: "Twister"
      - name: "Act 1 Crossbow step 1"
        skills:
          - gem: "Crossbow Shot"
            supports: [Multishot I]
          - gem: "Explosive Grenade"
            supports: [Elemental Armament I]
          - gem: "Permafrost Bolts"
            supports: [Ice Bite I, Elemental Armament I]
          - gem: "Flash Grenade"
            supports: [Lightning Attunement]
      - name: "Act 1 Crossbow step 2"
        skills:
          - gem: "Crossbow Shot"
            supports: [Multishot I, Lightning Attunement]
          - gem: "Explosive Grenade"
            supports: [Elemental Armament I, Magnified Area I]
          - gem: "Permafrost Bolts"
            supports: [Ice Bite I, Elemental Armament I]
          - gem: "Flash Grenade"
            supports: [Lightning Attunement, Elemental Armament I]
          - gem: "War Banner"
            supports: [Prolonged Duration I]
      - name: "Act 2 & New Support"
        skills:
          - gem: "Crossbow Shot"
            supports: [Multishot I, Lightning Attunement]
          - gem: "Explosive Grenade"
            supports: [Elemental Armament I, Short Fuse I]
          - gem: "Permafrost Bolts"
            supports: [Ice Bite I, Elemental Armament I]
          - gem: "Flash Grenade"
            supports: [Lightning Attunement, Elemental Armament I]
          - gem: "War Banner"
            supports: [Prolonged Duration I]
          - gem: "Freezing Mark"
    rotations:
      - name: "Spear Twister"
        steps:
          - gem: "Whirling Slash"
            count: 3
            label: "3x Slash & Twister"
          - gem: "Twister"
      - name: "Bossing"
        steps:
          - gem: "War Banner"
            label: "Pre-use"
          - gem: "Flash Grenade"
            label: "On cooldown"
          - gem: "Explosive Grenade"
            label: "On cooldown"
          - gem: "Crossbow Shot"
            label: "Highest single target DPS"
          - gem: "Explosive Grenade"
            label: "On cooldown"
          - gem: "Flash Grenade"
            label: "On cooldown"
      - name: "Clearing"
        steps:
          - gem: "Permafrost Bolts"
            label: "Clearing"
          - gem: "Flash Grenade"
          - gem: "Explosive Grenade"
          - gem: "Crossbow Shot"
  - name: "Campaign Minions (level 22)"
    steps:
      - name: "Act 2 & Bear Ascendancy"
        skills:
          - gem: "Wild Protector"
            supports: [Minion Splash I, Lightning Attunement]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp]
          - gem: "Pain Offering"
            supports: [Meat Shield I, Danse Macabre]
          - gem: "Skeletal Sniper"
            supports: [Last Gasp]
          - gem: "Ravenous Swarm"
            supports: [Brutality II, Overabundance I, Rapid Attacks I]
          - gem: "Freezing Mark"
            supports: [Mark for Death I]
      - name: "Act 2 Chaos DMG Notable"
        skills:
          - gem: "Wild Protector"
            supports: [Minion Splash I, Lightning Attunement]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Meat Shield I]
          - gem: "Pain Offering"
            supports: [Meat Shield I, Danse Macabre, Prolonged Duration I]
          - gem: "Skeletal Sniper"
            supports: [Last Gasp, Maim]
          - gem: "Ravenous Swarm"
            supports: [Brutality II, Overabundance I, Rapid Attacks I]
          - gem: "Freezing Mark"
            supports: [Mark for Death I]
          - gem: "Despair"
      - name: "Act 3 & Before Monkey"
        skills:
          - gem: "Wild Protector"
            supports: [Minion Splash I, Lightning Attunement, Feeding Frenzy I]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Meat Shield I]
          - gem: "Pain Offering"
            supports: [Meat Shield I, Danse Macabre, Prolonged Duration I]
          - gem: "Skeletal Sniper"
            supports: [Last Gasp, Maim]
          - gem: "Ravenous Swarm"
            supports: [Brutality II, Overabundance I, Rapid Attacks I]
          - gem: "Freezing Mark"
            supports: [Mark for Death I]
          - gem: "Despair"
      - name: "Act 3 & 2nd Ascendancy"
        skills:
          - gem: "Wild Protector"
            supports: [Minion Splash I, Feeding Frenzy I, Brutality II]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Meat Shield I]
          - gem: "Pain Offering"
            supports: [Meat Shield I, Danse Macabre, Prolonged Duration II]
          - gem: "Skeletal Sniper"
            supports: [Last Gasp, Maim]
          - gem: "Ravenous Swarm"
            supports: [Brutality II, Overabundance I, Rapid Attacks I]
          - gem: "Freezing Mark"
            supports: [Mark for Death I]
          - gem: "Despair"
            supports: [Cursed Ground, Efficiency I]
          - gem: "Wolf Pack"
            supports: [Loyalty, Last Gasp, Deathmarch]
      - name: "Act 4 New Supports"
        skills:
          - gem: "Wild Protector"
            supports: [Minion Splash I, Brutality II, Feeding Frenzy I]
          - gem: "Wolf Pack"
            supports: [Loyalty, Last Gasp, Feeding Frenzy I]
          - gem: "Pain Offering"
            supports: [Meat Shield II, Danse Macabre, Prolonged Duration II]
          - gem: "Ravenous Swarm"
            supports: [Brutality II, Rapid Attacks II, Overabundance I]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Meat Shield II, Deathmarch]
          - gem: "Skeletal Sniper"
            supports: [Last Gasp, Maim, Chain II]
          - gem: "Freezing Mark"
            supports: [Mark for Death II, Prolonged Duration I]
          - gem: "Despair"
            supports: [Cursed Ground, Efficiency II, Prolonged Duration I]
      - name: "Act 5 - 6"
        skills:
          - gem: "Wild Protector"
            supports: [Feeding Frenzy I, Minion Splash II, Rage III, Hulking Minions]
          - gem: "Wolf Pack"
            supports: [Loyalty, Last Gasp, Feeding Frenzy I, Rage III]
          - gem: "Pain Offering"
            supports: [Meat Shield II, Danse Macabre, Prolonged Duration II, Elemental Army]
          - gem: "Sniper's Mark"
            supports: [Mark for Death II, Eternal Mark, Charged Mark, Second Wind II]
          - gem: "Ravenous Swarm"
            supports: [Brutality II, Rage III, Rapid Attacks II, Overabundance I]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Meat Shield II, Deathmarch]
          - gem: "Despair"
            supports: [Heightened Curse, Cursed Ground, Efficiency II]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Meat Shield II, Rapid Casting II]
      - name: "Early Maps"
        skills:
          - gem: "Wild Protector"
            supports: [Feeding Frenzy I, Loyalty, Hulking Minions, Minion Splash II, Rage III]
          - gem: "Pain Offering"
            supports: [Elemental Army, Meat Shield II, Danse Macabre, Prolonged Duration II]
          - gem: "Sniper's Mark"
            supports: [Mark for Death II, Eternal Mark, Charged Mark, Second Wind III]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Deathmarch, Meat Shield II]
          - gem: "Despair"
            supports: [Heightened Curse, Cursed Ground, Efficiency II, Prolonged Duration II]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Meat Shield II, Rapid Casting II, Deathmarch]
          - gem: "Ghost Dance"
            supports: [Cooldown Recovery II]
          - gem: "Wind Dancer"
            supports: [Surprise Attack, Maim, Magnified Area II]
          - gem: "Ravenous Swarm"
            supports: [Rage III, Brutality II, Rapid Attacks II, Overabundance I]
    rotations:
      - name: "Wild Protector & Minions"
        steps:
          - gem: "Pain Offering"
            label: "Buff"
          - gem: "Despair"
            label: "Debuff"
          - gem: "Freezing Mark"
            label: "Debuff"
rotations:
  - name: "Wild Protector & Minions"
    steps:
      - gem: "Pain Offering"
        label: "Buff"
      - gem: "Sniper's Mark"
        label: "Shock"
      - gem: "Despair"
        label: "Debuff"
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: dexterity
  tasalio: intelligence
  ngamahu: strength
  justice: mana
  kaimana: defences
gear:
  weapon:
    unique: "Tyranny's Grip"
    runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
  offhand:
    base: Rattling Sceptre
    mods: [+Level of all Minion Skills, Increased Allies in presence Damage, Allies in Presence gain Added Physical Damage, Allies in Presence Attack Speed, Presence Area, Critical Damage Bonus]
    runes: ["Hawk Idol: Companions have 12% increased Attack Speed"]
  helmet:
    base: Kamasan Tiara
    mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
    runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills"]
  body:
    base: Sleek Jacket
    mods: [Evasion and Energy Shield, Energy Shield, Evasion Rating, +Spirit, Elemental Resistances, +Intelligence]
    runes: ["2× Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
  gloves:
    base: Vaal Gloves
    mods: [Energy Shield, Elemental Resistances, +Attributes]
    runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
  boots:
    base: Luxurious Slippers
    mods: [Movement Speed, Energy Shield, Elemental Resistances]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
  amulet:
    base: Amber Amulet
    mods: [+Level of all Minion Skills, +Spirit, Energy Shield, Elemental Resistances, +Attributes]
  ring1:
    base: Topaz Ring
    mods: [Increased Minion Damage, Minion Attack and Cast Speed, Critical Damage Bonus, Elemental Resistances, +Attributes]
  ring2:
    unique: "Evergrasping Ring"
  belt:
    base: Heavy Belt
    mods: [Elemental Resistances, +Strength, Armour, Minion Melee Splash, Archon of Undeath on Offering]
gearStages:
  campaign:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, Allies in Presence gain Added Lightning Damage, Allies in Presence gain Added Physical Damage, Allies in Presence gain Added Cold Damage, Allies in Presence gain Added Fire Damage]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Emblem Crest Shield
      mods: [+Maximum Life, Block Chance, Elemental Resistances, Chaos Resistance]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    helmet:
      base: Brimmed Helm
      mods: [+Level of all Minion Skills, Elemental Resistances, +Maximum Life, Energy Shield, +Intelligence]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    body:
      unique: "Enfolding Dawn"
      runes: ["Glacial Rune: +14% to Cold Resistance", "Storm Rune: +14% to Lightning Resistance"]
    gloves:
      base: Rope Cuffs
      mods: [Elemental Resistances, +Maximum Life, Energy Shield, +Attributes, Chaos Resistance]
      runes: ["Storm Rune: +14% to Lightning Resistance"]
    boots:
      base: Steelpoint Shoes
      mods: [Movement Speed, +Maximum Life, Elemental Resistances]
      runes: ["Greater Desert Rune: +18% to Fire Resistance"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, Elemental Resistances, +Maximum Life, Chaos Resistance, +Attributes]
    ring1:
      base: Sapphire Ring
      mods: [Elemental Resistances, +Maximum Life, Chaos Resistance, +Attributes]
    ring2:
      base: Ruby Ring
      mods: [Elemental Resistances, +Maximum Life, Chaos Resistance, +Attributes]
    belt:
      base: Fine Belt
      mods: [Elemental Resistances, +Maximum Life, Chaos Resistance, +Strength]
    weapon2:
      unique: Trenchtimbre
    offhand2:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, Allies in Presence gain Added Lightning Damage, Allies in Presence Attack Speed]
  mapping:
    weapon:
      unique: "Tyranny's Grip"
      runes: ["Greater Iron Rune: 18% increased Physical Damage"]
    offhand:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, Allies in Presence Attack Speed, Allies in Presence gain Added Physical Damage, Critical Damage Bonus, +Spirit]
      runes: ["Hawk Idol: Companions have 12% increased Attack Speed"]
    helmet:
      base: Kamasan Tiara
      mods: [+Level of all Minion Skills, Elemental Resistances, Energy Shield, +Maximum Life, +Intelligence]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    body:
      base: Sleek Jacket
      mods: [Evasion and Energy Shield, Energy Shield, Evasion Rating, +Spirit, Elemental Resistances, +Intelligence]
      runes: ["2× Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Vaal Wraps
      mods: [Energy Shield, Elemental Resistances, +Maximum Life, +Attributes]
      runes: ["Greater Desert Rune: +18% to Fire Resistance"]
    boots:
      base: Luxurious Slippers
      mods: [Movement Speed, Energy Shield, Elemental Resistances, +Intelligence]
      runes: ["Greater Glacial Rune: +18% to Cold Resistance"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, Elemental Resistances, Energy Shield, +Maximum Life, +Attributes]
    ring1:
      base: Sapphire Ring
      mods: [+Maximum Life, Elemental Resistances, +Attributes]
    ring2:
      base: Topaz Ring
      mods: [+Maximum Life, Elemental Resistances, +Attributes]
    belt:
      base: Fine Belt
      mods: [Elemental Resistances, +Strength, +Maximum Life, Armour, Minion Melee Splash]
  endgame:
    weapon:
      unique: "Trenchtimbre"
      runes: ["2× Greater Rune of Leadership: Minions Gain 10% of their Physical Damage as Extra Lightning Damage"]
    offhand:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, Allies in Presence gain Added Physical Damage, Allies in Presence Attack Speed, Presence Area, Critical Damage Bonus]
      runes: ["Hawk Idol: Companions have 12% increased Attack Speed"]
    helmet:
      base: Kamasan Tiara
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills"]
    body:
      base: Sleek Jacket
      mods: [Evasion and Energy Shield, Energy Shield, Evasion Rating, +Spirit, Deflection, Elemental Resistances]
      runes: ["Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield", "Craiceann's Rune of Warding: 50% reduced effect of Curses on you"]
    gloves:
      base: Vaal Wraps
      mods: [Energy Shield, Elemental Resistances, +Attributes]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      base: Sekhema Sandals
      mods: [Movement Speed, Energy Shield, Elemental Resistances]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, Elemental Resistances, Energy Shield, +Attributes]
    ring1:
      base: Topaz Ring
      mods: [Increased Minion Damage, Minion Attack and Cast Speed, Critical Damage Bonus, Elemental Resistances, +Attributes]
    ring2:
      base: Topaz Ring
      mods: [Fire Resistance, Increased Minion Damage, Minion Attack and Cast Speed, Critical Damage Bonus]
    belt:
      base: Heavy Belt
      mods: [Minion Melee Splash, Elemental Resistances, Archon of Undeath on Offering, +Strength, Armour, Minion Movement Speed]
  minmax:
    weapon:
      unique: "Trenchtimbre"
      runes: ["3× Greater Rune of Leadership: Minions Gain 10% of their Physical Damage as Extra Lightning Damage"]
    offhand:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, Allies in Presence Attack Speed, Presence Area, +Spirit, Allies in Presence gain Added Physical Damage]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage", "Hawk Idol: Companions have 12% increased Attack Speed"]
    helmet:
      base: Ancestral Tiara
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
      runes: ["Legacy of Keeper of the Arc", "Raven-Touched Shard"]
    body:
      base: Falconer's Jacket
      mods: [Evasion and Energy Shield, Energy Shield, Deflection, Elemental Resistances, +Spirit, +Intelligence]
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Serle's Triumph: +1 Suffix Modifier allowed", "Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Vaal Gloves
      mods: [Energy Shield, Elemental Resistances, +Attributes]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      base: Daggerfoot Shoes
      mods: [Movement Speed, Energy Shield, Elemental Resistances, +Attributes]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed", "Soul Core of Topotante: 25% reduced Effect of Non-Damaging Ailments on you"]
    amulet:
      base: Distorted Amulet
      mods: [+Level of all Minion Skills, +Spirit, Energy Shield, +Attributes, Elemental Resistances]
    ring1:
      unique: "Kalandra's Touch"
    ring2:
      base: Ruby Ring
      mods: [Increased Minion Damage, Minion Attack and Cast Speed, Critical Damage Bonus, Minion Elemental Resistances, Elemental Resistances]
    belt:
      base: Heavy Belt
      mods: [+Level of all Minion Skills, Minion Melee Splash, Elemental Resistances, Archon of Undeath on Offering, Armour, Minion Life]
passives:
  attribute: str
  path:
    - "Blur"
    - "Bond of the Cat"
    - "Bond of the Wolf"
    - "Bond of the Ape"
    - "Bond of the Mamba"
    - "Inspiring Ally"
    - "Easy Going"
    - "Unspoken Bond"
    - "Long Distance Relationship"
    - "Trusted Kinship"
    - "Sturdy Ally"
    - "Captivating Companionship"
    - "Emergency Aid"
    - "Enhanced Reflexes"
    - "Beastial Skin"
    - "Escape Strategy"
    - "Careful Consideration"
    - "Spectral Ward"
    - "First Principle of the Hollow"
    - "First Teachings of the Keeper"
    - "The Hollowkeeper"
    - "Escape Velocity"
    - "The Wild Cat"
    - "The Soul Meridian"
    - "Chaos Inoculation"
    - "Shimmering Mirage"
    - "Abasement"
  ascendancy: [Wild Protector, The Natural Order, The Mórrigan's Balance]
farming:
  clear: 2
  single: 3
  tank: 3
  speed: 1
  style: minion
  traits: [es, ci]
---
## How It Works

Spirit Walker's [[Wild Protector]] and the notable The Natural Order put the damage in the hands of your companions. The first one carries the campaign. The second lets [[Tame Beast]] capture unique beast bosses, and The Mórrigan's Balance then gives every companion attack damage equal to 60% of your main hand weapon's damage. A few skeletons ([[Skeletal Warrior]], [[Skeletal Cleric]]) block enemies, heal and serve as targets for [[Pain Offering]]. [[Despair]] and [[Sniper's Mark]] weaken bosses.

## Leveling

The first two or three levels use [[Whirling Slash]] and [[Twister]]: cast [[Twister]] while you stand inside the whirlwind. Loot a Makeshift Crossbow or buy one from Renly as soon as you can, then switch to grenades. [[Explosive Grenade]] gives wide fire damage, [[Flash Grenade]] with [[Lightning Attunement]] kills weak groups and stuns, [[Permafrost Bolts]] clear packs, and [[War Banner]] is a big boost on bosses.

Around level 22, right after your first ascendancy in Act 2, respec everything into minions (about 7,000 gold). Drop the grenades, get [[Wild Protector]], [[Ravenous Swarm]], [[Pain Offering]], [[Freezing Mark]] and as many [[Skeletal Sniper]]s as your Spirit allows. In Acts 5 and 6, trade the Snipers for [[Skeletal Cleric]]s, and [[Freezing Mark]] for [[Sniper's Mark]] once you have [[Charged Mark]].

## Playstyle

Cast [[Pain Offering]] on a [[Skeletal Warrior]] to speed up your companions, then put [[Sniper's Mark]] and [[Despair]] on rares and bosses. The companions do the rest.

## Companions

Your strongest damage dealer is a beast you capture with [[Tame Beast]]: bring it low, use the skill on it, and it becomes a "Companion" gem that keeps the beast's rare modifiers. Turn your own minions off first, or they will kill it.

**Main companion.** With The Natural Order (second ascendancy), the Easy Going notable and the Trusted Kinship keystone, tame the **Mighty Silverfist** in the **Jungle Ruins** (Act 3). In maps, replace it with **Zekoa, the Headcrusher** (Rupture and Riverside maps).

**Getting a strong Zekoa.** Use three or four different rare tablets with "Unique Monsters have 1 additional Rare Modifier" on the map: Zekoa then has at least three modifiers. Enraged and Extra Crits are the best, then Extra Physical Damage Aura, then Hasted and extra Fire, Cold, Lightning or Chaos damage. Vaal City maps take four rare tablets: combine that modifier with one that guarantees a unique Vaal boss, and look for the **Croilla Sergeant**, the same boss type.

**Second companion.** During the campaign, [[Wolf Pack]] is the simple choice. In early maps, go to the "Troubled Camp" in the **Infested Barrens**: one or two rare beasts spawn near the checkpoint. Use "Respawn at checkpoint" to reroll them until one has **Haste Aura** (not "Hasted"). A melee beast that moves fast is best. In the late setup, [[Wolf Pack]] comes back for clear speed: 9 or 10 wolves with [[Tecrod's Revenge]].

Gemcutter's Prisms on both Companion gems lower the Spirit they reserve. The [[Wild Protector]]'s support sockets come with your level: four at level 65, the last one at level 90.

## Defences

Energy shield and evasion on the body armour, energy shield on the rest. [[Ghost Dance]] and [[Wind Dancer]] arrive in early maps. [[Loyalty]] on the [[Wild Protector]] and Captivating Companionship reduce the damage you take. Around level 92, with about 3,500 energy shield, take Chaos Inoculation and replace [[Ravenous Swarm]] with [[Convalescence]].

## Endgame Progression

**Early maps.** The Mórrigan's Balance needs a weapon with high physical damage: get a Runemastered [[Tyranny's Grip]] (buy one, or Runemaster it twice with Verisium Ore at Dannig's bench in Kingsmarch) and put a Greater Iron Rune in it. Instill Armed Force or Essence Infusion on the amulet. Fluxes (Blazing, Chilling, Crackling, Void) turn one resistance into another to balance them.

**Mid (Chaos Inoculation).** A two-socket Runemastered [[Tyranny's Grip]] with 195 to 200% increased physical damage, one [[Evergrasping Ring]] and one ring with minion modifiers, a Falconer's or Sleek Jacket, and Warlord Leader on the amulet. With spare Spirit, support the main companion with [[Tangmazu's Thurible]].

**Late.**

- Get a belt with "Minions' Strikes have Melee Splash", then replace [[Minion Splash II]] with [[Rapid Attacks II]].
- [[Pale Sovereign's Demand]] with Greater Leadership Affinity is the big upgrade. It needs seven items with a Minion modifier: sceptre, helmet, amulet, two rings, belt and Trenchtimbre. Your minions then gain Gigantic, Last Gasp and other bonuses. Its smaller affinities are optional.
- Move to a Runeforged +2 [[Trenchtimbre]] with two Greater Runes of Leadership.
- [[Lavianga's Spirits]], [[The Fall of the Axe]] instead of a Stone Charm, Cadigan's Epiphany in the gloves and a Craiceann's Rune of Warding in the body armour.
- Intelligence gems can stay at level 18 to lower attribute requirements.

**Min-max.**

- Either a Spirit sceptre with a body armour carrying three defensive prefixes (the source guide's choice, more expensive), or a Spirit body armour with a sceptre rolling high physical damage (more damage).
- A three-socket Runeforged +2 [[Trenchtimbre]], or a much more expensive high damage spear.
- Blood of Rage and Warlord Berserker, one on the amulet and one on the helmet with a Raven-Touched Shard, feed Rage to the army each time you drink a [[Blood of the Warrior]] flask. [[Rage III]] can then go. Never drink it at full Rage: it does not trigger.
- [[Uul-Netol's Embrace]] goes on [[Wolf Pack]] for mapping and on the boss companion for pinnacle fights.

## Gear Priorities

+Level of all Minion Skills on the sceptre, helmet and amulet comes first, then energy shield, evasion on the body armour, and resistances. Flat damage for allies on the sceptre also helps the [[Wild Protector]] a lot. On jewels, look for maximum energy shield, presence area, minion attack and cast speed, and companion or minion damage. [[Enfolding Dawn]] is the useful campaign unique, with [[Soul Mantle]] as the safer option at level 36.

## FAQ

**I die too often, what should I check?** Keep elemental resistances at 75% and chaos resistance at +60% or more (ignore it once you have Chaos Inoculation), and wear the bases with the most energy shield.

**Why Wild Protector as the first ascendancy rather than The Natural Order?** The [[Wild Protector]] clears much faster and is much tankier than the Crowbell or Rathbreaker bosses you could tame early: their skills slow their clear and they die easily.

**Is the Haste Aura companion mandatory?** No. It is the better second companion but can take a while to find; during the campaign, [[Wolf Pack]] avoids that time sink.

**How many minions of each type?** It depends on your Spirit. In Act 2: 0-4 Skeletal Warriors, 1-5 Skeletal Snipers, [[Ravenous Swarm]] and the Wild Protector. In Acts 3-4: 0-3 Warriors, 1-3 Snipers, the swarm, the Silverfist and Wolf Pack or the Haste Aura beast. In Acts 5-6, 1-4 Clerics replace the Snipers. In maps: 0-2 Warriors, the Wild Protector, the tamed boss, the Haste Aura beast and 1-3 Clerics. The late setup swaps the Haste Aura beast for Wolf Pack.

**What should I avoid with Chaos Inoculation?** Any modifier saying "Damage taken bypasses Energy Shield", such as the Heavy Buffer notable. Also never use a mana flask with "Removes 15% of Mana Recovered from Life when used".
