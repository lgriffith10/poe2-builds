---
title: Infernal Legion Lich
class: Witch
ascendancy: Lich
author: Exile Codex
updated: 2026-11-15
patch: "0.5.5"
legacy: true
source:
  title: "Infernal Legion Lich Build Guide"
  author: "shayd (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/infernal-legion-lich-build-guide
  updated: 2026-11-04
summary: "Lich who tames a giant wasp, sets it ablaze with Infernal Legion II and lets Rupture the Soul explode everything it burns, on top of a huge energy shield pool."
tags: [companion, minion, fire, ignite, energy shield, chaos inoculation]
damage: Fire
playstyle: Companion
difficulty: medium
budget: low
pros:
  - "Satisfying explosions with Rupture the Soul"
  - "Nearly zero-button playstyle"
  - "Excellent defensive scaling: 10,000+ energy shield and 50%+ evasion"
cons:
  - "No screen-wide area: you must stay close"
  - "Needs specific tamed companions"
skills:
  - gem: "Blasphemy"
    supports: [Elemental Weakness, Ritualistic Curse, Magnified Area II, Hex Bloom, Fire Mastery]
  - gem: "Frost Bomb"
    supports: [Overabundance II, Spell Echo, Long Fuse II, Potent Exposure, Prolonged Duration II]
  - gem: "Convalescence"
    supports: [Cooldown Recovery II, Second Wind II, Prolonged Duration II, Rapid Casting II]
  - gem: "Ghost Dance"
    supports: [Cooldown Recovery II]
  - gem: "Spearfield"
    supports: [Bleed III, Rearm II, Frantic Rapid Attacks, Pinpoint Critical, Inexorable Critical]
  - gem: "Sniper's Mark"
    supports: [Charged Mark, Stormfire, Overamplification, Commiserate, Magnified Area II]
  - gem: "Skeletal Cleric"
    supports: [Minion Mastery, Rapid Casting II, Brutus' Brain]
  - gem: "Purity of Fire"
    supports: [Upwelling II, Clarity II, Strong Hearted, Warm Blooded, Cool Headed]
gemPriority:
  skills:
    - label: "Act I"
      gems: [Contagion, Skeletal Sniper, Unearth, Flame Wall, Pain Offering]
    - label: "Act Ii"
      gems: [Elemental Weakness]
    - label: "Act Iii"
      gems: [Skeletal Reaver, Pounce, Skeletal Storm Mage]
    - label: "Act Iv"
      gems: [Skeletal Cleric]
    - label: "Interlude"
      gems: [Elemental Weakness, Frost Bomb]
  spirit:
    - label: "Act I"
      gems: [Raging Spirits]
    - label: "Act Ii"
      gems: [Raging Spirits]
    - label: "Act Iii"
      gems: [Wolf Pack]
    - label: "Act Iv"
      gems: [Wolf Pack]
    - label: "Interlude"
      gems: [Blasphemy]
  supports:
    - label: "Act I"
      gems: [Unleash, Multishot I, Fire Attunement, Brutality I, Prolonged Duration I, Ignite I, Meat Shield I, Rapid Casting I]
    - label: "Act Ii"
      gems: [Minion Splash I, Multishot II, Spell Cascade, Efficiency I]
    - label: "Act Iii"
      gems: [Rage I, Feeding Frenzy I, Muster, Sacrificial Lamb I, Deathmarch, Shock, Prolonged Duration II, Meat Shield II, Mark for Death I]
    - label: "Act Iv"
      gems: [Rage II, Feeding Frenzy II, Opening Move]
    - label: "Interlude"
      gems: [Infernal Legion II, Hulking Minions, Loyalty, Stormfire, Overamplification, Ritualistic Curse, Magnified Area II, Overabundance II, Spell Echo, Long Fuse II, Searing Flame II]
leveling:
  - name: "Campaign"
    steps:
      - name: "Act 1"
        skills:
          - gem: "Skeletal Sniper"
            supports: [Multishot I, Fire Attunement]
          - gem: "Raging Spirits"
            supports: [Fire Attunement, Prolonged Duration I]
          - gem: "Flame Wall"
            supports: [Ignite I, Rapid Casting I]
          - gem: "Pain Offering"
            supports: [Prolonged Duration I, Meat Shield I]
          - gem: "Unearth"
            supports: [Brutality I]
          - gem: "Contagion"
            supports: [Unleash]
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I]
      - name: "Act 2"
        skills:
          - gem: "Skeletal Sniper"
            supports: [Multishot II, Fire Attunement]
          - gem: "Raging Spirits"
            supports: [Fire Attunement, Minion Splash I]
          - gem: "Flame Wall"
            supports: [Ignite I, Rapid Casting I]
          - gem: "Pain Offering"
            supports: [Prolonged Duration I, Meat Shield I]
          - gem: "Elemental Weakness"
            supports: [Spell Cascade, Efficiency I]
          - gem: "Purity of Fire"
            supports: [Upwelling I, Clarity I]
          - gem: "Skeletal Warrior"
            supports: [Sacrificial Lamb I]
      - name: "Act 3"
        skills:
          - gem: "Skeletal Reaver"
            supports: [Rage I, Feeding Frenzy I, Minion Splash I]
          - gem: "Wolf Pack"
            supports: [Feeding Frenzy I, Minion Splash I, Muster]
          - gem: "Skeletal Sniper"
            supports: [Sacrificial Lamb I, Deathmarch]
          - gem: "Skeletal Storm Mage"
            supports: [Shock, Muster, Feeding Frenzy I]
          - gem: "Pain Offering"
            supports: [Prolonged Duration II, Meat Shield II]
          - gem: "Pounce"
            supports: [Prolonged Duration II, Mark for Death I]
          - gem: "Purity of Fire"
            supports: [Upwelling I, Clarity I, Vitality I]
      - name: "Act 4"
        skills:
          - gem: "Skeletal Reaver"
            supports: [Rage II, Feeding Frenzy II, Minion Splash I]
          - gem: "Wolf Pack"
            supports: [Feeding Frenzy II, Minion Splash I, Muster]
          - gem: "Skeletal Sniper"
            supports: [Sacrificial Lamb I, Deathmarch, Last Gasp]
          - gem: "Skeletal Storm Mage"
            supports: [Shock, Muster, Feeding Frenzy II]
          - gem: "Pain Offering"
            supports: [Prolonged Duration II, Meat Shield II, Magnified Area II]
          - gem: "Pounce"
            supports: [Prolonged Duration II, Mark for Death I, Opening Move]
          - gem: "Skeletal Cleric"
            supports: [Rapid Casting II, Meat Shield II]
          - gem: "Purity of Fire"
            supports: [Upwelling II, Clarity II, Vitality II]
      - name: "Infernal Legion Swap"
        skills:
          - gem: "Blasphemy"
            supports: [Elemental Weakness, Ritualistic Curse, Magnified Area II]
          - gem: "Frost Bomb"
            supports: [Overabundance II, Spell Echo, Long Fuse II]
          - gem: "Purity of Fire"
            supports: [Upwelling II, Clarity II, Vitality II]
      - name: "End of Campaign"
        skills:
          - gem: "Blasphemy"
            supports: [Elemental Weakness, Ritualistic Curse, Magnified Area II]
          - gem: "Frost Bomb"
            supports: [Overabundance II, Spell Echo, Long Fuse II]
          - gem: "Purity of Fire"
            supports: [Upwelling II, Clarity II, Vitality II]
      - name: "Early Maps"
        skills:
          - gem: "Blasphemy"
            supports: [Elemental Weakness, Ritualistic Curse, Magnified Area II]
          - gem: "Frost Bomb"
            supports: [Overabundance II, Spell Echo, Long Fuse II]
          - gem: "Convalescence"
            supports: [Cooldown Recovery II, Second Wind II, Prolonged Duration II]
          - gem: "Withering Presence"
            supports: [Chaos Mastery, Prolonged Duration II]
          - gem: "Spearfield"
            supports: [Bleed III, Rearm II, Frantic Rapid Attacks]
          - gem: "Purity of Fire"
            supports: [Upwelling II, Clarity II, Vitality II]
    rotations:
      - name: "Early Act 1"
        steps:
          - gem: "Contagion"
            label: "Large Packs"
          - gem: "Unearth"
            label: "Corpses"
      - name: "Act 1 & 2"
        steps:
          - gem: "Skeletal Sniper"
            label: "Command"
          - gem: "Flame Wall"
          - gem: "Frost Bomb"
            label: "Debuff"
          - gem: "Elemental Weakness"
          - gem: "Pain Offering"
            label: "Maintain"
          - gem: "Raging Spirits"
      - name: "Act 3 & 4"
        steps:
          - gem: "Pounce"
            label: "Debuff"
          - gem: "Pain Offering"
            label: "Maintain"
