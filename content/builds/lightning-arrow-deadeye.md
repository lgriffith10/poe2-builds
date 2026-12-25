---
title: Lightning Arrow Deadeye
class: Ranger
ascendancy: Deadeye
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Lightning Arrow Deadeye Build Guide"
  author: "Crouching_Tuna (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/lightning-arrow-deadeye
  updated: 2026-12-20
summary: "Bow build whose Lightning Arrows arc between packs and set off Herald of Thunder bolts, with stacked Lightning Rods for bosses."
tags: [bow, lightning, shock, evasion, ranged]
damage: Lightning
playstyle: Ranged attack
difficulty: medium
budget: medium
tiers:
  starter: B
  endgame: A
  bossing: B
pros:
  - Clears whole screens from a safe distance
  - Herald of Thunder chains kills across packs
  - Rhoa Mount keeps you moving at full speed while shooting
cons:
  - Single target depends on setting up Lightning Rods first
  - Evasion-based defences leave you open to damage over time
  - Squishy on low gear, and expensive to finish
skills:
  - gem: "Lightning Arrow"
    supports: [Fork, Elemental Armament II, Multishot II, Volt, Innervate]
    note: "Main clear skill; fire it at Lightning Rods and tornadoes on bosses"
  - gem: "Lightning Rod"
    supports: [Deliberation, Rapid Attacks II, Multishot II, Elemental Armament II, Rigwald's Ferocity]
    note: "Main single-target damage; stack rods under the boss"
  - gem: "Mirage Deadeye"
    supports: [Lightning Arrow, Prolonged Duration II, Cooldown Recovery II, Elemental Armament II, Electrocute]
    note: "Mirage copy that fires Lightning Arrow alongside you"
  - gem: "Herald of Thunder"
    supports: [Magnified Area II, Lightning Attunement, Elemental Focus, Elemental Armament II, Eonyr's Thunder]
    note: "Lightning bolts when shocked enemies die"
  - gem: "Wind Dancer"
    supports: [Surprise Attack, Magnified Area I]
    note: "Evasion buff"
  - gem: "Ghost Dance"
    supports: [Cooldown Recovery II, Uhtred's Omen]
    note: "Energy shield recovery when hit"
  - gem: "Barrage"
    supports: [Rapid Casting I, Cooldown Recovery II]
    note: "Empowers the next Lightning Arrow or Lightning Rod; use on cooldown"
  - gem: "Tornado Shot"
    supports: [Prolonged Duration II, Elemental Armament II, Overabundance II, Rapid Attacks II]
    note: "Place on bosses, then shoot through it"
  - gem: "Voltaic Mark"
    supports: [Prolonged Duration I, Lightning Mastery]
    note: "Better shocks against bosses"
  - gem: "Rhoa Mount"
    supports: [Minion Mastery, Surprise Attack]
    note: "No movement speed penalty while shooting"
gemPriority:
  skills:
    - label: "Act I"
      gems: [Lightning Arrow, Lightning Rod, Freezing Salvo, Voltaic Mark, Barrage, Electrocuting Arrow]
    - label: "Act Iii"
      gems: [Tornado Shot]
  spirit:
    - label: "Act I"
      gems: [Herald of Thunder]
    - label: "Act Iii"
      gems: [Wind Dancer]
  supports:
    - label: "Act I"
      gems: [Rapid Attacks I, Multishot I, Elemental Armament I, Pierce I, Concentrated Area, Hourglass, Prolonged Duration I]
    - label: "Act Iii"
      gems: [Elemental Armament I, Charged Shots I, Lightning Attunement]
leveling:
  - steps:
      - name: "Act 1"
        skills:
          - gem: "Lightning Arrow"
            supports: [Rapid Attacks I, Pierce I]
          - gem: "Lightning Rod"
            supports: [Multishot I, Concentrated Area]
          - gem: "Herald of Thunder"
            supports: [Magnified Area I, Elemental Armament I]
          - gem: "Barrage"
            supports: [Rapid Casting I]
          - gem: "Freezing Salvo"
            supports: [Hourglass, Execute I]
          - gem: "Voltaic Mark"
            supports: [Prolonged Duration I]
          - gem: "Frost Bomb"
          - gem: "Electrocuting Arrow"
            supports: [Prolonged Duration I, Rapid Attacks I]
      - name: "Act 2"
        skills:
          - gem: "Lightning Arrow"
            supports: [Rapid Attacks I, Pierce I]
          - gem: "Lightning Rod"
            supports: [Multishot I, Concentrated Area]
          - gem: "Herald of Thunder"
            supports: [Elemental Armament I, Electrocute]
          - gem: "Barrage"
            supports: [Rapid Casting I]
          - gem: "Freezing Salvo"
            supports: [Hourglass, Execute I]
          - gem: "Voltaic Mark"
            supports: [Prolonged Duration I]
          - gem: "Frost Bomb"
          - gem: "Electrocuting Arrow"
            supports: [Prolonged Duration I, Rapid Attacks I]
      - name: "Act 3"
        skills:
          - gem: "Lightning Arrow"
            supports: [Lightning Attunement, Charged Shots I, Elemental Armament II, Multishot II]
          - gem: "Lightning Rod"
            supports: [Multishot I, Concentrated Area, Elemental Armament II]
          - gem: "Herald of Thunder"
            supports: [Magnified Area I, Elemental Armament II, Electrocute]
          - gem: "Barrage"
            supports: [Rapid Casting I, Cooldown Recovery I]
          - gem: "Wind Dancer"
            supports: [Surprise Attack, Magnified Area I]
          - gem: "Tornado Shot"
            supports: [Overabundance I, Prolonged Duration I, Elemental Armament II]
          - gem: "Voltaic Mark"
            supports: [Prolonged Duration I, Lightning Mastery]
          - gem: "Tame Beast"
            supports: [Loyalty]
          - gem: "Electrocuting Arrow"
            supports: [Prolonged Duration I, Rapid Attacks I]
      - name: "Endgame"
        skills:
          - gem: "Lightning Arrow"
            supports: [Lightning Attunement, Elemental Armament II, Multishot II, Charged Shots II]
          - gem: "Lightning Rod"
            supports: [Multishot I, Elemental Armament II, Concentrated Area]
          - gem: "Herald of Thunder"
            supports: [Magnified Area II, Elemental Armament II, Electrocute]
          - gem: "Barrage"
            supports: [Cooldown Recovery I, Rapid Casting II]
          - gem: "Wind Dancer"
            supports: [Surprise Attack, Magnified Area I]
          - gem: "Tornado Shot"
            supports: [Elemental Armament II, Prolonged Duration II, Overabundance II]
          - gem: "Voltaic Mark"
            supports: [Prolonged Duration I, Lightning Mastery]
          - gem: "Tame Beast"
            supports: [Loyalty]
          - gem: "Electrocuting Arrow"
            supports: [Prolonged Duration II, Frantic Rapid Attacks]
rotations:
  - name: "Rares"
    steps:
      - gem: "Lightning Rod"
        label: "Stack 20"
      - gem: "Barrage"
        label: "Spam"
      - gem: "Lightning Arrow"
  - name: "Bosses"
    steps:
      - gem: "Tornado Shot"
        label: "Pre-Stack & Maintain"
      - gem: "Lightning Rod"
      - gem: "Voltaic Mark"
        label: "Refresh"
      - gem: "Barrage"
        label: "Spam"
      - gem: "Lightning Arrow"
campaignChoices:
  relics: duration
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: mana
  kaimana: defences
gear:
  weapon:
    base: Gemini Bow
    mods: [Increased Physical Damage, Adds Physical Damage, Adds Lightning Damage, +Level of all Projectile Skills, Increased Attack Speed]
    runes: ["Saqawal's Rune of the Sky: Gain 5% of Damage as Extra Damage of all Elements", "Countess Seske's Rune of Archery: Bow Attacks fire an additional Arrow"]
  offhand:
    base: Volant Quiver
    mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, Projectile Speed, +Level of all Projectile Skills, Increased Attack Speed]
  helmet:
    base: Kamasan Tiara
    mods: [Energy Shield, +Maximum Life, +Intelligence, Lightning Resistance]
    runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
  body:
    base: Corsair Coat
    mods: [Evasion Rating, +Maximum Life, +Dexterity, Fire Resistance, Cold Resistance]
    runes: ["Craiceann's Rune of Recovery: 30% increased Energy Shield Recharge Rate", "Atmohua's Soul Core of Retreat: 40% increased Energy Shield from Equipped Focus"]
  gloves:
    unique: "Hand of Wisdom and Action"
    runes: ["Idol of Sirrius: 8% increased Attack Speed"]
  boots:
    base: Treerunner Shoes
    mods: [Movement Speed, Evasion Rating, Energy Shield, +Maximum Life, +Intelligence, Lightning Resistance]
    runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
  amulet:
    base: Solar Amulet
    mods: [+Spirit, +Level of all Projectile Skills, +Maximum Life, Cold Resistance, Lightning Resistance, Grants a Passive Skill]
  ring1:
    base: Breach Ring
    mods: [Adds Lightning Damage to Attacks, +Maximum Life, +Intelligence, Fire Resistance]
  ring2:
    base: Sapphire Ring
    mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, +Maximum Life, +Intelligence, Fire Resistance, Mana Leech]
  belt:
    base: Heavy Belt
    mods: [+Maximum Life, +Strength, Cold Resistance, Chaos Resistance]
gearStages:
  campaign:
    weapon:
      base: Dualstring Bow
      mods: [Adds Physical Damage, Increased Physical Damage, Adds Lightning Damage, Increased Attack Speed]
      runes: ["2× Greater Storm Rune: Adds 1 to 30 Lightning Damage"]
    offhand:
      base: Volant Quiver
      mods: [Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Level of all Projectile Skills, Projectile Speed, Increased Attack Speed]
    helmet:
      base: Wrapped Cap
      mods: [Elemental Resistances, +Maximum Life, Chaos Resistance]
      runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    body:
      base: Slipstrike Vest
      mods: [+Maximum Life, Elemental Resistances, Evasion Rating]
      runes: ["2× Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Stalking Bracers
      mods: [Adds Lightning Damage to Attacks, Increased Attack Speed, +Maximum Life, Chaos Resistance]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    boots:
      base: Sleek Boots
      mods: [Movement Speed, +Maximum Life, Elemental Resistances, Evasion Rating]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    amulet:
      base: Lunar Amulet
      mods: [+Level of all Projectile Skills, +Maximum Life, Elemental Resistances, Chaos Resistance]
    ring1:
      base: Amethyst Ring
      mods: [+Maximum Life, Adds Physical Damage to Attacks, Elemental Resistances, Chaos Resistance]
    ring2:
      base: Sapphire Ring
      mods: [Adds Physical Damage to Attacks, Elemental Resistances, Fire Resistance, +Maximum Life]
    belt:
      base: Heavy Belt
      mods: [+Maximum Life, +Strength, Chaos Resistance, Cold Resistance]
  mapping:
    weapon:
      base: Gemini Bow
      mods: [Adds Physical Damage, Increased Physical Damage, Adds Lightning Damage, Additional Arrow, Increased Attack Speed]
      runes: ["Saqawal's Rune of the Sky: Gain 5% of Damage as Extra Damage of all Elements", "Countess Seske's Rune of Archery: Bow Attacks fire an additional Arrow"]
    offhand:
      base: Volant Quiver
      mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, +Level of all Projectile Skills, Increased Attack Speed, Projectile Speed]
    helmet:
      base: Kamasan Tiara
      mods: [Energy Shield, +Maximum Life, +Intelligence, Elemental Resistances]
      runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    body:
      base: Corsair Coat
      mods: [Evasion Rating, Energy Shield, Evasion and Energy Shield, +Maximum Life, Elemental Resistances, Chaos Resistance]
      runes: ["Craiceann's Rune of Recovery: 30% increased Energy Shield Recharge Rate", "Atmohua's Soul Core of Retreat: 40% increased Energy Shield from Equipped Focus"]
    gloves:
      base: Vaal Wraps
      mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, Increased Attack Speed, +Maximum Life, Chaos Resistance, Elemental Resistances]
      runes: ["Soul Core of Tacati: +13% to Chaos Resistance"]
    boots:
      base: Treerunner Shoes
      mods: [Movement Speed, Evasion Rating, +Maximum Life, Energy Shield, Elemental Resistances]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Solar Amulet
      mods: [+Spirit, +Level of all Projectile Skills, +Maximum Life, Elemental Resistances, Chaos Resistance, +Attributes]
    ring1:
      base: Breach Ring
      mods: [+Maximum Life, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, Elemental Resistances, Chaos Resistance]
    ring2:
      base: Sapphire Ring
      mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, Fire Resistance, +Maximum Life, Mana Leech]
    belt:
      base: Heavy Belt
      mods: [+Maximum Life, +Strength, Chaos Resistance, Elemental Resistances]
  endgame:
    weapon:
      base: Gemini Bow
      mods: [Increased Physical Damage, Adds Physical Damage, Adds Lightning Damage, +Level of all Projectile Skills, Increased Attack Speed]
      runes: ["Saqawal's Rune of the Sky: Gain 5% of Damage as Extra Damage of all Elements", "Countess Seske's Rune of Archery: Bow Attacks fire an additional Arrow"]
    offhand:
      base: Volant Quiver
      mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, Projectile Speed, +Level of all Projectile Skills, Increased Attack Speed]
    helmet:
      base: Kamasan Tiara
      mods: [Energy Shield, +Maximum Life, +Intelligence, Lightning Resistance]
      runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    body:
      base: Corsair Coat
      mods: [Evasion Rating, +Maximum Life, +Dexterity, Fire Resistance, Cold Resistance]
      runes: ["Craiceann's Rune of Recovery: 30% increased Energy Shield Recharge Rate", "Atmohua's Soul Core of Retreat: 40% increased Energy Shield from Equipped Focus"]
    gloves:
      unique: "Hand of Wisdom and Action"
      runes: ["Idol of Sirrius: 8% increased Attack Speed"]
    boots:
      base: Treerunner Shoes
      mods: [Movement Speed, Evasion Rating, Energy Shield, +Maximum Life, +Intelligence, Lightning Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Solar Amulet
      mods: [+Spirit, +Level of all Projectile Skills, +Maximum Life, Cold Resistance, Lightning Resistance, Grants a Passive Skill]
    ring1:
      base: Breach Ring
      mods: [Adds Lightning Damage to Attacks, +Maximum Life, +Intelligence, Fire Resistance]
    ring2:
      base: Sapphire Ring
      mods: [Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, +Maximum Life, +Intelligence, Fire Resistance, Mana Leech]
    belt:
      base: Heavy Belt
      mods: [+Maximum Life, +Strength, Cold Resistance, Chaos Resistance]
  minmax:
    weapon:
      base: Gemini Bow
      mods: [Increased Physical Damage, Adds Physical Damage, Adds Lightning Damage, Increased Attack Speed, +Level of all Projectile Skills, Chance to Fire Additional Projectiles]
      runes: ["Saqawal's Rune of the Sky: Gain 5% of Damage as Extra Damage of all Elements", "Countess Seske's Rune of Archery: Bow Attacks fire an additional Arrow"]
    offhand:
      unique: "The Thaumic Draw"
    helmet:
      base: Ancestral Tiara
      mods: [+Maximum Mana, Energy Shield, +Intelligence, Chaos Resistance]
      runes: ["Aldur's Legacy: When socketed into a Unique Kalguuran or Ezomyte item, destroys the item to create a Rune imbued with that item's power", "Soul Core of Zalatl: 5% increased maximum Mana"]
    body:
      unique: "Morior Invictus"
      runes: ["The Greatwolf's Rune of Willpower: 15% of Damage is taken from Mana before Life", "4× Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
    gloves:
      unique: "Hand of Wisdom and Action"
      runes: ["Idol of Sirrius: 8% increased Attack Speed"]
    boots:
      base: Daggerfoot Shoes
      mods: [Movement Speed, +Maximum Mana, Evasion and Energy Shield, +Intelligence, Chaos Resistance]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Solar Amulet
      mods: [+Spirit, +Maximum Mana, +Level of all Projectile Skills, Energy Shield, Lightning Resistance, Chaos Resistance]
    ring1:
      base: Breach Ring
      mods: [+Maximum Mana, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, +Intelligence, Elemental Resistances]
    ring2:
      base: Sapphire Ring
      mods: [+Maximum Mana, Adds Physical Damage to Attacks, Adds Lightning Damage to Attacks, +Intelligence, Fire Resistance]
    belt:
      unique: "Headhunter"
passives:
  attribute: dex
  path:
    - "Honed Instincts"
    - "Clean Shot"
    - "Primal Sundering"
    - "Harness the Elements"
    - "Escape Velocity"
    - "Master Fletching"
    - "Catalysis"
    - "Maiming Strike"
    - "Pierce the Heart"
    - "Feathered Fletching"
    - "Coming Calamity"
    - "Inspiring Ally"
    - "Exploit"
    - "Emboldened Avatar"
    - "Forces of Nature"
    - "Flash Storm"
    - "Lightning Rod"
    - "Enhanced Reflexes"
    - "Beastial Skin"
    - "Blinding Strike"
    - "Subterfuge Mask"
    - "Essence of the Mountain"
    - "Step Like Mist"
    - "Mindful Awareness"
    - "Sniper"
    - "Flow Like Water"
    - "Flow State"
    - "Crashing Wave"
    - "Essence of the Storm"
    - "Giantslayer"
    - "Stand and Deliver"
  ascendancy: [Gathering Winds, Projectile Proximity Specialisation, Endless Munitions, Mirage Deadeye]
farming:
  clear: 3
  single: 2
  tank: 1
  speed: 3
  style: ranged
  traits: [evasion]
  adjust:
    breach: 1
  notes:
    breach: "With pierce, one arrow chains its beams several times: that is what makes the build so fast in dense maps and Breaches."
---
## How It Works

[[Lightning Arrow]] hits an enemy and then arcs beams to up to three nearby targets; with pierce, one arrow procs this several times, which is what makes the build so fast in dense maps and Breaches. Shocked enemies that die trigger [[Herald of Thunder]], so packs fall in a chain reaction.

For single target, [[Lightning Rod]] is the real damage source: rods planted under a boss explode whenever another lightning attack hits them, and every extra arrow is one more rod. [[Tornado Shot]] and [[Voltaic Mark]] add damage and stronger shocks on top.

The ascendancy order is Gathering Winds in Act 2 (movement speed, attack speed and evasion), Point Blank in Act 3 (more damage to nearby enemies), Endless Munitions in Act 5 (an extra projectile), then [[Mirage Deadeye]] in the endgame, a mirage that copies your Lightning Arrow.

In 1.0 the source guide plays the reference setup without critical strikes. It scales flat damage and + Projectile levels instead.

## Playstyle

**Campaign.** [[Freezing Salvo]] bursts tanky enemies in the early acts. Lightning Arrow clears, and Lightning Rod with [[Barrage]] kills bosses. Look for flat damage on the bow, quiver, jewellery and gloves, and socket Storm Runes in the bow.

**Mapping.** Ride [[Rhoa Mount]] and fire [[Lightning Arrow]] at every pack; [[Herald of Thunder]] cleans up what is left.

**Bossing.** Place [[Tornado Shot]], keep [[Voltaic Mark]] on the boss, stack around 20 [[Lightning Rod]]s, use [[Barrage]], then fire [[Lightning Arrow]] through the rods and tornadoes.

## Defences

Evasion from [[Wind Dancer]] and the tree avoids most hits, and [[Ghost Dance]] restores energy shield when one lands. Wind Ward reduces the damage of hits that get through. In maps, move to hybrid evasion and energy shield pieces, with a high energy shield helmet for Subterfuge Mask. Ground effects and damage over time get through, so keep moving.

## Endgame Progression

**Hybrid.** First cap resistances and meet attribute requirements, then upgrade the bow, your main source of damage. After that, raise life, energy shield and evasion before red maps.

**Hybrid Endgame.** Swap to [[Hand of Wisdom and Action]] once you have a few Intelligence rolls on your gear. Before that, rare gloves with a lot of flat damage are better. Critical strikes only become worth it with a bow that has both high damage and a good critical chance roll.

**Mana Aspirational.** An expensive variant, still being tested by the source author. [[The Thaumic Draw]] lets the bonuses of [[Archmage]] apply to attacks, so stacking mana becomes damage. Hand of Wisdom and Action fits well, since Intelligence also gives mana. It needs a good [[Morior Invictus]] for mana, Spirit and resistances, and as much energy shield and mana as possible elsewhere. Headhunter is the best mapping belt.

## Gear Priorities

The bow is everything: high physical and elemental damage, an additional arrow and + Projectile levels. Then flat damage to attacks, attack speed and projectile speed on the quiver, with flat damage on gloves and rings. The amulet needs Spirit for the reservations. Fill the rest with life and resistances.

## FAQ

**How do I solve mana?** Mana is a known problem on this build. Get at least one Sapphire jewel with Recover 2% of mana on kill and a "Gain # mana per enemy killed" roll on your bow or quiver. For mapping and regular map bosses, Walker of the Wilds, a mana leech roll and a good mana flask smooth out the rest.

**Which waystone modifiers should I avoid?** Monsters having 50 to 59% increased ailment threshold, and areas with patches of burning ground.

**Why does shock matter so much?** Shocks make enemies take more damage (20% by default, raised by increased shock magnitude, for 4 seconds) and trigger your herald. [[Lightning Arrow]] and [[Lightning Rod]] can shock and freeze, and the chance depends on how big the hit is, so on weaker gear, open fights with [[Voltaic Mark]]. You can confirm the shock by the lightning icon with 20% under the enemy's health bar.

**What jewels should I buy?** Emerald jewels, each with increased bonuses gained from your equipped quiver, paired with stats such as attack speed with bows, projectile damage, chance to chain from terrain, movement speed, elemental damage or damage against rare and unique enemies. You also need at least one Sapphire with Recover 2% of mana on kill.

**What is my attribute priority?** First meet gem requirements, then item base requirements, then put the rest into Intelligence for Hand of Wisdom and Action. Keep enough Strength for your support gems.
