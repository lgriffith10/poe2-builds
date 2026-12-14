---
title: Minion Army Acolyte of Chayula
class: Monk
ascendancy: Acolyte of Chayula
author: Exile Codex
updated: 2026-11-08
patch: "0.5.5"
source:
  title: "Minion Army Acolyte of Chayula Build Guide"
  author: "helmbreaker (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/minion-army-acolyte-of-chayula-build-guide
  updated: 2026-11-02
summary: "Monk minion commander that levels with a crossbow, then lets a skeleton army, Wolf Pack and spectres do the work behind a wall of energy shield and evasion."
tags: [minion, spectre, energy shield, evasion, league starter]
damage: Physical / Lightning
playstyle: Minions
difficulty: easy
budget: medium
tiers:
  starter: A
  endgame: A
  bossing: A
pros:
  - "Very safe: the army takes the hits while you stay back"
  - "Few buttons once the army is up"
  - "No unique required to get through the campaign"
cons:
  - "Plays as a crossbow and grenade build until the end of Act 3"
  - "Many minion gems to level and keep linked"
  - "Spectres change several times as you progress"
skills:
  - gem: "Pain Offering"
    supports: [Danse Macabre, Magnified Area II, Prolonged Duration II, Brutus' Brain, Sacrificial Offering]
  - gem: "Blasphemy"
    supports: [Despair, Ritualistic Curse, Magnified Area II, Hex Bloom, Heightened Curse]
  - gem: "Wolf Pack"
    supports: [Tecrod's Revenge, Romira's Requital, Muster, Feeding Frenzy II, Rage III]
  - gem: "Skeletal Storm Mage"
    supports: [Muster, Shock, Feeding Frenzy II, Overamplification, Lightning Attunement]
  - gem: "Skeletal Cleric"
    supports: [Last Gasp, Meat Shield II, Rapid Casting II, Essence Harvest, Prolonged Duration II]
  - gem: "Skeletal Warrior"
    supports: [Last Gasp, Sacrificial Lamb I, Blinding Potency, Essence Harvest, Deathmarch]
  - gem: "Into the Breach"
    supports: [Harmonic Remnants II, Remnant Potency III, Selfless Remnants, Khatal's Rejuvenation]
  - gem: "Refutation"
    supports: [Prolonged Duration II, Cooldown Recovery II, Rapid Casting II, Mobility, Efficiency II]
  - gem: "Convalescence"
    supports: [Prolonged Duration II, Cooldown Recovery II, Uhtred's Constellation, Rapid Casting II, Efficiency II]
  - gem: "Wardbound Minions"
    supports: [Efficiency II, Rapid Casting II, Mobility]
gemPriority:
  skills:
    - label: "First"
      gems: [Killing Palm]
    - label: ""
      gems: [Explosive Grenade, Flash Grenade, Frost Bomb]
    - label: "Cut one with a level 5 skill gem. Save it for later on."
      gems: [Flame Wall]
    - label: "Act 2"
      gems: [Elemental Weakness]
    - label: "Act 3"
      gems: [Bind Spectre, Despair, Pain Offering, Skeletal Storm Mage]
  spirit:
    - label: "ACT 1 (The King in The Mist)"
      gems: [War Banner]
    - label: "ACT 2 ( Golden Tomb)"
      gems: [War Banner]
    - label: "ACT 3 (The Azak Bog Witch)"
      gems: [Wolf Pack]
    - label: "Cut with an extra level +9 Spirit gem"
      gems: [Raging Spirits]
  supports:
    - label: "Act 1"
      gems: [Multishot I, Lightning Attunement, Elemental Armament I, Heightened Curse, Rapid Casting I]
    - label: "Act 2"
      gems: [Short Fuse I, Multishot II]
    - label: "ACT 1 & 2 Minion gems"
      gems: [Last Gasp, Loyalty, Selfless Remnants, Minion Splash I, Arcane Surge]
    - label: "Act 3"
      gems: [Cooldown Recovery I, Remnant Resonance, Harmonic Remnants II, Cursed Ground, Feeding Frenzy I, Muster]
    - label: "ACT 3 Minion gems"
      gems: [Last Gasp, Danse Macabre, Meat Shield II]
leveling:
  - name: "Campaign Crossbow"
    steps:
      - name: "Act 1 Quarterstaff start"
        skills:
          - gem: "Falling Thunder"
          - gem: "Quarterstaff Strike"
      - name: "Act 1 Crossbow step 1"
        skills:
          - gem: "Crossbow Shot"
          - gem: "Explosive Grenade"
            supports: [Multishot I, Elemental Armament I]
          - gem: "Frost Bomb"
          - gem: "Flash Grenade"
            supports: [Multishot I, Lightning Attunement]
      - name: "Act 1 Crossbow step 2"
        skills:
          - gem: "Crossbow Shot"
            supports: [Multishot I, Lightning Attunement]
          - gem: "Explosive Grenade"
            supports: [Multishot I, Elemental Armament I]
          - gem: "Frost Bomb"
            supports: [Rapid Casting I]
          - gem: "Flash Grenade"
            supports: [Multishot I, Lightning Attunement]
          - gem: "War Banner"
      - name: "Act 2 & New Support"
        skills:
          - gem: "Crossbow Shot"
            supports: [Multishot II, Lightning Attunement]
          - gem: "Explosive Grenade"
            supports: [Short Fuse I, Multishot II, Elemental Armament I]
          - gem: "Frost Bomb"
            supports: [Rapid Casting I]
          - gem: "Flash Grenade"
            supports: [Lightning Attunement, Multishot II]
          - gem: "War Banner"
      - name: "Act 2 & Asendancy"
        skills:
          - gem: "Crossbow Shot"
            supports: [Multishot II, Lightning Attunement]
          - gem: "Explosive Grenade"
            supports: [Short Fuse I, Multishot II, Elemental Armament I]
          - gem: "Frost Bomb"
            supports: [Rapid Casting I]
          - gem: "Flash Grenade"
            supports: [Lightning Attunement, Multishot II]
          - gem: "War Banner"
          - gem: "Into the Breach"
          - gem: "Elemental Weakness"
            supports: [Heightened Curse]
      - name: "Act 3"
        skills:
          - gem: "Crossbow Shot"
            supports: [Multishot II, Lightning Attunement]
          - gem: "Explosive Grenade"
            supports: [Short Fuse I, Multishot II, Cooldown Recovery I]
          - gem: "Frost Bomb"
            supports: [Rapid Casting I]
          - gem: "Flash Grenade"
            supports: [Lightning Attunement, Multishot II, Cooldown Recovery I]
          - gem: "Into the Breach"
            supports: [Remnant Resonance, Harmonic Remnants II]
          - gem: "Elemental Weakness"
            supports: [Heightened Curse, Cursed Ground]
          - gem: "Wolf Pack"
            supports: [Loyalty, Last Gasp]
    rotations:
      - name: "Quarterstaff"
        steps:
          - gem: "Falling Thunder"
            label: "Deal AoE and Single target dmg"
          - gem: "Quarterstaff Strike"
          - gem: "Killing Palm"
            label: "Finish off enemies"
      - name: "Bossing"
        steps:
          - gem: "Frost Bomb"
            label: "Pre-cast"
          - gem: "War Banner"
          - gem: "Explosive Grenade"
            label: "On cooldown"
          - gem: "Flash Grenade"
          - gem: "Crossbow Shot"
          - gem: "Elemental Weakness"
            label: "Act 2"
      - name: "Clearing"
        steps:
          - gem: "Flash Grenade"
          - gem: "Explosive Grenade"
          - gem: "Crossbow Shot"
  - name: "Campaign Minions (level 42)"
    steps:
      - name: "End of Act 3 swap"
        skills:
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Feeding Frenzy I]
          - gem: "Pain Offering"
            supports: [Meat Shield II, Danse Macabre]
          - gem: "Despair"
            supports: [Heightened Curse, Cursed Ground]
          - gem: "Wolf Pack"
            supports: [Last Gasp, Loyalty, Lightning Attunement]
          - gem: "Flame Wall"
            supports: [Arcane Surge, Rapid Casting I]
          - gem: "Frost Bomb"
            supports: [Cooldown Recovery I]
          - gem: "Skeletal Storm Mage"
            supports: [Lightning Attunement]
          - gem: "Into the Breach"
            supports: [Harmonic Remnants II, Remnant Resonance, Selfless Remnants]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Sacrificial Lamb I]
      - name: "Act 4 New Supports"
        skills:
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Feeding Frenzy I]
          - gem: "Pain Offering"
            supports: [Meat Shield II, Danse Macabre]
          - gem: "Despair"
            supports: [Heightened Curse, Cursed Ground, Efficiency II]
          - gem: "Wolf Pack"
            supports: [Last Gasp, Loyalty, Muster]
          - gem: "Flame Wall"
            supports: [Arcane Surge, Rapid Casting I, Mobility]
          - gem: "Frost Bomb"
            supports: [Cooldown Recovery I]
          - gem: "Skeletal Storm Mage"
            supports: [Lightning Attunement, Feeding Frenzy II, Muster]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Meat Shield II]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Sacrificial Lamb I]
          - gem: "Into the Breach"
            supports: [Harmonic Remnants II, Remnant Potency III, Selfless Remnants]
      - name: "Interludes"
        skills:
          - gem: "Skeletal Reaver"
            supports: [Muster, Feeding Frenzy II, Last Gasp, Rage III]
          - gem: "Raging Spirits"
            supports: [Muster, Minion Splash II, Feeding Frenzy II, Last Gasp]
          - gem: "Pain Offering"
            supports: [Meat Shield II, Danse Macabre, Elemental Army]
          - gem: "Despair"
            supports: [Heightened Curse, Cursed Ground, Efficiency II]
          - gem: "Wolf Pack"
            supports: [Last Gasp, Loyalty, Muster]
          - gem: "Flame Wall"
            supports: [Arcane Surge, Rapid Casting I, Mobility]
          - gem: "Skeletal Storm Mage"
            supports: [Muster, Shock, Feeding Frenzy II]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Meat Shield II, Rapid Casting II]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Sacrificial Lamb I, Meat Shield II]
          - gem: "Into the Breach"
            supports: [Harmonic Remnants II, Remnant Potency III, Selfless Remnants]
          - gem: "Refutation"
            supports: [Prolonged Duration II, Cooldown Recovery II]
      - name: "Early Maps"
        skills:
          - gem: "Skeletal Reaver"
            supports: [Muster, Feeding Frenzy II, Last Gasp, Rage III, Minion Splash II]
          - gem: "Raging Spirits"
            supports: [Muster, Minion Splash II, Feeding Frenzy II, Last Gasp]
          - gem: "Pain Offering"
            supports: [Meat Shield II, Danse Macabre, Magnified Area II, Prolonged Duration II]
          - gem: "Despair"
            supports: [Heightened Curse, Cursed Ground, Efficiency II, Prolonged Duration II]
          - gem: "Wolf Pack"
            supports: [Last Gasp, Loyalty, Muster, Feeding Frenzy II, Rage III]
          - gem: "Skeletal Storm Mage"
            supports: [Muster, Shock, Feeding Frenzy II, Overamplification]
          - gem: "Flame Wall"
            supports: [Arcane Surge, Rapid Casting II, Mobility]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Meat Shield II, Rapid Casting II, Prolonged Duration II]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp, Meat Shield II, Sacrificial Lamb I, Deathmarch]
          - gem: "Into the Breach"
            supports: [Harmonic Remnants II, Remnant Potency III, Selfless Remnants]
          - gem: "Refutation"
            supports: [Cooldown Recovery II, Prolonged Duration II, Rapid Casting II, Mobility]
    rotations:
      - name: "Minion setup"
        steps:
          - gem: "Flame Wall"
            label: "Raging Spirits"
          - gem: "Pain Offering"
            label: "Buff"
          - gem: "Despair"
            label: "Debuff"
          - gem: "Frost Bomb"