rotations:
  - name: "Bossing"
    steps:
      - gem: "Frost Bomb"
        label: "Debuff"
      - gem: "Spearfield"
        label: "Aggravate"
campaignChoices:
  relics: charges
  venom: ailment
  tawhoa: dexterity
  tasalio: intelligence
  ngamahu: strength
  justice: mana
  kaimana: defences
gear:
  weapon:
    base: Shrine Sceptre
    mods: [+Level of all Minion Skills, Minion Damaging Ailment Magnitude, +Spirit, Increased Allies in presence Damage, Minion Life]
    runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage", "Rune of the Hunt: Companions deal 30% increased Damage"]
  offhand:
    base: Tasalian Focus
    mods: [+Level of all Minion Skills, Energy Shield, +Intelligence]
    runes: ["Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield", "Ancient Rune of Witchcraft: 40% increased Area of Effect of Curses"]
  helmet:
    base: Ancestral Tiara
    mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances]
    runes: ["Bear Idol: 10% increased Area of Effect", "Raven-Touched Shard"]
  body:
    base: Falconer's Jacket
    mods: [+Spirit, Evasion and Energy Shield, Evasion Rating, Energy Shield, Elemental Resistances, Critical Damage Bonus]
    runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Soul Core of Ticaba: Hits against you have 50% reduced Critical Damage Bonus"]
  gloves:
    base: Secured Wraps
    mods: [Evasion and Energy Shield, Energy Shield, Evasion Rating, Elemental Resistances]
    runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
  boots:
    base: Daggerfoot Shoes
    mods: [Movement Speed, Evasion and Energy Shield, Evasion Rating, Energy Shield, Elemental Resistances]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed", "Jiquani's Thesis: Increases and Reductions to Movement Speed also,  apply to Energy Shield Recharge Rate"]
  amulet:
    base: Gold Amulet
    mods: [+Level of all Minion Skills, +All Attributes, Energy Shield]
  ring1:
    base: Topaz Ring
    mods: [Minion Damaging Ailment Magnitude, Minion Life, Increased Minion Damage, Elemental Resistances]
  ring2:
    unique: "Kalandra's Touch"
  belt:
    base: Heavy Belt
    mods: [Minion Area of Effect, Minion Movement Speed, Minion Life, Elemental Resistances]
  weapon2:
    unique: Saitha's Spear
  offhand2:
    base: Tasalian Focus
    mods: [Exposure Effect, Energy Shield]
