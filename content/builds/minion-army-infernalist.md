---
title: Minion Army Infernalist
class: Witch
ascendancy: Infernalist
author: Exile Codex
updated: 2026-11-08
patch: "0.5.5"
source:
  title: "Minion Army Infernalist Build Guide"
  author: "helmbreaker (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/minion-army-infernalist-build-guide
  updated: 2026-10-31
summary: "Witch summoner who adds Infernalist's hellhound to a skeleton army, with spectres doing the heavy lifting from the end of Act 3."
tags: [minion, spectre, energy shield, league starter]
damage: Physical / Fire
playstyle: Minions
difficulty: easy
budget: low
tiers:
  starter: C
  endgame: B
  bossing: A
pros:
  - "Minions from the first zone of the campaign"
  - "Loyal Hellhound adds a strong permanent minion"
  - "No unique required"
cons:
  - "Many minion gems to level"
  - "Vaal Guard spectres make the screen very busy"
  - "Weaker endgame clear than the other minion guides"
skills:
  - gem: "Skeletal Warrior"
    supports: [Last Gasp, Sacrificial Lamb I, Essence Harvest, Deathmarch, Amanamu's Tithe]
  - gem: "Summon Infernal Hound"
    supports: [Romira's Requital, Tecrod's Revenge, Muster, Feeding Frenzy II, Rapid Attacks II]
  - gem: "Skeletal Sniper"
    supports: [Last Gasp, Maim, Chain III, Essence Harvest, Culling Strike II]
  - gem: "Pain Offering"
    supports: [Danse Macabre, Sacrificial Offering, Brutus' Brain, Prolonged Duration II, Magnified Area II]
  - gem: "Skeletal Cleric"
    supports: [Rapid Casting II, Last Gasp, Meat Shield II, Essence Harvest, Deathmarch]
  - gem: "Skeletal Storm Mage"
    supports: [Shock, Muster, Overamplification, Feeding Frenzy II, Esh's Radiance]
  - gem: "Skeletal Brute"
    supports: [Master's Will, Prolonged Duration II, Last Gasp, Efficiency II, Magnified Area II]
  - gem: "Despair"
    supports: [Cursed Ground, Heightened Curse, Efficiency II, Prolonged Duration II, Ritualistic Curse]
  - gem: "Convalescence"
    supports: [Cooldown Recovery II, Prolonged Duration II, Rapid Casting II, Uhtred's Constellation, Upwelling I]
  - gem: "Refutation"
    supports: [Cooldown Recovery II, Prolonged Duration II, Rapid Casting II, Mobility, Efficiency II]
gemPriority:
  skills:
    - label: "First"
      gems: [Skeletal Sniper]
    - label: ""
      gems: [Volcano, Contagion, Frost Bomb]
    - label: ""
      gems: [Elemental Weakness]
    - label: ""
      gems: [Pain Offering]
    - label: "(Swap after you have enough spirit to summon at least 4-5)"
      gems: [Skeletal Arsonist]
    - label: "Act 4 (Use one or two)"
      gems: [Skeletal Cleric]
  spirit:
    - label: "ACT I (The King in The Mist)"
      gems: [Raging Spirits]
    - label: "ACT II (Golden Tomb)"
      gems: [Raging Spirits]
    - label: "ACT III (The Azak Bog Witch)"
      gems: [Raging Spirits]
  supports:
    - label: "Act 1"
      gems: [Multishot I, Fire Attunement, Ignite I, Unleash, Last Gasp, Arcane Surge, Brutality I]
    - label: "Act 2"
      gems: [Minion Splash I, Multishot II, Last Gasp, Loyalty, Efficiency I, Potent Exposure, Brutality II]
    - label: "Act 3"
      gems: [Feeding Frenzy I, Cursed Ground, Meat Shield II, Rapid Casting I, Sacrificial Lamb I, Meat Shield I]
    - label: "Act 4"
      gems: [Danse Macabre, Muster, Feeding Frenzy II, Fire Exposure, Heightened Curse, Rapid Attacks II, Rapid Casting II, Meat Shield II]
    - label: "Interludes"
      gems: [Minion Splash II, Rage III, Pure Brutality]
leveling:
  - name: "Campaign"
    steps:
      - name: "Act 1 - Step 1"
        skills:
          - gem: "Unearth"
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Fire Attunement]
          - gem: "Volcano"
            supports: [Ignite I]
          - gem: "Skeletal Warrior"
          - gem: "Contagion"
      - name: "Act 1 - Step 2"
        skills:
          - gem: "Unearth"
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Fire Attunement]
          - gem: "Volcano"
            supports: [Ignite I]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp]
          - gem: "Contagion"
            supports: [Unleash]
          - gem: "Frost Bomb"
      - name: "Act 1 - Step 3"
        skills:
          - gem: "Unearth"
            supports: [Brutality I]
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Last Gasp]
          - gem: "Volcano"
            supports: [Ignite I, Arcane Surge]
          - gem: "Skeletal Warrior"
          - gem: "Frost Bomb"
          - gem: "Raging Spirits"
            supports: [Fire Attunement, Last Gasp]
      - name: "Act 2 & New Supports"
        skills:
          - gem: "Unearth"
            supports: [Brutality II]
          - gem: "Skeletal Sniper"
            supports: [Multishot II, Last Gasp, Fire Attunement]
          - gem: "Volcano"
            supports: [Ignite I, Arcane Surge]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp]
          - gem: "Frost Bomb"
            supports: [Potent Exposure]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Fire Attunement]
          - gem: "Elemental Weakness"
            supports: [Efficiency I]
          - gem: "Summon Infernal Hound"
            supports: [Last Gasp, Loyalty]
      - name: "Act 3 & New Supports"
        skills:
          - gem: "Unearth"
            supports: [Brutality II, Feeding Frenzy I]
          - gem: "Skeletal Sniper"
            supports: [Last Gasp, Multishot II, Feeding Frenzy I]
          - gem: "Volcano"
            supports: [Arcane Surge, Rapid Casting I]
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I, Last Gasp]
          - gem: "Frost Bomb"
            supports: [Potent Exposure]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Feeding Frenzy I]
          - gem: "Pain Offering"
            supports: [Meat Shield II]
          - gem: "Elemental Weakness"
            supports: [Efficiency I, Cursed Ground]
          - gem: "Summon Infernal Hound"
            supports: [Loyalty, Last Gasp, Meat Shield I]
      - name: "Act 4 & Vaal Guard"
        skills:
          - gem: "Unearth"
            supports: [Muster, Feeding Frenzy II, Pure Brutality]
          - gem: "Volcano"
            supports: [Arcane Surge, Rapid Casting I]
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I, Last Gasp, Meat Shield II]
          - gem: "Frost Bomb"
            supports: [Potent Exposure]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Feeding Frenzy II, Minion Splash II]
          - gem: "Pain Offering"
            supports: [Meat Shield II, Elemental Army, Danse Macabre]
          - gem: "Elemental Weakness"
            supports: [Cursed Ground, Efficiency II, Heightened Curse]
          - gem: "Summon Infernal Hound"
            supports: [Loyalty, Last Gasp, Meat Shield II, Fire Exposure]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Rapid Casting II, Meat Shield II]
    rotations:
      - name: "Act 1 Step 1 & 2"
        steps:
          - gem: "Volcano"
            label: "Command skill combo"
          - gem: "Skeletal Sniper"
          - gem: "Contagion"
            label: "Aoe Dmg"
          - gem: "Unearth"
            label: "Corpses"
          - gem: "Frost Bomb"
            label: "Bosses/rares"
      - name: "Act 1 Step 3"
        steps:
          - gem: "Volcano"
            label: "Command skill combo"
          - gem: "Skeletal Sniper"
          - gem: "Volcano"
            label: "Raging Spirits"
          - gem: "Unearth"
            label: "Corpses"
          - gem: "Frost Bomb"
            label: "Bosses/rares"
      - name: "Act 2 & 3"
        steps:
          - gem: "Volcano"
            label: "Command skill combo"
          - gem: "Skeletal Sniper"
          - gem: "Volcano"
            label: "Raging Spirits"
          - gem: "Elemental Weakness"
            label: "Bosses/Rares"
          - gem: "Pain Offering"
          - gem: "Frost Bomb"
          - gem: "Unearth"
            label: "Corpses"
      - name: "Act 4 & Interludes"
        steps:
          - gem: "Volcano"
            count: 2
            label: "Raging Spirits"
          - gem: "Pain Offering"
            label: "Bosses/Rares"
          - gem: "Frost Bomb"
          - gem: "Elemental Weakness"
          - gem: "Unearth"
            label: "Corpses"
  - name: "Campaign Snipers"
    steps:
      - name: "Act 1 - Step 1"
        skills:
          - gem: "Unearth"
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Fire Attunement]
          - gem: "Volcano"
            supports: [Ignite I]
          - gem: "Skeletal Warrior"
          - gem: "Contagion"
      - name: "Act 1 - Step 2"
        skills:
          - gem: "Unearth"
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Fire Attunement]
          - gem: "Volcano"
            supports: [Ignite I]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp]
          - gem: "Contagion"
            supports: [Unleash]
          - gem: "Frost Bomb"
      - name: "Act 1 - Step 3"
        skills:
          - gem: "Unearth"
            supports: [Brutality I]
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Last Gasp]
          - gem: "Volcano"
            supports: [Ignite I, Arcane Surge]
          - gem: "Skeletal Warrior"
          - gem: "Frost Bomb"
          - gem: "Raging Spirits"
            supports: [Fire Attunement, Last Gasp]
      - name: "Act 2 & New Supports"
        skills:
          - gem: "Unearth"
            supports: [Brutality II]
          - gem: "Skeletal Sniper"
            supports: [Multishot II, Last Gasp, Fire Attunement]
          - gem: "Volcano"
            supports: [Ignite I, Arcane Surge]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp]
          - gem: "Frost Bomb"
            supports: [Potent Exposure]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Fire Attunement]
          - gem: "Elemental Weakness"
            supports: [Efficiency I]
          - gem: "Summon Infernal Hound"
            supports: [Last Gasp, Loyalty]
      - name: "Act 3 & New Supports"
        skills:
          - gem: "Unearth"
            supports: [Brutality II, Feeding Frenzy I]
          - gem: "Skeletal Sniper"
            supports: [Last Gasp, Multishot II, Feeding Frenzy I]
          - gem: "Volcano"
            supports: [Arcane Surge, Rapid Casting I]
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I, Last Gasp]
          - gem: "Frost Bomb"
            supports: [Potent Exposure]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Feeding Frenzy I]
          - gem: "Pain Offering"
            supports: [Meat Shield II, Danse Macabre]
          - gem: "Elemental Weakness"
            supports: [Efficiency I, Cursed Ground]
          - gem: "Summon Infernal Hound"
            supports: [Loyalty, Last Gasp, Meat Shield II]
      - name: "Act 4 & Interludes"
        skills:
          - gem: "Unearth"
            supports: [Muster, Feeding Frenzy II, Pure Brutality]
          - gem: "Skeletal Sniper"
            supports: [Multishot II, Last Gasp, Feeding Frenzy II, Muster]
          - gem: "Volcano"
            supports: [Arcane Surge, Rapid Casting I]
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I, Last Gasp, Meat Shield II]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Feeding Frenzy II, Minion Splash II]
          - gem: "Frost Bomb"
            supports: [Potent Exposure]
          - gem: "Pain Offering"
            supports: [Meat Shield II, Elemental Army, Danse Macabre]
          - gem: "Elemental Weakness"
            supports: [Cursed Ground, Efficiency II, Heightened Curse]
          - gem: "Summon Infernal Hound"
            supports: [Loyalty, Last Gasp, Meat Shield II, Fire Exposure]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Rapid Casting II, Meat Shield II]
      - name: "Early Maps"
        skills:
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I, Last Gasp, Essence Harvest, Deathmarch]
          - gem: "Summon Infernal Hound"
            supports: [Loyalty, Last Gasp, Meat Shield II, Elemental Army]
          - gem: "Sniper's Mark"
            supports: [Mark for Death II, Charged Mark, Eternal Mark, Armour Demolisher II]
          - gem: "Pain Offering"
            supports: [Danse Macabre, Meat Shield II, Efficiency II, Elemental Army]
          - gem: "Skeletal Reaver"
            supports: [Last Gasp, Muster, Feeding Frenzy II, Pure Brutality, Minion Splash II]
          - gem: "Skeletal Cleric"
            supports: [Rapid Casting II, Last Gasp, Meat Shield II, Essence Harvest]
          - gem: "Skeletal Storm Mage"
            supports: [Shock, Muster, Feeding Frenzy II, Overamplification]
          - gem: "Skeletal Sniper"
            supports: [Last Gasp, Muster, Feeding Frenzy II, Rapid Attacks II]
          - gem: "Unearth"
            supports: [Muster, Feeding Frenzy II, Pure Brutality, Minion Splash II]
          - gem: "Refutation"
            supports: [Cooldown Recovery II, Prolonged Duration II, Rapid Casting II, Mobility]
    rotations:
      - name: "Act 1 Step 1 & 2"
        steps:
          - gem: "Volcano"
            label: "Command skill combo"
          - gem: "Skeletal Sniper"
          - gem: "Contagion"
            label: "Aoe Dmg"
          - gem: "Unearth"
            label: "Corpses"
          - gem: "Frost Bomb"
            label: "Bosses/rares"
      - name: "Act 1 Step 3"
        steps:
          - gem: "Volcano"
            label: "Command skill combo"
          - gem: "Skeletal Sniper"
          - gem: "Volcano"
            label: "Raging Spirits"
          - gem: "Unearth"
            label: "Corpses"
          - gem: "Frost Bomb"
            label: "Bosses/rares"
      - name: "Act 2 & 3"
        steps:
          - gem: "Volcano"
            label: "Command skill combo"
          - gem: "Skeletal Sniper"
          - gem: "Volcano"
            label: "Raging Spirits"
          - gem: "Elemental Weakness"
            label: "Bosses/Rares"
          - gem: "Pain Offering"
          - gem: "Frost Bomb"
          - gem: "Unearth"
            label: "Corpses"
      - name: "Act 4 & Interludes"
        steps:
          - gem: "Volcano"
            count: 2
            label: "Raging Spirits"
          - gem: "Pain Offering"
            label: "Bosses/Rares"
          - gem: "Frost Bomb"
          - gem: "Elemental Weakness"
          - gem: "Unearth"
            label: "Corpses"