rotations:
  - name: "Minion setup"
    steps:
      - gem: "Flame Wall"
        label: "Raging Spirits"
      - gem: "Pain Offering"
        label: "Buff"
      - gem: "Despair"
        label: "Debuff"
      - gem: "Refutation"
        label: "Use on cooldown"
campaignChoices:
  relics: charges
  venom: mana
  tawhoa: dexterity
  tasalio: intelligence
  ngamahu: strength
  justice: life
  kaimana: defences
  maps: { justice: mana }
gear:
  weapon:
    base: Rattling Sceptre
    mods: [+Level of all Minion Skills, Increased Allies in presence Damage, +Spirit, Allies in Presence gain Added Fire Damage, Allies in Presence Attack Speed, Allies in Presence gain Added Cold Damage]
    runes: ["2× Primate Idol: Allies in your Presence deal 40% increased Damage"]
  offhand:
    base: Sacred Focus
    mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
    runes: ["2× Perfect Iron Rune: 20% increased Physical Damage"]
  helmet:
    unique: "Alpha's Howl"
    runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills", "Legacy of Greymake"]
  body:
    base: Sleek Jacket
    mods: [Evasion and Energy Shield, Energy Shield, Evasion Rating, +Spirit, Deflection, Elemental Resistances]
    runes: ["2× Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield"]
  gloves:
    base: Runeforged Elegant Wraps
    mods: [Evasion and Energy Shield, Energy Shield, Elemental Resistances, +Attributes, +Maximum Life]
    runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
  boots:
    unique: "Bones of Ullr"
    runes: ["Amanamu's Gaze: 1% increased Movement Speed per 15 Spirit, up to a maximum of 40%, Other Modifiers to Movement Speed except for Sprinting do not apply"]
  amulet:
    base: Amber Amulet
    mods: [+Level of all Minion Skills, +Spirit, Elemental Resistances, Energy Shield, +Attributes, +Maximum Life]
  ring1:
    base: Topaz Ring
    mods: [Increased Minion Damage, Elemental Resistances, +Attributes, +Maximum Life]
  ring2:
    base: Sapphire Ring
    mods: [Increased Minion Damage, Elemental Resistances, +Attributes, +Maximum Life]
  belt:
    base: Heavy Belt
    mods: [Minion Melee Splash, Elemental Resistances, +Strength, Minion Life]
  offhand2:
    unique: Prism Guardian