gearStages:
  campaign:
    weapon:
      base: Shrine Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage, Minion Life, +Spirit]
      runes: ["Robust Rune: +9 to Strength"]
    offhand:
      base: Omen Crest Shield
      mods: [Elemental Resistances]
      runes: ["Glacial Rune: +14% to Cold Resistance"]
    helmet:
      base: Desert Circlet
      mods: [+Level of all Minion Skills, +Maximum Life]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    body:
      base: Luxurious Robe
      mods: [+Spirit, +Maximum Life, Energy Shield, Elemental Resistances]
      runes: ["Desert Rune: +14% to Fire Resistance", "Glacial Rune: +14% to Cold Resistance"]
    gloves:
      base: Pauascale Gloves
      mods: [+Maximum Life, Elemental Resistances]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    boots:
      base: Bangled Sandals
      mods: [Movement Speed, +Maximum Life, Elemental Resistances]
      runes: ["Storm Rune: +14% to Lightning Resistance"]
    amulet:
      base: Stellar Amulet
      mods: [+Level of all Minion Skills, +Spirit, +Maximum Life, +Intelligence]
    ring1:
      base: Amethyst Ring
      mods: [+Maximum Life, Elemental Resistances]
    ring2:
      base: Amethyst Ring
      mods: [+Maximum Life, Elemental Resistances]
    belt:
      base: Plate Belt
      mods: [+Maximum Life, Elemental Resistances]
    weapon2:
      base: Frenzied Talisman
      mods: [Increased Attack Speed]
  mapping:
    weapon:
      unique: "Trenchtimbre"
      runes: ["Soul Core of Azcapa: +15 to Spirit"]
    offhand:
      base: Shrine Sceptre
      mods: [+Level of all Minion Skills, +Spirit, Increased Allies in presence Damage, Minion Life]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    helmet:
      base: Grinning Mask
      mods: [+Level of all Minion Skills, +Maximum Life, Elemental Resistances, Evasion and Energy Shield]
      runes: ["Bear Idol: 10% increased Area of Effect"]
    body:
      base: Falconer's Jacket
      mods: [Evasion and Energy Shield, Evasion Rating, Energy Shield, +Dexterity, Elemental Resistances]
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Stoat Idol: 5% of Damage taken bypasses Energy Shield"]
    gloves:
      base: Secured Wraps
      mods: [+Maximum Life, Elemental Resistances]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    boots:
      base: Quickslip Shoes
      mods: [Movement Speed, +Maximum Life, Elemental Resistances]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Stellar Amulet
      mods: [+Level of all Minion Skills, +All Attributes, +Maximum Life, Energy Shield]
    ring1:
      base: Sapphire Ring
      mods: [Minion Life, Increased Minion Damage, Elemental Resistances, +Maximum Life]
    ring2:
      base: Gold Ring
      mods: [Minion Life, Increased Minion Damage, +Maximum Life, Elemental Resistances]
    belt:
      base: Heavy Belt
      mods: [Minion Area of Effect, Minion Movement Speed, +Maximum Life, Elemental Resistances]
    weapon2:
      unique: Saitha's Spear
  endgame:
    weapon:
      base: Shrine Sceptre
      mods: [+Level of all Minion Skills, Minion Damaging Ailment Magnitude, +Spirit, Increased Allies in presence Damage, Minion Life]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage"]
    offhand:
      base: Tasalian Focus
      mods: [+Level of all Minion Skills, Energy Shield, +Intelligence]
      runes: ["Ancient Rune of Witchcraft: 40% increased Area of Effect of Curses"]
    helmet:
      base: Ancestral Tiara
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances]
      runes: ["Idol of Ralakesh: 8% increased Reservation Efficiency of Minion Skills"]
    body:
      base: Falconer's Jacket
      mods: [+Spirit, Evasion and Energy Shield, Evasion Rating, Energy Shield, Elemental Resistances, Critical Damage Bonus]
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Soul Core of Ticaba: Hits against you have 50% reduced Critical Damage Bonus"]
    gloves:
      base: Secured Wraps
      mods: [Evasion and Energy Shield, Energy Shield, Evasion Rating, Elemental Resistances]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      base: Daggerfoot Shoes
      mods: [Movement Speed, Evasion and Energy Shield, Evasion Rating, Energy Shield, Elemental Resistances]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Gold Amulet
      mods: [+Level of all Minion Skills, +All Attributes, Energy Shield]
    ring1:
      base: Topaz Ring
      mods: [Minion Damaging Ailment Magnitude, Minion Life, Increased Minion Damage, Elemental Resistances]
    ring2:
      unique: "Kalandra's Touch"
    belt:
      base: Heavy Belt
      mods: [Minion Area of Effect, Minion Movement Speed, Minion Life, Elemental Resistances]
    weapon2:
      unique: Saitha's Spear
    offhand2:
      base: Tasalian Focus
      mods: [Exposure Effect, Energy Shield]
  minmax:
    weapon:
      base: Shrine Sceptre
      mods: [+Level of all Minion Skills, Minion Damaging Ailment Magnitude, +Spirit, Increased Allies in presence Damage, Minion Life]
      runes: ["Primate Idol: Allies in your Presence deal 40% increased Damage", "Rune of the Hunt: Companions deal 30% increased Damage"]
    offhand:
      base: Tasalian Focus
      mods: [+Level of all Minion Skills, Energy Shield, Elemental Resistances]
      runes: ["Perfect Iron Rune: 20% increased Armour, Evasion and Energy Shield", "Ancient Rune of Witchcraft: 40% increased Area of Effect of Curses"]
    helmet:
      base: Ancestral Tiara
      mods: [+Level of all Minion Skills, Energy Shield, +Intelligence]
      runes: ["Bear Idol: 10% increased Area of Effect", "Raven-Touched Shard"]
    body:
      base: Sacrificial Regalia
      mods: [Deflection, Energy Shield, Evasion Rating, Critical Damage Bonus, +Dexterity]
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Soul Core of Ticaba: Hits against you have 50% reduced Critical Damage Bonus"]
    gloves:
      base: Secured Wraps
      mods: [Deflection, Evasion and Energy Shield, Evasion Rating, Energy Shield, Elemental Resistances]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      base: Daggerfoot Shoes
      mods: [Movement Speed, Deflection, Evasion and Energy Shield, Evasion Rating, Energy Shield, Elemental Resistances]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed", "Jiquani's Thesis: Increases and Reductions to Movement Speed also,  apply to Energy Shield Recharge Rate"]
    amulet:
      base: Gold Amulet
      mods: [+Level of all Minion Skills, +All Attributes, Energy Shield, Deflection, Elemental Resistances]
    ring1:
      base: Topaz Ring
      mods: [Minion Damaging Ailment Magnitude, Increased Minion Damage, Minion Life, Elemental Resistances]
    ring2:
      unique: "Kalandra's Touch"
    belt:
      unique: "Mageblood"
    weapon2:
      unique: Saitha's Spear
    offhand2:
      base: Tasalian Focus
      mods: [Exposure Effect, Energy Shield, Fire Resistance]