rotations:
  - name: "Early Vaal Guard"
    steps:
      - gem: "Pain Offering"
        label: "Bosses/Rares"
      - gem: "Sniper's Mark"
      - gem: "Unearth"
        label: "Corpses"
      - gem: "Refutation"
        label: "Defensive skill"
campaignChoices:
  relics: charges
  venom: mana
  tawhoa: dexterity
  tasalio: intelligence
  ngamahu: strength
  justice: life
  kaimana: defences
gear:
  weapon:
    base: Rattling Sceptre
    mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage, Allies in Presence gain Added Physical Damage, Allies in Presence gain Added Lightning Damage]
    runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
  offhand:
    base: Sacred Focus
    mods: [+Spirit, Elemental Resistances, +Dexterity]
    runes: ["Perfect Iron Rune: 20% increased Physical Damage", "Soul Core of Tacati: 25% increased Magnitude of Poison you inflict"]
  helmet:
    base: Kamasan Tiara
    mods: [+Level of all Minion Skills, Elemental Resistances, Energy Shield, +Maximum Life, +Intelligence]
    runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
  body:
    base: Sacramental Robe
    mods: [+Spirit, Energy Shield, Elemental Resistances, +Intelligence]
    runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "2× Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield"]
  gloves:
    base: Runeforged Vaal Gloves
    mods: [Elemental Resistances, Energy Shield, +Maximum Life, +Attributes]
    runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
  boots:
    unique: "Bones of Ullr"
    runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
  amulet:
    base: Amber Amulet
    mods: [+Level of all Minion Skills, +Spirit, Energy Shield, Elemental Resistances, Chaos Resistance, +Attributes]
  ring1:
    base: Topaz Ring
    mods: [Increased Minion Damage, Elemental Resistances, +Maximum Life]
  ring2:
    unique: "Evergrasping Ring"
  belt:
    base: Heavy Belt
    mods: [Elemental Resistances, +Maximum Life, +Strength, Minion Area of Effect]
  weapon2:
    base: Rattling Sceptre
    mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage, Allies in Presence Attack Speed]
    runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
  offhand2:
    unique: Prism Guardian
