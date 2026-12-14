---
title: Lightning Minion Shaman
class: Druid
ascendancy: Shaman
author: Exile Codex
updated: 2026-11-08
patch: "0.5.5"
source:
  title: "Lightning Minion Shaman Build Guide"
  author: "helmbreaker (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/lightning-minion-shaman-build-guide
  updated: 2026-11-01
summary: "Druid summoner who levels with skeletons and Raging Spirits, then lets lightning spectres and Skeletal Storm Mages fight while Shaman reduces the damage you take."
tags: [minion, spectre, lightning, energy shield, league starter]
damage: Lightning / Physical
playstyle: Minions
difficulty: easy
budget: low
tiers:
  starter: B
  endgame: A
  bossing: S
pros:
  - "Excellent bossing"
  - "Very tanky with Chaos Inoculation, block and the Shaman's damage reduction"
  - "No unique required"
cons:
  - "Many minion gems to level"
  - "Spectres change during the interludes"
  - "Damage depends on keeping the army alive"
skills:
  - gem: "Skeletal Warrior"
    supports: [Sacrificial Lamb I, Last Gasp, Amanamu's Tithe, Deathmarch, Meat Shield II]
  - gem: "Pain Offering"
    supports: [Danse Macabre, Sacrificial Offering, Prolonged Duration II, Magnified Area II, Brutus' Brain]
  - gem: "Skeletal Cleric"
    supports: [Rapid Casting II, Deathmarch, Meat Shield II, Last Gasp, Prolonged Duration II]
  - gem: "Skeletal Storm Mage"
    supports: [Muster, Feeding Frenzy II, Shock, Overamplification, Esh's Radiance]
  - gem: "Sigil of Power"
    supports: [Prolonged Duration II, Magnified Area II]
  - gem: "Skeletal Brute"
    supports: [Master's Will, Prolonged Duration II, Magnified Area II, Last Gasp, Efficiency II]
  - gem: "Skeletal Frost Mage"
    supports: [Last Gasp, Master's Will, Magnified Area II, Prolonged Duration II, Efficiency II]
  - gem: "Convalescence"
    supports: [Cooldown Recovery II, Prolonged Duration II, Upwelling I, Uhtred's Constellation, Rapid Casting II]
  - gem: "Wolf Pack"
    supports: [Muster, Loyalty, Tecrod's Revenge, Uul-Netol's Embrace, Feeding Frenzy II]
  - gem: "Skeletal Sniper"
    supports: [Last Gasp, Muster, Maim, Feeding Frenzy II]
  - gem: "Refutation"
    supports: [Prolonged Duration II, Cooldown Recovery II, Rapid Casting II]
gemPriority:
  skills:
    - label: "First"
      gems: [Contagion, Skeletal Sniper]
    - label: ""
      gems: [Unearth, Frost Bomb]
    - label: ""
      gems: [Elemental Weakness, Pain Offering]
    - label: "Act 4 (Use one or two)"
      gems: [Skeletal Cleric]
    - label: "Swap to Powered Zealot Spectres in the Interlude"
      gems: [Bind Spectre]
  spirit:
    - label: "ACT I (The King in The Mist)"
      gems: [Raging Spirits]
    - label: "ACT II (Golden Tomb)"
      gems: [Raging Spirits]
    - label: "ACT III (The Azak Bog Witch)"
      gems: [Raging Spirits]
    - label: "+Damage & 10% less dmg taken"
      gems: [Wolf Pack]
  supports:
    - label: "Act I"
      gems: [Unleash, Multishot I, Fire Attunement, Ignite I, Last Gasp, Arcane Surge]
    - label: "Act Ii"
      gems: [Minion Splash I, Infernal Legion I, Multishot II, Minion Instability, Potent Exposure, Efficiency I]
    - label: "Act Iii"
      gems: [Feeding Frenzy I, Cursed Ground, Last Gasp, Loyalty, Meat Shield II, Elemental Army, Ignite II, Rapid Casting I]
    - label: "Act 4"
      gems: [Feeding Frenzy II, Muster, Efficiency II, Danse Macabre, Rapid Attacks II, Rapid Casting II, Heightened Curse, Wildshards II, Pierce III]
leveling:
  - name: "Campaign"
    steps:
      - name: "Act 1 Step 1"
        skills:
          - gem: "Shred"
          - gem: "Maul"
          - gem: "Volcano"
            supports: [Ignite I]
          - gem: "Contagion"
            supports: [Unleash]
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Fire Attunement]
          - gem: "Skeletal Warrior"
      - name: "Act 1 Step 2"
        skills:
          - gem: "Volcano"
            supports: [Ignite I]
          - gem: "Contagion"
            supports: [Unleash]
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Fire Attunement]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp]
          - gem: "Unearth"
            supports: [Fire Attunement]
          - gem: "Frost Bomb"
      - name: "Act 1 Step 3"
        skills:
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Fire Attunement]
          - gem: "Skeletal Warrior"
            supports: [Last Gasp]
          - gem: "Unearth"
          - gem: "Volcano"
            supports: [Ignite I, Arcane Surge]
          - gem: "Raging Spirits"
            supports: [Fire Attunement, Last Gasp]
          - gem: "Frost Bomb"
      - name: "Act 2 & New Supports"
        skills:
          - gem: "Unearth"
            supports: [Minion Instability]
          - gem: "Volcano"
            supports: [Ignite I, Arcane Surge]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Fire Attunement]
          - gem: "Skeletal Warrior"
            supports: [Infernal Legion I, Last Gasp]
          - gem: "Elemental Weakness"
            supports: [Efficiency I, Heightened Curse]
          - gem: "Skeletal Sniper"
            supports: [Multishot II, Fire Attunement, Last Gasp]
          - gem: "Frost Bomb"
            supports: [Potent Exposure]
      - name: "Act 3 & New Supports"
        skills:
          - gem: "Unearth"
            supports: [Feeding Frenzy I, Minion Instability]
          - gem: "Skeletal Warrior"
            supports: [Infernal Legion I, Last Gasp]
          - gem: "Volcano"
            supports: [Ignite II, Arcane Surge, Rapid Casting I]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Feeding Frenzy I]
          - gem: "Pain Offering"
            supports: [Elemental Army, Meat Shield II]
          - gem: "Elemental Weakness"
            supports: [Efficiency I, Cursed Ground]
          - gem: "Skeletal Sniper"
            supports: [Multishot II, Fire Attunement, Last Gasp]
          - gem: "Frost Bomb"
            supports: [Potent Exposure]
          - gem: "Wolf Pack"
            supports: [Last Gasp, Feeding Frenzy I, Loyalty]
      - name: "Act 4 & New Supports"
        skills:
          - gem: "Unearth"
            supports: [Feeding Frenzy II, Minion Instability]
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I, Last Gasp, Meat Shield II]
          - gem: "Pain Offering"
            supports: [Elemental Army, Meat Shield II, Danse Macabre]
          - gem: "Elemental Weakness"
            supports: [Efficiency II, Heightened Curse, Cursed Ground]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Feeding Frenzy II]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Rapid Casting II, Meat Shield II]
          - gem: "Frost Bomb"
            supports: [Potent Exposure, Cooldown Recovery I]
          - gem: "Volcano"
            supports: [Ignite II, Arcane Surge, Rapid Casting I]
          - gem: "Wolf Pack"
            supports: [Last Gasp, Feeding Frenzy I, Loyalty]
      - name: "Interludes Powered Zealots"
        skills:
          - gem: "Unearth"
            supports: [Feeding Frenzy II, Minion Instability]
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I, Last Gasp, Meat Shield II]
          - gem: "Pain Offering"
            supports: [Elemental Army, Meat Shield II, Danse Macabre]
          - gem: "Elemental Weakness"
            supports: [Efficiency II, Heightened Curse, Cursed Ground]
          - gem: "Raging Spirits"
            supports: [Last Gasp, Minion Splash I, Feeding Frenzy II]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Rapid Casting II, Meat Shield II]
          - gem: "Frost Bomb"
            supports: [Potent Exposure, Cooldown Recovery I]
          - gem: "Volcano"
            supports: [Ignite II, Arcane Surge, Rapid Casting I]
          - gem: "Wolf Pack"
            supports: [Last Gasp, Feeding Frenzy I, Loyalty]
      - name: "Early Maps"
        skills:
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I, Last Gasp, Meat Shield II]
          - gem: "Pain Offering"
            supports: [Danse Macabre, Sacrificial Offering, Meat Shield II, Elemental Army]
          - gem: "Skeletal Cleric"
            supports: [Last Gasp, Rapid Casting II, Meat Shield II, Elemental Army]
          - gem: "Skeletal Storm Mage"
            supports: [Shock, Muster, Feeding Frenzy II, Overamplification]
          - gem: "Elemental Weakness"
            supports: [Cursed Ground, Heightened Curse, Efficiency II, Prolonged Duration II]
          - gem: "Frost Bomb"
            supports: [Overabundance II, Spell Echo, Potent Exposure, Prolonged Duration II]
          - gem: "Unearth"
            supports: [Feeding Frenzy II, Muster, Pure Brutality, Pin II]
          - gem: "Skeletal Brute"
            supports: [Master's Will, Last Gasp, Prolonged Duration II, Efficiency II]
          - gem: "Wolf Pack"
            supports: [Muster, Loyalty, Last Gasp, Feeding Frenzy II, Rage III]
    rotations:
      - name: "Act1 Step 1 & 2"
        steps:
          - gem: "Volcano"
            label: "Command skill"
          - gem: "Skeletal Sniper"
          - gem: "Contagion"
            label: "Aoe dmg"
          - gem: "Unearth"
            label: "Corpses"
          - gem: "Frost Bomb"
            label: "Bosses/rares"
      - name: "Act 1 Step 3"
        steps:
          - gem: "Volcano"
            label: "Command Skill"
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
            label: "Command Skill"
          - gem: "Skeletal Sniper"
          - gem: "Volcano"
            label: "More Raging Spirits"
          - gem: "Pain Offering"
            label: "Rares & Bosses"
          - gem: "Elemental Weakness"
          - gem: "Frost Bomb"
          - gem: "Unearth"
            label: "Corpses"
      - name: "Act 4 & Interlude Spectres"
        steps:
          - gem: "Volcano"
            label: "Raging Spirits"
          - gem: "Pain Offering"
            label: "Rares & Bosses"
          - gem: "Frost Bomb"
          - gem: "Elemental Weakness"
          - gem: "Unearth"
            label: "Corpses"
rotations:
  - name: "Early"
    steps:
      - gem: "Pain Offering"
        label: "Rares & Bosses"
      - gem: "Frost Bomb"
      - gem: "Elemental Weakness"
      - gem: "Skeletal Brute"
      - gem: "Unearth"
        label: "Corpses"
campaignChoices:
  relics: charges
  venom: ailment
  tawhoa: dexterity
  tasalio: intelligence
  ngamahu: strength
  justice: life
  kaimana: defences
gear:
  weapon:
    base: Rattling Sceptre
    mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage]
    runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage", "Idol of the Sycophant: Companions in your Presence have -20% to all Elemental Resistances, Companions in your Presence Gain 20% of Damage as Extra Damage of a random Element"]
  offhand:
    base: Sacred Focus
    mods: [+Spirit, Elemental Resistances, +Dexterity]
    runes: ["2× Perfect Ward Rune"]
  helmet:
    base: Runeforged Kamasan Tiara
    mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
    runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills", "Raven-Touched Shard"]
  body:
    base: Runeforged Sacramental Robe
    mods: [+Spirit, Elemental Resistances, Energy Shield, +Intelligence]
    runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Craiceann's Rune of Recovery: 30% increased Energy Shield Recharge Rate", "Carved Majesty: +3 to Spirit per Idol socketed in your Equipment"]
  gloves:
    base: Runeforged Vaal Gloves
    mods: [Energy Shield, Elemental Resistances, +Attributes]
    runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
  boots:
    unique: "Bones of Ullr"
    runes: ["Amanamu's Gaze: 1% increased Movement Speed per 15 Spirit, up to a maximum of 40%, Other Modifiers to Movement Speed except for Sprinting do not apply", "Warding Rune of Symbiosis"]
  amulet:
    base: Amber Amulet
    mods: [+Level of all Minion Skills, +Spirit, +Attributes, Elemental Resistances, Energy Shield]
  ring1:
    unique: "Evergrasping Ring"
  ring2:
    unique: "Evergrasping Ring"
  belt:
    base: Heavy Belt
    mods: [Elemental Resistances, +Strength, Armour, Minion Life]
  weapon2:
    base: Chiming Staff
    mods: [+Level of all Spell Skills]
  offhand2:
    unique: Prism Guardian