gearStages:
  campaign:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, +Spirit, Allies in Presence gain Added Fire Damage, Allies in Presence gain Added Cold Damage, Allies in Presence gain Added Lightning Damage]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Emblem Crest Shield
      mods: [+Maximum Life, Elemental Resistances, Block Chance]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    helmet:
      base: Runeforged Twig Circlet
      mods: [+Level of all Minion Skills, Elemental Resistances, +Maximum Life, +Attributes]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    body:
      unique: "Enfolding Dawn"
      runes: ["Glacial Rune: +14% to Cold Resistance", "Storm Rune: +14% to Lightning Resistance"]
    gloves:
      base: Runeforged Torn Gloves
      mods: [Elemental Resistances, +Maximum Life, +Attributes]
      runes: ["Storm Rune: +14% to Lightning Resistance"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Desert Rune: +14% to Fire Resistance"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, Elemental Resistances, +Maximum Life, +Attributes]
    ring1:
      base: Sapphire Ring
      mods: [Elemental Resistances, +Maximum Life, +Attributes]
    ring2:
      base: Ruby Ring
      mods: [Elemental Resistances, +Attributes, +Maximum Life]
    belt:
      base: Fine Belt
      mods: [Elemental Resistances, +Maximum Life, +Strength]
    weapon2:
      unique: Trenchtimbre
      runes: ["Lesser Resolve Rune: +6 to Intelligence"]
    offhand2:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, Allies in Presence gain Added Lightning Damage, Allies in Presence Attack Speed]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
  mapping:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, +Spirit, Allies in Presence gain Added Fire Damage, Allies in Presence Attack Speed, Allies in Presence gain Added Cold Damage]
      runes: ["Warding Rune of Bodyguards"]
    offhand:
      base: Runeforged Vaal Crest Shield
      mods: [Elemental Resistances, +Attributes, +Maximum Life, Block Chance]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    helmet:
      unique: "Alpha's Howl"
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills"]
    body:
      unique: "Enfolding Dawn"
      runes: ["Greater Desert Rune: +18% to Fire Resistance", "Greater Storm Rune: +18% to Lightning Resistance"]
    gloves:
      base: Vaal Gloves
      mods: [Elemental Resistances, Energy Shield, +Maximum Life, +Attributes]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Amanamu's Gaze: 1% increased Movement Speed per 15 Spirit, up to a maximum of 40%, Other Modifiers to Movement Speed except for Sprinting do not apply", "Soul Core of Tacati: +13% to Chaos Resistance"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, Elemental Resistances, Energy Shield, +Maximum Life, +Attributes]
    ring1:
      base: Sapphire Ring
      mods: [Elemental Resistances, +Maximum Life, Increased Minion Damage, +Attributes]
    ring2:
      base: Topaz Ring
      mods: [Elemental Resistances, +Maximum Life, Increased Minion Damage, +Attributes]
    belt:
      base: Fine Belt
      mods: [Elemental Resistances, +Strength, Minion Melee Splash, +Maximum Life, Armour]
    weapon2:
      unique: Trenchtimbre
      runes: ["Greater Rune of Leadership: Minions gain 10% of their Physical Damage as Extra Lightning Damage"]
    offhand2:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, Allies in Presence gain Added Physical Damage, Allies in Presence Attack Speed]
      runes: ["Hawk Idol: Companions have 12% increased Attack Speed"]
  endgame:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, +Spirit, Allies in Presence gain Added Fire Damage, Allies in Presence Attack Speed, Allies in Presence gain Added Cold Damage]
      runes: ["Warding Rune of Bodyguards"]
    offhand:
      base: Sacred Focus
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
      runes: ["Perfect Iron Rune: 20% increased Physical Damage"]
    helmet:
      unique: "Alpha's Howl"
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills"]
    body:
      base: Sleek Jacket
      mods: [Evasion and Energy Shield, Energy Shield, Evasion Rating, +Spirit, Deflection, Elemental Resistances]
      runes: ["2× Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Runeforged Elegant Wraps
      mods: [Evasion and Energy Shield, Energy Shield, Elemental Resistances, +Attributes, +Maximum Life]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Soul Core of Topotante: 25% reduced Effect of Non-Damaging Ailments on you", "Amanamu's Gaze: 1% increased Movement Speed per 15 Spirit, up to a maximum of 40%, Other Modifiers to Movement Speed except for Sprinting do not apply"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, Elemental Resistances, Energy Shield, +Attributes, +Maximum Life]
    ring1:
      base: Topaz Ring
      mods: [Increased Minion Damage, Elemental Resistances, +Attributes, +Maximum Life]
    ring2:
      base: Sapphire Ring
      mods: [Increased Minion Damage, Elemental Resistances, +Attributes, +Maximum Life]
    belt:
      base: Heavy Belt
      mods: [Minion Melee Splash, Elemental Resistances, +Strength, Minion Life]
    offhand2:
      unique: Prism Guardian
  minmax:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, +Spirit, Allies in Presence Attack Speed, Allies in Presence gain Added Fire Damage]
      runes: ["2× Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Sacred Focus
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances]
      runes: ["2× Perfect Iron Rune: 20% increased Physical Damage"]
    helmet:
      unique: "Alpha's Howl"
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills", "Legacy of Greymake"]
    body:
      base: Sacrificial Regalia
      mods: [Evasion and Energy Shield, Energy Shield, +Spirit, Deflection, Elemental Resistances]
      runes: ["2× Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Runeforged Vaal Wraps
      mods: [Evasion and Energy Shield, Energy Shield, Elemental Resistances, Deflection, +Attributes]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Amanamu's Gaze: 1% increased Movement Speed per 15 Spirit, up to a maximum of 40%, Other Modifiers to Movement Speed except for Sprinting do not apply"]
    amulet:
      base: Portent Amulet
      mods: [+Level of all Minion Skills, +Spirit, Energy Shield, +Attributes, Elemental Resistances]
    ring1:
      base: Topaz Ring
      mods: [Increased Minion Damage, Critical Damage Bonus]
    ring2:
      unique: "Kalandra's Touch"
    belt:
      base: Linen Belt
      mods: [+Level of all Minion Skills, Minion Melee Splash, Elemental Resistances, Minion Life, +Maximum Mana, +Maximum Life]
passives:
  attribute: str
  path:
    - "Remnant Attraction"
    - "Relentless Fallen"
    - "Necrotised Flesh"
    - "Empowering Remnants"
    - "Lord of Horrors"
    - "Right Hand of Darkness"
    - "Profane Commander"
    - "Crystalline Flesh"
    - "Restless Dead"
    - "Vile Mending"
    - "Enhanced Barrier"
    - "Step Like Mist"
    - "Mindful Awareness"
    - "Mystic Stance"
    - "The Soul Meridian"
    - "Spectral Ward"
    - "First Principle of the Hollow"
    - "First Teachings of the Keeper"
    - "The Hollowkeeper"
    - "Hallowed"
    - "Heavy Buffer"
    - "Mind Over Matter"
    - "Entropic Incarnation"
    - "Inner Faith"
  ascendancy: [Waking Dream, Chayula's Gift]
farming:
  clear: 2
  single: 3
  tank: 3
  speed: 1
  style: minion
  traits: [es, evasion]
---

## How It Works

Until the end of Act 3 you play a ranged Monk: [[Crossbow Shot]] and [[Explosive Grenade]] carry the early acts, with [[Frost Bomb]] and [[Flash Grenade]] for support. Once you can bind spectres, the build turns into a full minion army.

The core of the army is permanent: [[Skeletal Warrior]] in front, [[Skeletal Storm Mage]] for lightning damage, [[Skeletal Cleric]] to revive the fallen and [[Wolf Pack]] for extra bodies. Your spectre slot follows the campaign: Vaal Guards from the end of Act 3, Skeletal Reavers in the interludes, then Plague Harvesters once your mid-game gear is in place.

You buff and debuff from the back line. [[Pain Offering]] makes the army hit harder, [[Blasphemy]] spreads [[Despair]] around you, and [[Into the Breach]] keeps Remnants coming so your resources stay topped up.

## Playstyle

**Clear.** Walk forward and let the army engage. Refresh [[Pain Offering]] when a big pack or a rare shows up.

**Single target.** Stay at range, keep [[Despair]] on the boss through [[Blasphemy]], and use [[Refutation]] when a heavy attack is coming.

## Defences

Energy shield and evasion on every armour slot. The minions themselves are your first layer: they draw attention and body-block. [[Refutation]] blocks attacks in dangerous moments, and [[Convalescence]] adds recovery for long fights.

## Endgame Progression

**Early maps.**
- Cap resistances and meet attribute requirements first, with + minion levels on sceptre, helmet and amulet. A high "Allies in your Presence deal added attack Fire damage" roll on the sceptre is worth a lot: Choice of Power and Waking Dream scale it.
- A Rattling Sceptre is best, but any Shrine Sceptre works: it gives resistances and runs Upwelling II, Strong Hearted, Cool Headed and Vitality II without extra Spirit.
- Bones of Ullr to summon more minions (reservation efficiency and movement speed first; the Verisium Anvil adds 5% movement speed). Alpha's Howl for Spirit and double presence radius with Selfless Remnants and Waking Dream; if it is too expensive early, wear a +2 minion levels helmet.
- Instill the amulet with Essence Infusion. Warding Rune of Bodyguards in the sceptre (Primate Idol in a second socket), Talisman of Ralakesh in the helmet. Fluxes balance resistances; once capped, use Greater Iron Runes for energy shield or a Soul Core of Tacati for chaos resistance.
- With Refutation, Runeforge the boots and Enfolding Dawn for Ward, picking the base that loses the least energy shield.

**Mid.**
- A rare belt with "Minion strikes have melee splash" is essential.
- Energy shield and evasion on body armour (Rambler or Sleek Jacket) and gloves, ideally with deflection. Runeforged Opulent, Gold or Elegant gloves (Vaal bases need a Runeforged Prism Guardian).
- Instill Warlord Leader. Prism Guardian for Spirit, and an Alpha's Howl corrupted with +1 minion levels.
- At 450+ Spirit, an Amanamu's Gaze in the boots; then only reservation efficiency matters on the Bones of Ullr. A Lavianga's Spirits mana flask, and minion rings (damage, attack and cast speed, resistances).
- Wardbound Minions wants around +100 Ward from Runeforged boots and gloves, or the Prism Guardian too.

**Late.** Two minion rings (twice corrupted with Spirit or an extra socket if affordable), a high energy shield focus with +2 minion levels, Cadigan's Epiphany in the gloves.

**Min-max.** A Blood of the Warrior flask, Zarokh's Gift on the amulet, Sacrificial Regalia if you find the right modifiers, Legacy of Greymake on a corrupted Alpha's Howl, and a Primate Idol instead of the Warding Rune of Bodyguards. Mageblood (Quicksilver, Gold, Bismuth) can replace the belt; swap Amanamu's Gaze for a Farrul's Rune of the Chase to get Quicksilver's movement speed. Your Plague Harvester spectres then need Minion Splash II instead of Heft, Minion Mastery or Rapid Attacks II.

## Gear Priorities

+Level of all Minion Skills on the weapon, helmet and amulet comes first, then spirit to run every minion. [[Bones of Ullr]] boots are a cheap upgrade from the campaign onward, and [[Enfolding Dawn]] is the source guide's body armour early on. For mapping, [[Alpha's Howl]] is the key unique of the build.