passives:
  attribute: dex
  path:
    - "Relentless Fallen"
    - "Vile Mending"
    - "Trusted Kinship"
    - "Long Distance Relationship"
    - "Bond of the Ape"
    - "Bond of the Cat"
    - "Enhanced Barrier"
    - "Pure Energy"
    - "Dampening Shield"
    - "First Principle of the Hollow"
    - "Spectral Ward"
    - "First Teachings of the Keeper"
    - "The Hollowkeeper"
    - "Chaos Inoculation"
    - "Explosive Impact"
    - "Crystalline Flesh"
    - "Illuminated Crown"
  ascendancy: [Rupture the Soul, Crystalline Phylactery, Necromantic Conduit, Blackened Heart]
  weaponSet1: [Inspiring Ally, Easy Going, Unspoken Bond, Right Hand of Darkness, Lord of Horrors, Necrotised Flesh]
  weaponSet2: [Overexposure, Stripped Defences, Acceleration, Preservation, Efficient Contraptions]
farming:
  clear: 2
  single: 2
  tank: 3
  speed: 1
  style: minion
  traits: [es, ci, evasion, dot, close]
  adjust:
    ritual: 1
  notes:
    ritual: "The source guide picks Chaos Inoculation partly because chaos immunity is huge in content like Ritual."