gearStages:
  campaign:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Emblem Crest Shield
      mods: [+Maximum Life, Block Chance, Elemental Resistances, Chaos Resistance]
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
      mods: [Elemental Resistances, +Maximum Life, Energy Shield, +Attributes, Chaos Resistance]
      runes: ["Storm Rune: +14% to Lightning Resistance"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Lesser Desert Rune: +10% to Fire Resistance"]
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
      mods: [Elemental Resistances, +Maximum Life, Chaos Resistance, +Strength, Armour, +Maximum Mana]
    weapon2:
      unique: Trenchtimbre
      runes: ["Lesser Resolve Rune: +6 to Intelligence"]
    offhand2:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, +Spirit]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
  mapping:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage, Critical Damage Bonus]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Painted Crest Shield
      mods: [Elemental Resistances, Block Chance, +Maximum Life, +Attributes]
      runes: ["Greater Glacial Rune: +18% to Cold Resistance"]
    helmet:
      base: Kamasan Tiara
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence, +Maximum Life]
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills"]
    body:
      unique: "Enfolding Dawn"
      runes: ["Greater Desert Rune: +18% to Fire Resistance", "Greater Glacial Rune: +18% to Cold Resistance"]
    gloves:
      base: Vaal Gloves
      mods: [Elemental Resistances, Energy Shield, +Attributes, +Maximum Life]
      runes: ["Greater Ward Rune: +25 to maximum Runic Ward"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Amanamu's Gaze: 1% increased Movement Speed per 15 Spirit, up to a maximum of 40%, Other Modifiers to Movement Speed except for Sprinting do not apply", "Warding Rune of Symbiosis"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, Elemental Resistances, +Spirit, +Attributes, Energy Shield]
    ring1:
      base: Sapphire Ring
      mods: [Increased Minion Damage, Elemental Resistances, +Maximum Life, +Attributes]
    ring2:
      base: Topaz Ring
      mods: [Increased Minion Damage, Elemental Resistances, +Maximum Life, +Attributes]
    belt:
      base: Fine Belt
      mods: [Elemental Resistances, +Maximum Life, +Strength, Armour, Charm Slots]
    weapon2:
      base: Chiming Staff
      mods: [+Level of all Spell Skills]
  endgame:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Sacred Focus
      mods: [+Spirit, Elemental Resistances, +Dexterity]
      runes: ["Greater Ward Rune"]
    helmet:
      base: Runeforged Kamasan Tiara
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills"]
    body:
      base: Runeforged Sacramental Robe
      mods: [+Spirit, Elemental Resistances, Energy Shield, +Intelligence]
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Craiceann's Rune of Recovery: 30% increased Energy Shield Recharge Rate"]
    gloves:
      base: Runeforged Vaal Gloves
      mods: [Energy Shield, Elemental Resistances, +Attributes]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Amanamu's Gaze: 1% increased Movement Speed per 15 Spirit, up to a maximum of 40%, Other Modifiers to Movement Speed except for Sprinting do not apply", "Warding Rune of Symbiosis"]
    amulet:
      base: Amber Amulet
      mods: [+Level of all Minion Skills, +Spirit, +Attributes, Elemental Resistances, Energy Shield]
    ring1:
      unique: "Evergrasping Ring"
    ring2:
      unique: "Evergrasping Ring"
    belt:
      base: Heavy Belt
      mods: [Elemental Resistances, +Strength, Armour, Minion Life]
    weapon2:
      base: Chiming Staff
      mods: [+Level of all Spell Skills]
    offhand2:
      unique: Prism Guardian
  minmax:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage", "Idol of the Sycophant: Companions in your Presence have -20% to all Elemental Resistances, Companions in your Presence Gain 20% of Damage as Extra Damage of a random Element"]
    offhand:
      base: Sacred Focus
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
      runes: ["2× Perfect Ward Rune"]
    helmet:
      base: Runeforged Kamasan Tiara
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances, +Intelligence]
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills", "Raven-Touched Shard"]
    body:
      base: Runeforged Sacramental Robe
      mods: [+Spirit, Elemental Resistances, Energy Shield, +Intelligence]
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Craiceann's Rune of Recovery: 30% increased Energy Shield Recharge Rate", "Carved Majesty: +3 to Spirit per Idol socketed in your Equipment"]
    gloves:
      base: Runeforged Vaal Gloves
      mods: [Energy Shield, Elemental Resistances, +Attributes]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      unique: "Bones of Ullr"
      runes: ["Amanamu's Gaze: 1% increased Movement Speed per 15 Spirit, up to a maximum of 40%, Other Modifiers to Movement Speed except for Sprinting do not apply", "Warding Rune of Symbiosis"]
    amulet:
      base: Portent Amulet
      mods: [+Level of all Minion Skills, +Spirit, +Attributes, Energy Shield, Elemental Resistances]
    ring1:
      unique: "Kalandra's Touch"
    ring2:
      base: Topaz Ring
      mods: [Increased Minion Damage, Elemental Resistances, Minion Life]
    belt:
      base: Heavy Belt
      mods: [+Level of all Minion Skills, Elemental Resistances, +Strength, Armour]
    weapon2:
      base: Chiming Staff
      mods: [+Level of all Spell Skills]
    offhand2:
      unique: Prism Guardian