gearStages:
  campaign:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage, Allies in Presence Attack Speed]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Emblem Crest Shield
      mods: [+Maximum Life, Elemental Resistances, Chaos Resistance, Block Chance, +Attributes]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    helmet:
      base: Twig Circlet
      mods: [+Level of all Minion Skills, Elemental Resistances, +Maximum Life, Energy Shield, +Intelligence]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    body:
      unique: "Enfolding Dawn"
      runes: ["Glacial Rune: +14% to Cold Resistance", "Storm Rune: +14% to Lightning Resistance"]
    gloves:
      base: Torn Gloves
      mods: [Elemental Resistances, +Maximum Life, Chaos Resistance, +Attributes, Energy Shield]
      runes: ["Storm Rune: +14% to Lightning Resistance"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Lesser Desert Rune: +10% to Fire Resistance"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, Elemental Resistances, Energy Shield, +Maximum Life, +Attributes]
    ring1:
      base: Sapphire Ring
      mods: [+Maximum Life, Elemental Resistances, +Attributes, Chaos Resistance, Mana Regeneration]
    ring2:
      base: Ruby Ring
      mods: [+Maximum Life, Elemental Resistances, +Attributes, Chaos Resistance, Mana Regeneration]
    belt:
      base: Rawhide Belt
      mods: [Elemental Resistances, +Maximum Life, +Strength, +Maximum Mana, Chaos Resistance]
    weapon2:
      unique: Trenchtimbre
      runes: ["Lesser Resolve Rune: +6 to Intelligence"]
    offhand2:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, +Spirit, Allies in Presence Attack Speed, Allies in Presence gain Added Lightning Damage]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
  mapping:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, +Spirit, Allies in Presence Attack Speed, Allies in Presence gain Added Physical Damage, Elemental Resistances]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Painted Crest Shield
      mods: [Block Chance, +Maximum Life, Chaos Resistance, Elemental Resistances, +Attributes]
      runes: ["Greater Glacial Rune: +18% to Cold Resistance"]
    helmet:
      base: Kamasan Tiara
      mods: [+Level of all Minion Skills, +Maximum Life, Elemental Resistances, Energy Shield, Chaos Resistance, +Intelligence]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    body:
      unique: "Enfolding Dawn"
      runes: ["Greater Desert Rune: +18% to Fire Resistance", "Greater Glacial Rune: +18% to Cold Resistance"]
    gloves:
      base: Vaal Gloves
      mods: [Elemental Resistances, Energy Shield, +Maximum Life, +Attributes, Chaos Resistance]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, Energy Shield, Elemental Resistances, +Attributes, Chaos Resistance]
    ring1:
      base: Sapphire Ring
      mods: [Elemental Resistances, +Maximum Life, +Attributes, Chaos Resistance]
    ring2:
      base: Topaz Ring
      mods: [Lightning Resistance, +Maximum Life, Chaos Resistance, +Attributes]
    belt:
      base: Fine Belt
      mods: [+Maximum Life, Elemental Resistances, Chaos Resistance, +Strength]
    weapon2:
      unique: Trenchtimbre
    offhand2:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Allies in Presence Attack Speed, +Spirit]
  endgame:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage, Allies in Presence gain Added Physical Damage, Allies in Presence gain Added Lightning Damage]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Sacred Focus
      mods: [+Spirit, Elemental Resistances, +Dexterity]
      runes: ["Soul Core of Tacati: 25% increased Magnitude of Poison you inflict"]
    helmet:
      base: Kamasan Tiara
      mods: [+Level of all Minion Skills, Elemental Resistances, Energy Shield, +Maximum Life, +Intelligence]
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills"]
    body:
      base: Sacramental Robe
      mods: [+Spirit, Energy Shield, Elemental Resistances, +Intelligence]
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Runeforged Vaal Gloves
      mods: [Elemental Resistances, Energy Shield, +Maximum Life, +Attributes]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Amanamu's Gaze: 1% increased Movement Speed per 15 Spirit, up to a maximum of 40%, Other Modifiers to Movement Speed except for Sprinting do not apply", "Soul Core of Tacati: +13% to Chaos Resistance"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, Energy Shield, Elemental Resistances, Chaos Resistance, +Attributes]
    ring1:
      base: Topaz Ring
      mods: [Increased Minion Damage, Elemental Resistances, +Maximum Life]
    ring2:
      unique: "Evergrasping Ring"
    belt:
      base: Heavy Belt
      mods: [Elemental Resistances, +Maximum Life, +Strength, Minion Area of Effect]
    weapon2:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage, Allies in Presence Attack Speed]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand2:
      unique: Prism Guardian
  minmax:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage, Allies in Presence Attack Speed, Allies in Presence gain Added Physical Damage]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage", "Rabbit Idol: 15% increased Spirit"]
    offhand:
      base: Sacred Focus
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
      runes: ["Perfect Iron Rune: 20% increased Physical Damage", "Soul Core of Tacati: 25% increased Magnitude of Poison you inflict"]
    helmet:
      base: Ancestral Tiara
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Maximum Life]
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills", "Raven-Touched Shard"]
    body:
      base: Sacramental Robe
      mods: [+Spirit, Energy Shield, Elemental Resistances]
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "2× Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Runeforged Vaal Gloves
      mods: [Energy Shield, +Maximum Life, Elemental Resistances, +Intelligence]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Twisted Amulet
      mods: [+Level of all Minion Skills, +Spirit, Energy Shield, +All Attributes, Elemental Resistances]
    ring1:
      unique: "Kalandra's Touch"
    ring2:
      base: Topaz Ring
      mods: [Increased Minion Damage, +Maximum Life]
    belt:
      unique: "Mageblood"
    weapon2:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, +Spirit, +Maximum Mana, Allies in Presence Attack Speed]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand2:
      unique: Prism Guardian