---
## How It Works

[[Tame Beast]] captures a giant flying wasp (a Plague Harvester or Gargantuan Wasp), and [[Infernal Legion II]] makes it burn enemies in a large radius around it. When those enemies die, [[Blasphemy]] enables Rupture the Soul to make them explode, and since a minion's damage over time counts as your kill, the explosions use your own increased damage and area. [[Frost Bomb]] and Elemental Weakness lower enemy resistances, Sniper's Mark shocks, and [[Spearfield]] aggravates the ignite on bosses.

Defences combine energy shield and evasion, with [[Ghost Dance]] and [[Convalescence]] for recovery, then Chaos Inoculation in the endgame. Crystalline Phylactery adds two jewel sockets worth of stats (Potent Liquid Ferocity is multiplicative with it), and Necromantic Conduit and Blackened Heart give your companions Unholy Might: 30% of damage as extra chaos, which also feeds Rupture the Soul. No unique is required; Blackflame is cheap and excellent, and Xoph's Pyre takes the build further.

## Leveling

- **Acts 1-2.** [[Skeletal Sniper]] (its command arrow leaves a gas cloud that ignited enemies detonate) and [[Flame Wall]] to ignite. Contagion and Unearth early, Frost Bomb for Exposure. After the King in the Mists, cut Raging Spirits and keep about 10 up; [[Pain Offering]] on bosses.
- **Acts 3-4.** At level 31, cut [[Skeletal Reaver]] and summon as many as possible with one Sniper; swap Minion Splash I for Muster on bosses. In weapon set 2, [[Pounce]] applies Predator's Mark (up to 45% increased damage taken), with Opening Move for fast stuns: no minions summoned and the boss at full life. A Skeletal Storm Mage for Shock only if it replaces one Reaver.
- **The Infernal Legion swap** at level 58, with at least 18 weapon set points and about 34,000 gold (identify and sell rares, do not gamble). Never use Infernal Legion I. Capture both companions **before** the respec, with your minions unsummoned: a Plague Harvester with "Extra Fire Damage" (two spawn by a checkpoint in Khari Crossing, north-east of the Khari Bazaar; do not kill them), and a Diretusk Boar with "All Damage Shocks" at the Troubled Camp in the Infested Barrens (Act 3). Do not chase perfect modifiers yet.