passives:
  attribute: int
  path:
    - "Restless Dead"
    - "Crystalline Flesh"
    - "Lord of Horrors"
    - "Profane Commander"
    - "Enhanced Barrier"
    - "Silent Guardian"
    - "Bringer of Order"
    - "Relentless Fallen"
    - "Necrotised Flesh"
    - "Vile Mending"
    - "Illuminated Crown"
    - "Hallowed"
    - "Chaos Inoculation"
    - "Rapid Recharge"
    - "Dampening Shield"
    - "Pure Energy"
    - "Melding"
    - "Insightfulness"
    - "The Soul Meridian"
    - "Gigantic Following"
    - "Warding Fetish"
    - "Grip of Evil"
  ascendancy: [Sacred Flow, Reactive Growth, Avatar of Evolution, Wisdom of the Maji]
farming:
  clear: 2
  single: 3
  tank: 3
  speed: 1
  style: minion
  traits: [es, ci, block]
---

## How It Works

During the campaign, [[Volcano]] summons Raging Spirits, [[Skeletal Sniper]] provides a command skill that hits a wide area, and [[Unearth]] turns corpses into extra minions. [[Elemental Weakness]] and [[Frost Bomb]] make enemies take more damage.

From the first interlude, Powered Zealot spectres take over the damage, and Raging Spirits, [[Volcano]] and [[Skeletal Sniper]] are dropped. After the campaign, the army settles on [[Skeletal Storm Mage]] and [[Skeletal Frost Mage]] for damage, with [[Skeletal Warrior]] and [[Skeletal Brute]] in front, [[Skeletal Cleric]] to revive, and [[Wolf Pack]] linked to [[Loyalty]].