passives:
  attribute: int
  path:
    - "Crystalline Flesh"
    - "Restless Dead"
    - "Growing Swarm"
    - "Lord of Horrors"
    - "Necrotised Flesh"
    - "Relentless Fallen"
    - "Profane Commander"
    - "Right Hand of Darkness"
    - "Pure Energy"
    - "Enhanced Barrier"
    - "Silent Guardian"
    - "Bringer of Order"
    - "Dampening Shield"
    - "Melding"
    - "Insightfulness"
    - "Dependable Ward"
    - "Entropic Incarnation"
    - "Vile Mending"
    - "Hallowed"
    - "Heavy Buffer"
    - "Mind Over Matter"
    - "Warding Fetish"
    - "Grip of Evil"
    - "Illuminated Crown"
  ascendancy: [Loyal Hellhound, Altered Flesh, Beidat's Will, Beidat's Hand]
farming:
  clear: 1
  single: 3
  tank: 2
  speed: 1
  style: minion
  traits: [es]
---

## How It Works

You play minions from the start. During the campaign, [[Volcano]] summons Raging Spirits, [[Skeletal Sniper]] gives a command skill that hits a wide area, and [[Unearth]] turns corpses into extra minions. [[Elemental Weakness]] and [[Frost Bomb]] make enemies take more damage.