## Playstyle

**Mapping.** Walk through packs and let the wasp burn them; Rupture the Soul does the rest.

**Bossing.** Let the companion reach the boss to ignite it first (the ignite persists when you swap weapons), then Frost Bomb and Sniper's Mark, then Spearfield to aggravate the ignite (it is a chance: the boss takes about twice the damage once it works) and to trigger Sniper's Mark, whose shocked ground you can check on the boss. You can pre-cast Frost Bomb where the boss spawns.

## Companions

**Where to find them.** Respawning at a campaign checkpoint rerolls the modifiers of guaranteed rare beasts: the best method, for the Plague Harvester (Khari Crossing) and Diretusk Boar (Troubled Camp). For other beasts, reset a zone where they spawn (Ctrl+click the entrance or waypoint) until an Essence monster of the right type is near a checkpoint, then respawn: Gargantuan Wasps spawn in the Ashen Forest. In maps, Trenches always has a Gargantuan Wasp: use Hilda's Breeding Season, a Forest biome with Evolutionary Pressures, Rare Beast Modifiers Chance and Apex Predators, and 60%+ monster rarity Waystones; do not complete the map so you can rerun it. Always carry a +1 corrupted Tame Beast with five supports, and open the Market panel to pause and read a beast's modifiers.

**Modifiers.** On the main companion, "All Damage Ignites" is by far the most important. Extra Chaos, Cold or Lightning Damage are then equivalent to Extra Fire: 40% of damage as extra. On the support companion, "All Damage Shocks" (enemies take 20% increased damage, 30% with Overcharge, plus a separate 20% more from Stormfire). Haste Aura (20% attack and cast speed, 10% movement speed) is excellent but cannot roll on fast beasts such as wasps. Elemental Resistance Aura gives 30% resistances in a small radius: good early, not to rely on later.