## Playstyle

**Clear.** Walk forward, let the spectres engage, and cast [[Unearth]] on corpses.

**Single target.** [[Pain Offering]] on rares and bosses, [[Sigil of Power]] under you, and [[Skeletal Brute]] to hold the boss in place. Keep [[Refutation]] ready for big hits.

## Defences

Energy shield, energy shield recovery and block, then Chaos Inoculation in the endgame. Reactive Growth and Avatar of Evolution lower the elemental and physical damage you take, and [[Wolf Pack]] with [[Loyalty]] reduces damage from hits further.

## Endgame Progression

**Early maps.**
- Cap resistances and meet attribute requirements first, with + minion levels on sceptre, helmet and amulet, and increased Spirit or + Spirit on body armour, amulet and sceptre to summon more minions.
- A Rattling Sceptre is best, but any Shrine Sceptre works: it gives resistances and runs Upwelling II, Strong Hearted, Cool Headed and Vitality II without extra Spirit. Put a Primate Talisman in it.
- Energy shield on every armour piece and the amulet, body armour and helmet first. Energy shield recharge rate and faster start of recharge are good defensive modifiers.
- Runeforge Enfolding Dawn. Bones of Ullr for more minions (reservation efficiency first; the Verisium Anvil adds 5% movement speed).
- Instill Essence Infusion on the amulet. Talisman of Ralakesh in the helmet (Greater Iron Rune in a second socket). Fluxes balance resistances; once capped, Greater Iron Runes add energy shield and a Soul Core of Tacati helps chaos resistance.

