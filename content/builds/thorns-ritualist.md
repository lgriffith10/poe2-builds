---
title: Thorns Ritualist
class: Huntress
ascendancy: Ritualist
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Thorns Ritualist Build Guide"
  author: "shayd (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/thorns-ritualist
  updated: 2026-12-23
summary: "Huntress who levels as a bow and companion Spirit Walker, then becomes a Thorns Ritualist: Prized Pain rings turn every hit of Volcanic Fissure, Brambleslam and Sandblast into Thorns damage, backed by heavy armour."
tags: [thorns, slam, armour, one button, endgame]
damage: Physical
playstyle: Melee
difficulty: hard
budget: high
tiers:
  starter: A
pros:
  - "One button, no combos"
  - "Very high single target damage"
  - "Maximum flat Thorns is easy to reach, and Vengeance gives strong recovery"
cons:
  - "Cannot be played before maps: needs at least two Prized Pain rings"
  - "Two respecs on the way (about 12,000 then 130,000 gold)"
  - "Depends on specific uniques and Thorns rolls on many slots"
skills:
  - gem: "Volcanic Fissure"
    supports: [Brambleslam, Rapid Attacks II, Cooldown Recovery II, Medved's Felling, Kaom's Madness]
    note: "Main skill for packs and bosses; each fissure procs Prized Pain"
  - gem: "Sandblast"
    supports: [Zerphi's Infamy, Expanse, Prolonged Duration II, Eroding Sands, Break Endurance]
    note: "Large Sand Disk around you that keeps proccing Prized Pain; needs Glory, and must be on both weapon sets"
  - gem: "Scavenged Plating"
    supports: [Physical Mastery, Thornskin II, Prolonged Duration II]
    note: "Most of your Thorns; keep 10 stacks by breaking armour"
  - gem: "Blood Rage"
    supports: [Cooldown Recovery II, Mobility, Charge Profusion II]
    note: "Spends Rage for Frenzy Charges, which Sand Scour uses"
  - gem: "Sniper's Mark"
    supports: [Charged Mark, Mark for Death II, Prolonged Duration II, Amplification]
    note: "Shocked ground under the boss: it takes 20% increased damage"
  - gem: "Sand Scour"
    supports: [Rapid Attacks II, Hit and Run, Perpetual Charge]
    note: "Use it once after Sandblast with a Frenzy Charge: it extends Sandblast. Keep it at level 1"
  - gem: "Animus Exchange"
    supports: [Lifetap, Second Wind III, Cooldown Recovery II, Mobility, Rapid Casting II]
    note: "Weapon set 2. Two uses give enough Glory for Sandblast, thanks to Zerphi's Infamy"
  - gem: "Mace Strike"
    supports: [Exploit Weakness]
    note: "Removes Broken Armour so you can break it again and rebuild stacks"
  - gem: "Blood Boil"
    supports: [Pure Brutality, Swift Affliction II, Magnified Area II]
    note: "Small clear bonus"
  - gem: "Charge Regulation"
    supports: []
    note: "More armour and skill speed from your charges"
leveling:
  - name: "Campaign Bows"
    steps:
      - name: "Act 1"
        skills:
          - gem: "Lightning Arrow"
            supports: [Rapid Attacks I, Elemental Armament I]
          - gem: "Lightning Rod"
            supports: [Elemental Armament I, Concentrated Area]
          - gem: "Herald of Thunder"
            supports: [Elemental Armament I]
          - gem: "Freezing Salvo"
            supports: [Hourglass]
          - gem: "Barrage"
      - name: "Act 2"
        skills:
          - gem: "Lightning Arrow"
            supports: [Rapid Attacks I, Elemental Armament II]
          - gem: "Lightning Rod"
            supports: [Elemental Armament II, Concentrated Area]
          - gem: "Herald of Thunder"
            supports: [Elemental Armament II, Concentrated Area]
          - gem: "Electrocuting Arrow"
            supports: [Prolonged Duration I]
          - gem: "Barrage"
          - gem: "Voltaic Mark"
          - gem: "Primal Bounty"
            supports: [Tireless]
      - name: "Early Maps"
        skills:
          - gem: "Volcanic Fissure"
            supports: [Brambleslam, Rapid Attacks II, Seismic Upheaval, Cooldown Recovery II, Magnified Area II]
          - gem: "Sandblast"
            supports: [Expanse, Prolonged Duration II, Eroding Sands, Break Endurance]
          - gem: "Scavenged Plating"
            supports: [Physical Mastery, Thornskin II, Prolonged Duration II]
          - gem: "Sniper's Mark"
            supports: [Charged Mark, Mark for Death II, Amplification]
          - gem: "Blood Rage"
            supports: [Cooldown Recovery II, Charge Profusion II, Mobility]
          - gem: "Sand Scour"
            supports: [Rapid Attacks II, Hit and Run, Perpetual Charge]
          - gem: "Charge Regulation"
          - gem: "Mace Strike"
            supports: [Exploit Weakness]
campaignChoices:
  relics: charges
  venom: ailment
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: defences
gear:
  weapon:
    base: Marauding Mace
    mods: [Gain Damage as Extra Physical, Break Armour Equal to % of Physical Damage, Increased Attack Speed, Accuracy Rating]
    runes: ["Ancient Rune of Shattering: 40% increased effect of Fully Broken Armour"]
  offhand:
    base: Runeforged Tawhoan Tower Shield
    mods: [Physical Thorns Damage, +Maximum Life, Elemental Resistances]
    runes: ["Idol of Greust"]
  helmet:
    base: Runeforged Imperial Greathelm
    mods: [Critical Hit Chance, +Maximum Life, Elemental Resistances]
    runes: ["Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
  body:
    unique: "The Brass Dome"
    runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Warding Rune of Heart: Gain 5% of maximum Life as Extra maximum Runic Ward"]
  gloves:
    base: Runeforged Massive Mitts
    mods: [+Maximum Life, Elemental Resistances]
    runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
  boots:
    unique: "Briarpatch"
    runes: ["Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
  amulet:
    base: Gold Amulet
    mods: [Critical Hit Chance, Elemental Resistances, +Maximum Life]
  ring1:
    unique: "Prized Pain"
  ring2:
    unique: "Prized Pain"
  belt:
    base: Plate Belt
    mods: [Physical Thorns Damage, +Maximum Life, Elemental Resistances]
  weapon2:
    base: Runic Shortsword
    mods: [+Level of all Melee Skills, Increased Armour Break]
    runes: ["Guatelitzi's Soul Core of Endurance: 50% chance when you gain an Endurance Charge to gain an additional Endurance Charge"]
  offhand2:
    unique: "Arvil's Wheel"
    runes: ["Greater Desert Rune: +18% to Fire Resistance"]
gearStages:
  campaign:
    weapon:
      base: Rattling Sceptre
      mods: [+Level of all Minion Skills, Increased Allies in presence Damage]
      runes: ["Adept Rune"]
    offhand:
      base: Array Buckler
      mods: [Elemental Resistances]
      runes: ["Storm Rune: +14% to Lightning Resistance"]
    helmet:
      base: Pariah Mask
      mods: [+Level of all Minion Skills, +Maximum Life]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    body:
      base: Hatungo Garb
      mods: [Evasion and Energy Shield, +Maximum Life, Elemental Resistances]
      runes: ["Glacial Rune: +14% to Cold Resistance", "Resolve Rune: +9 to Intelligence"]
    gloves:
      base: Cambric Wraps
      mods: [+Maximum Life, Elemental Resistances]
      runes: ["Glacial Rune: +14% to Cold Resistance"]
    boots:
      base: Velour Shoes
      mods: [Movement Speed, +Maximum Life, Elemental Resistances]
      runes: ["Glacial Rune: +14% to Cold Resistance"]
    amulet:
      base: Stellar Amulet
      mods: [+Level of all Minion Skills, +Maximum Life, Elemental Resistances]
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
      runes: ["Adept Rune"]
  mapping:
    weapon:
      unique: "Sculpted Suffering"
      runes: ["Ancient Rune of Shattering: 40% increased effect of Fully Broken Armour"]
    offhand:
      base: Noble Tower Shield
      mods: [Physical Thorns Damage, +Maximum Life, Elemental Resistances]
      runes: ["Greater Desert Rune: +18% to Fire Resistance"]
    helmet:
      base: Noble Greathelm
      mods: [Critical Hit Chance, +Maximum Life, Elemental Resistances]
      runes: ["Desert Rune: +14% to Fire Resistance"]
    body:
      base: Heavy Plate
      mods: [Physical Thorns Damage, Armour, Elemental Resistances]
      runes: ["Desert Rune: +14% to Fire Resistance", "Greater Glacial Rune: +18% to Cold Resistance"]
    gloves:
      base: Ancient Mitts
      mods: [+Maximum Life, Elemental Resistances]
      runes: ["Greater Storm Rune: +18% to Lightning Resistance"]
    boots:
      unique: "Briarpatch"
      runes: ["Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
    amulet:
      base: Stellar Amulet
      mods: [Critical Hit Chance, +Maximum Life, Elemental Resistances]
    ring1:
      base: Amethyst Ring
      mods: [+Maximum Life, Elemental Resistances]
    ring2:
      unique: "Prized Pain"
    belt:
      base: Plate Belt
      mods: [Physical Thorns Damage, +Maximum Life, Elemental Resistances]
    weapon2:
      base: Runic Shortsword
      mods: [+Level of all Melee Skills, Increased Armour Break]
      runes: ["Guatelitzi's Soul Core of Endurance: 50% chance when you gain an Endurance Charge to gain an additional Endurance Charge"]
    offhand2:
      unique: "Arvil's Wheel"
      runes: ["Greater Desert Rune: +18% to Fire Resistance"]
  endgame:
    weapon:
      base: Marauding Mace
      mods: [Gain Damage as Extra Physical, Break Armour Equal to % of Physical Damage, Increased Attack Speed, Accuracy Rating]
      runes: ["Ancient Rune of Shattering: 40% increased effect of Fully Broken Armour"]
    offhand:
      base: Runeforged Tawhoan Tower Shield
      mods: [Physical Thorns Damage, +Maximum Life, Elemental Resistances]
      runes: ["Idol of Greust"]
    helmet:
      base: Runeforged Imperial Greathelm
      mods: [Critical Hit Chance, +Maximum Life, Elemental Resistances]
      runes: ["Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
    body:
      unique: "The Brass Dome"
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Warding Rune of Heart: Gain 5% of maximum Life as Extra maximum Runic Ward"]
    gloves:
      base: Runeforged Massive Mitts
      mods: [+Maximum Life, Elemental Resistances]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      unique: "Briarpatch"
      runes: ["Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
    amulet:
      base: Gold Amulet
      mods: [Critical Hit Chance, Elemental Resistances, +Maximum Life]
    ring1:
      unique: "Prized Pain"
    ring2:
      unique: "Prized Pain"
    belt:
      base: Plate Belt
      mods: [Physical Thorns Damage, +Maximum Life, Elemental Resistances]
    weapon2:
      base: Runic Shortsword
      mods: [+Level of all Melee Skills, Increased Armour Break]
      runes: ["Guatelitzi's Soul Core of Endurance: 50% chance when you gain an Endurance Charge to gain an additional Endurance Charge"]
    offhand2:
      unique: "Arvil's Wheel"
      runes: ["Greater Desert Rune: +18% to Fire Resistance"]
  minmax:
    weapon:
      base: Striking Spear
      mods: [Increased Companion Damage, Increased Attack Speed, Gain Damage as Extra Physical, +Dexterity, +Level of all Melee Skills]
      runes: ["Soul Core of Quipolatl: 5% increased Attack Speed", "Warding Rune of Disintegration: Attacks Break Armour equal to 15% of maximum Runic Ward"]
    offhand:
      unique: "Palm of the Dreamer"
      runes: ["Rune of the Hunt: Companions deal 30% increased Damage"]
    helmet:
      base: Runeforged Imperial Greathelm
      mods: [Elemental Resistances, Critical Hit Chance, +Maximum Life, Armour applies to Elemental Damage]
      runes: ["Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
    body:
      unique: "The Brass Dome"
      runes: ["Craiceann's Rune of Warding: 50% reduced effect of Curses on you", "Warding Rune of Heart: Gain 5% of maximum Life as Extra maximum Runic Ward"]
    gloves:
      base: Runeforged Massive Mitts
      mods: [Critical Hit Chance, +Maximum Life, Elemental Resistances, Armour applies to Elemental Damage]
      runes: ["Cadigan's Epiphany: Destroys all Augment Sockets on the item to create a Jewel Socket"]
    boots:
      unique: "Briarpatch"
      runes: ["Soul Core of Citaqualotl: +6% to all Elemental Resistances"]
    amulet:
      base: Gold Amulet
      mods: [+Spirit, Critical Hit Chance, Elemental Resistances, +Maximum Life]
    ring1:
      unique: "Prized Pain"
    ring2:
      unique: "Kalandra's Touch"
    belt:
      base: Plate Belt
      mods: [Physical Thorns Damage, Elemental Resistances, +Maximum Life]
passives:
  attribute: str
  path:
    - "Blur"
    - "Volatile Catalyst"
    - "Cruel Methods"
    - "Spiked Armour"
    - "Vengeance"
    - "Retaliation"
    - "Revenge"
    - "Thornhide"
    - "Barbaric Strength"
    - "Lay Siege"
    - "Nimble Strength"
    - "Splitting Ground"
    - "Dominus' Providence"
    - "Bhatair's Storm"
    - "Protraction"
    - "Vigilance"
    - "Prism Guard"
    - "Unyielding"
  ascendancy: [Unfurled Finger, Mystic Attunement, Corrupted Lifeforce, Wildwood Persistence]
  weaponSet1: [Devastation, Ruination, Battle Fever]
farming:
  clear: 2
  single: 3
  tank: 3
  speed: 2
  style: melee
  traits: [armour, physical]
---
## How It Works

Thorns deal damage back to enemies that hit you, but this build mostly uses them another way. **Prized Pain** rings give a chance on hit to deal your Thorns damage, and the Ritualist (Unfurled Finger and Mystic Attunement, which strengthen jewellery) pushes that chance to 100% with endgame gear. Skills that hit many times are then very strong: each fissure of [[Volcanic Fissure]] and each bramble from Brambleslam procs Prized Pain.

[[Scavenged Plating]] provides a large part of the Thorns as long as it stays at 10 stacks, which means breaking enemy armour all the time. Armour is also the main defence, and Briarpatch boots make Thorns critical hits easy.

[[Sandblast]] was added to the build during the league. It creates a huge Sand Disk around you that hits about 6.5 times per second, and each hit procs Prized Pain. It breaks a lot of armour with Eroding Sands. It costs Glory, which Volcanic Fissure hits generate quickly.

## Leveling

The build cannot work before maps, so the campaign is played differently. Make a Ranger first and beat the Miller to get a bow and [[Lightning Arrow]] for free, then continue on your Huntress.

- **Acts 1 and 2.** Lightning Arrow for clear, [[Lightning Rod]] under tough enemies. [[Freezing Salvo]] with [[Barrage]] bursts the first bosses, then Barrage goes on Lightning Rod. Primal Bounty, from your first Spirit Walker points, adds projectiles after a dodge roll.
- **Act 3 onwards.** Once you have The Natural Order, tame The Mighty Silverfist in the Jungle Ruins with [[Tame Beast]], and only then respec into companions (about 12,000 gold, around level 36). [[Wolf Pack]] and Wild Protector help clear. Look for + Minion levels on the helmet, sceptre and amulet.
- **Early maps.** A Runemastered [[Tyranny's Grip]] is a large boost for companions once you have The Catha's Balance.

**Switch to Thorns** (about 130,000 gold) when you own all of this: at least two Prized Pain rings with 20% or more, a body armour with 1600+ armour and at least tier 2 physical Thorns, physical Thorns on the shield and belt (tier 3 or better), and Briarpatch with 20% movement speed. The source guide does it at level 70, but only the gear matters.

## Playstyle

**Mapping and bosses.** [[Volcanic Fissure]] for everything; keep the cursor near tough enemies, since Brambleslam drops its brambles there. Mark bosses with [[Sniper's Mark]]: the shocked ground makes them take 20% more damage.

**Sandblast.** Use it as soon as you have the Glory, then [[Blood Rage]] at 30 Rage and one [[Sand Scour]] to extend it. In red maps, [[Animus Exchange]] twice in a row gives the Glory by spending life, thanks to [[Zerphi's Infamy]]. Put Animus Exchange on weapon set 2, Volcanic Fissure on set 1 and Sandblast on both: casting Volcanic Fissure then swaps you back by itself.

**Lost Scavenged Plating stacks.** If a boss is already Fully Armour Broken you cannot break it again: one [[Mace Strike]] with Exploit Weakness removes the Broken Armour so you can start over.

## Endgame Progression

**Red maps.** [[The Brass Dome]] for the chest, a Marauding Mace that breaks armour, and tier 1 physical Thorns on the belt and shield. Aim for tier 2 or better critical hit chance on the gloves and helmet. Dangerous Blossom is the best anoint, Shatter Palm the budget one. [[Medved's Felling]] adds attack speed from your Rage but makes Volcanic Fissure cost 6% of your life.

**Endgame, two options.** The gear is nearly the same, only the weapon really changes.
- **Volcanic Fissure and Sandblast.** Tankier thanks to a shield and more Strength, with more single-target damage. Morning Star is the best mace base, and [[Rigwald's Ferocity]] replaces Rapid Attacks II.
- **Spearfield.** [[Spearfield]] covers a huge cone and goes over walls. It wants [[Palm of the Dreamer]], whose shrine makes killed enemies explode in chains. One version uses Split Personality, which is expensive early in a league. Another uses [[The Honoured Dead]] instead, a helmet that also breaks armour.

## Gear Priorities

At least two Prized Pain rings to switch, then three, since Unfurled Finger lets you wear a third. The higher the 15-25% roll the better. Corrupted rings can reach 31%: one at 31% and two at 25% give a 100% chance. Physical Thorns damage on the body armour, shield and belt, the highest tier you can equip. Critical hit chance on the helmet, gloves and amulet. Briarpatch with 20% movement speed.

Weapon: a Runeforged [[Sculpted Suffering]] to start, then a Marauding Mace with attack speed and "gain % of damage as extra physical" from level 76. Local weapon damage does not scale the Prized Pain procs. On weapon set 2, a sword with + Melee levels and [[Arvil's Wheel]] make Sandblast stronger and longer.

## FAQ

**Why not Spearfield right after the switch to Thorns?** Spears are bad at breaking armour, and the fix (Blasphemy with Vulnerability) needs a lot of Spirit and Intelligence. Spearfield also gains far more from Palm of the Dreamer than Volcanic Fissure does.

**How do I keep my Scavenged Plating stacks?** Keep breaking armour with the mace and Sandblast. The Spearfield version uses Blasphemy with Vulnerability instead. Use Mace Strike (Spear Stab with a spear) only when stacks drop on an already broken boss.

**Which damage bonuses scale Prized Pain?** Very few: mainly increased Thorns damage and global physical damage. The Thorns hit is not an attack, so melee damage does nothing for it. The upside is that the damage penalties written on skills do not touch it either.

**When do I respec?** Around level 36 from bow to companions (about 12,000 gold), then once the Thorns gear conditions are met (about 130,000 gold), not at a fixed level. Do not waste gold before that.