At the end of Act 3 you can switch to Vaal Guard spectres for most of the damage; the source guide also keeps a [[Skeletal Sniper]] path for players who prefer a calmer screen. The Infernalist ascendancy brings Loyal Hellhound, a permanent fire minion that you call with [[Summon Infernal Hound]].

The rest of the army: [[Skeletal Warrior]] and [[Skeletal Brute]] in front, [[Skeletal Storm Mage]] for lightning damage and [[Skeletal Cleric]] to revive. [[Pain Offering]] buffs them and [[Despair]] weakens what they fight.

## Playstyle

**Clear.** Walk with the army and cast [[Unearth]] on corpses.

**Single target.** [[Pain Offering]] on rares and bosses, then mark the boss with [[Skeletal Sniper]]'s command. Use [[Refutation]] before a big hit.

## Defences

Energy shield and block, with [[Convalescence]] for recovery. The minions draw most of the attention.

## Endgame Progression

**Early maps.**
- Cap resistances and meet attribute requirements first, with + minion levels on sceptre, helmet and amulet, and increased Spirit or + Spirit on body armour, amulet and sceptre to summon more minions.
- A Rattling Sceptre is best, but any Shrine Sceptre works: it gives resistances and runs Upwelling II, Strong Hearted, Cool Headed and Vitality II without extra Spirit. Put a Primate Talisman in it.
- Energy shield on body armour, helmet, gloves and amulet, the helmet first. Energy shield recharge rate and faster start of recharge are good defensive modifiers.
- Runeforge Enfolding Dawn. Bones of Ullr for more minions (reservation efficiency first; the Verisium Anvil adds 5% movement speed).
- Instill Essence Infusion on the amulet. Talisman of Ralakesh in the helmet (Greater Iron Rune in a second socket). Fluxes balance resistances; once capped, Greater Iron Runes add energy shield and a Soul Core of Tacati helps chaos resistance.
- With Refutation, Runeforge one or two armour pieces for Ward, picking the base that loses the least energy shield.