**Mid (Chaos Inoculation).**
- Maximum energy shield on every piece. A Sacramental or Vile Robe, Runeforged for more energy shield and Runic Ward, with a Craiceann's Rune of Recovery for recovery, ailment and stun threshold.
- Instill Warlord Leader. Prism Guardian for Spirit with an Ox Idol, a Warding Rune of Symbiosis in two-socket boots, and an Amanamu's Gaze in the boots at 360+ Spirit.
- One Evergrasping Ring for extra minion chaos damage (its drawback no longer matters with CI) if the rest of your gear covers resistances and attributes, or a rare ring with several minion modifiers.

**Late.** Primate Talisman and/or Idol of the Sycophant in the sceptre, a high energy shield focus with +2 minion levels, two Evergrasping Rings, Cadigan's Epiphany in the gloves and a Craiceann's Rune of Warding in the body armour. With Powered Zealot spectres, a Chiming Staff in weapon set 2 lets you pre-cast Sigil of Power before a boss.

**Min-max.** Instill The Soul Meridian on the helmet with a Raven-Touched Shard and Zarokh's Gift on the amulet. Mageblood (Quicksilver, Gold, Silver or Bismuth) can replace the +2 minion belt; swap Amanamu's Gaze for a Farrul's Rune of the Chase to get Quicksilver's movement speed.