## FAQ

**Which Vaal Guard should I bind as a spectre?** In Utzaal at the end of Act 3, three different monsters are all called Vaal Guard. Use [[Bind Spectre]] on the one that throws bombs (50 Spirit), not the melee one (50 Spirit) or the ranged one (60 Spirit). This is the moment you leave [[Explosive Grenade]] behind, so have +1 Minion skill gear (helmet, amulet, sceptre) ready.

**Where do I find Plague Harvesters?** In The Dreadnought area of Act 2. Switch to them in the mid setup, once you wear a belt with "Minions' Strikes have Melee Splash": they move faster, fly over obstacles and do not get stuck on each other like Skeletal Reavers.

**How many of each minion should I summon?** It depends on your Spirit. Keep the two free [[Skeletal Warrior]]s from the sceptre (do not summon more), one or two [[Skeletal Cleric]]s, one [[Skeletal Storm Mage]] and [[Wolf Pack]], then spend the rest on your damage minion. In the campaign that means three or more Vaal Guards; once you get a Greater Jeweller's Orb, use it on [[Skeletal Reaver]] and let the Reavers replace the Vaal Guards.

**I die too often, what should I check?** Cap your elemental resistances at 75%, keep chaos resistance at 60% or more, and wear bases that give as much energy shield as possible. Mind Over Matter and Heavy Buffer add a lot of survivability.

**How do I get more support sockets for my Skeletal Warriors?** When they come from a Rattling Sceptre, their socket count follows the skill level on the sceptre: level 20 [[Skeletal Warrior]] allows five supports. A Perfect Jeweller's Orb on the sceptre adds sockets, but it does not work on corrupted or sanctified items.

**How can I deal more damage to pinnacle bosses?** Drop [[Blasphemy]] and cast [[Despair]] yourself, supported by [[Heightened Curse]], [[Cursed Ground]], [[Prolonged Duration II]], [[Efficiency II]] and [[Ritualistic Curse]]. The freed Spirit should also allow one or two more Plague Harvesters.