**Mid (wasps).** A Sacramental or Vile Robe, Warlord Leader on the amulet, Prism Guardian, an Amanamu's Gaze in the boots at 360+ Spirit, and Idol of Egrin or Greater Iron Rune in a second helmet socket. One Evergrasping Ring for extra minion chaos damage if the rest of your gear covers resistances and attributes; Ventor's Gamble (Spirit) or a rare minion ring with resistances also work.

**Late.** A high energy shield focus with +2 minion levels, Cadigan's Epiphany in the gloves and a Craiceann's Rune of Warding in the body armour.

**Min-max (wasps).**
- A belt with "Minions' Strikes have Melee Splash" and +2 minion levels, or Mageblood (Quicksilver, Gold, Bismuth), is required. With Mageblood, swap Amanamu's Gaze for a Farrul's Rune of the Chase to get Quicksilver's movement speed, and put Minion Splash II on the spectres instead of Rapid Attacks II.
- Blood of Rage and The Soul Meridian are mandatory: anoint one on a Twisted or Distorted Amulet and get the other on a Megalomaniac. Right Hand of Darkness and Commanding Rage are also very useful.
- Instill Zarokh's Gift on the helmet with a Raven-Touched Shard. Replace the Evergrasping Ring with rings that add minion critical chance and critical damage bonus.