## Gear Priorities

+Level of all Minion Skills and spirit first. [[Bones of Ullr]] and two [[Evergrasping Ring]]s are the source guide's endgame uniques, with [[Prism Guardian]] on the second weapon set. [[Enfolding Dawn]] is a strong campaign body armour.

## FAQ

**How do I get the right spectres?** At the end of Act 3, in Utzaal, use [[Bind Spectre]] on a Vaal Guard. Three monsters share that name: a melee one (50 Spirit), a ranged one (60 Spirit) and the one you want, which throws bombs (50 Spirit). In the Interludes, start with Doryani's Contingency: in its second to last area, Etched Ravine, three kinds of Powered Zealot appear, and only the one casting lightning balls (Spark) is worth binding, for 55 Spirit. Wait until you have cut [[Wildshards II]] and [[Pierce III]] before replacing your Vaal Guards. Disenchanting the Vaal Guard spectre gem at the NPC gives back a clean [[Bind Spectre]] with the same level and sockets. Do not link [[Projectile Acceleration]]: it lowers the Zealots' damage.

**How do I fix mana problems in the campaign?** Support [[Volcano]] with [[Arcane Surge]] and [[Elemental Weakness]] with [[Efficiency I]]. [[Pain Offering]] can take [[Efficiency I]] too.

**I'm dying too often. What can I do?** Cap your elemental resistances at 75% and aim for around 60% chaos resistance, and wear energy shield bases to get as much energy shield as possible. Around level 84 the build takes Chaos Inoculation, but only once you have roughly 5,000 to 6,000 energy shield on pure energy shield bases.

**How many of each minion should I use?** It depends on your Spirit. As a guide: one or two [[Skeletal Cleric]]s, the two [[Skeletal Warrior]]s that come free with your Rattling Sceptre (do not spend Spirit on more), [[Wolf Pack]], and the rest on Powered Zealot spectres. Only add a [[Skeletal Storm Mage]] or a [[Skeletal Brute]] once you can run at least 6 Zealots. For more Spirit, take Sacred Flow and leave your charm slots empty: each one gives 40 or more Spirit, so use a belt with two charm slots and finish the Medallion quest in Act 2 for an extra slot.

**How do I get more sockets for my Skeletal Warriors?** With Skeletal Warriors granted by a Rattling Sceptre, the number of support sockets follows the skill level on the sceptre: level 20 allows five supports. A Perfect Jeweller's Orb on the sceptre also adds sockets, except on corrupted or sanctified items.

**What is Sigil of Power and where does it come from?** [[Sigil of Power]] only exists on a Chiming Staff. It creates a blue circle that grants you and your minions more spell damage while you stand in it, growing stronger the more mana you spend inside. Your main weapon set holds the Rattling Sceptre, so put the staff on the second weapon set and cast it before bosses or Simulacrum waves, with second set passives in curse effect, spell duration and area. The key staff modifier is +level of all Spell Skills; quality from Arcanist's Etchers enlarges the circle.