**The endgame setup** drops the support companion for one Gargantuan Wasp and one Plague Harvester. Avoid Starlight Harvesters (their entrance animation stops damage and breaks Shroud Walker). The Elephant Tortoise has 75% more life, so 75% more DPS, but locks itself in place near enemies unless you keep commanding it or swapping weapons; most players prefer Shroud Walker wasps for clear.

**Fire resistance.** Allocate Vile Mending, Living Death, Minion Fire Resistance and Unspoken Bond to cap your companions' fire resistance against Infernal Legion's self-burn; a Shrine Sceptre with Purity of Fire helps until then.

## Endgame Progression

**Early maps.**
- Energy shield and evasion first, life second. Cap elemental and chaos resistances (a Soul Core of Tacati helps).
- Saitha's Spear in weapon set 2 is cheap and very strong: buy one that kept "(25-40)% chance to Aggravate Bleeding on Hit" and "Aggravating any Bleeding with this Weapon also Aggravates all Ignites". Aggravated ignites deal 100% more damage.
- A +1 minion levels Trenchtimbre replaces the shield (a +1 roll is cheap). Blackflame gives enemies under Withering Presence 90% increased damage taken. Omen of Putrefaction is an early route to a +2 minion helmet. The sceptre's modifiers matter far more than its base.

**Red maps.**
- Energy shield over life, a +2 minion Trenchtimbre, and minion belts and rings from the Genesis Tree (increased minion area of effect matters most on the belt).
- A Bear Idol adds generic area of effect for bigger Rupture the Soul explosions. Instill Warlord Leader on the amulet. Greater Desert Runes fill resistance gaps.

**Endgame.**
- Chaos Inoculation: life and chaos resistance stop mattering. The sceptre must be a Purity of Fire Shrine Sceptre, or allocate Living Death.
- A focus with +2 minion levels replaces the Trenchtimbre for a lot of energy shield, with an Ancient Rune of Witchcraft for a bigger Blasphemy. A second focus for weapon set 2 scales Frost Bomb's Exposure; until then, right-click the lock icon to copy your focus over.
- "Minions have increased Magnitude of Damaging Ailments" on rings and sceptre is huge. Gigantic Following anointed frees the Hulking Minions slot. Cadigan's Epiphany adds a jewel in the gloves. Lavianga's Spirits offsets Necromantic Conduit's mana drain.
- Transcendent Limbs (deflection, presence area, evasion, stun threshold) cost nothing as long as you do not die, but respawning at a checkpoint removes them: get them after farming your companions.

**Min-max.** Mageblood with Jade, Stibnite and Quicksilver (Gold if your resistances stay at 95% each for Exposure, Bismuth if they do not), "Gain Deflection equal to % of Evasion Rating" on gloves, boots and body armour, Jiquani's Thesis, a Raven-Touched Shard for a second instilled notable, and Sacrificial Regalia for +1 to corrupted gems (its physical-as-chaos conversion actually makes you tankier to physical hits; craft it with Astrid's Creativity).

## Gear Priorities

+ minion levels and "Minions have increased Magnitude of Damaging Ailments" on sceptre and rings, energy shield and evasion on armour, then companion damage. "Companions deal increased Damage" scales Rupture the Soul directly through Inspiring Ally, better than generic minion or presence damage.

## FAQ

**Why Chaos Inoculation over Eternal Life?** Eternal Life with Soulless Form and Heavy Buffer (15% damage reduction) is used while progressing. Chaos immunity is huge in content like Ritual and frees gear suffixes and ascendancy points for more damage and defence.

**Why are some explosions bigger?** When your companion kills with its ignite, you are the source of the kill, so Rupture the Soul uses your increased damage and area and your on-kill effects. Kills from its basic attack use its own, much larger minion area of effect.