## Gear Priorities

+Level of all Minion Skills and spirit first. [[Bones of Ullr]] and an [[Evergrasping Ring]] are the source guide's endgame uniques, with [[Prism Guardian]] on the second weapon set.

## FAQ

**Which Vaal Guard should I bind as a spectre?** In Utzaal at the end of Act 3, three different monsters are all called Vaal Guard. Use [[Bind Spectre]] on the one that throws bombs (50 Spirit), not the melee one (50 Spirit) or the ranged one (60 Spirit). Their explosions can hurt performance; if they do, stay on [[Skeletal Arsonist]] or [[Skeletal Sniper]] with the same supports.

**How do I fix mana problems in the campaign?** Put [[Arcane Surge]] on [[Volcano]] and [[Efficiency I]] on [[Elemental Weakness]], and optionally another [[Efficiency I]] on [[Pain Offering]].

**I die too often, what should I check?** Cap your elemental resistances at 75%, aim for roughly 60% chaos resistance, and wear bases that give as much energy shield as possible.

**How do I get more support sockets for my Skeletal Warriors and Infernal Hound?** Skeletal Warriors from a Rattling Sceptre get sockets based on the skill level on the sceptre: level 20 [[Skeletal Warrior]] allows five supports, and a Perfect Jeweller's Orb on the sceptre adds more (not on corrupted or sanctified items). [[Summon Infernal Hound]] sockets follow your character level instead; the last one unlocks at level 90.

**How many of each minion should I summon?** It depends on your Spirit. Keep the two free [[Skeletal Warrior]]s from the sceptre (do not summon more), one or two [[Skeletal Cleric]]s and one [[Skeletal Storm Mage]], plus a few [[Skeletal Reaver]]s (more as you progress). Spend the rest on Vaal Guard spectres.

**What do I need before switching to Gargantuan Wasps?** The min-max setup asks for level 95 or higher and a rare belt with "Minions' Strikes have Melee Splash". The NPC can disenchant your Vaal Guard spectre gem into a clean [[Bind Spectre]] that keeps its level and sockets.
