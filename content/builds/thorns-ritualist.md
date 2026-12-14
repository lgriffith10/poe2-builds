---
title: Thorns Ritualist
class: Huntress
ascendancy: Ritualist
author: Exile Codex
updated: 2026-12-12
patch: "1.0"
source:
  title: "Thorns Ritualist Build Guide"
  author: "shayd (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/thorns-ritualist
  updated: 2026-12-11
summary: "Huntress who levels as a bow and companion Spirit Walker, then becomes a Thorns Ritualist: Prized Pain rings turn every hit of Volcanic Fissure and Brambleslam into Thorns damage, backed by heavy armour."
tags: [thorns, slam, armour, one button, endgame]
damage: Physical
playstyle: Melee
difficulty: hard
budget: high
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
    supports: [Brambleslam, Rapid Attacks II, Seismic Upheaval, Cooldown Recovery II, Break Endurance]
    note: "Main skill for packs and bosses; each fissure procs Prized Pain"
  - gem: "Scavenged Plating"
    supports: [Physical Mastery, Thornskin II, Prolonged Duration II]
    note: "Most of your Thorns; keep 10 stacks by breaking armour"
  - gem: "Sniper's Mark"
    supports: [Charged Mark, Mark for Death II, Prolonged Duration II]
    note: "Shocked ground under the boss: it takes 20% increased damage"
  - gem: "Earthshatter"
    supports: [Rapid Attacks II, Brambleslam, Cooldown Recovery II, Seismic Upheaval, Break Endurance]
    note: "Pinnacle bosses that stand still"
  - gem: "Voltaic Barrier"
    supports: [Ahn's Citadel, Kaom's Madness, Magnified Area II, Frantic Rapid Attacks]
    note: "Extra boss damage; needs Ahn's Citadel and Kaom's Madness"
  - gem: "Blood Boil"
    supports: [Thornskin I, Pure Brutality, Swift Affliction II, Magnified Area II]
    note: "Small clear bonus"
  - gem: "Mace Strike"
    supports: [Exploit Weakness]
    note: "Removes Broken Armour so you can break it again and rebuild stacks"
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
          - gem: "Wild Protector"
            supports: [Loyalty, Minion Splash I]
          - gem: "Barrage"
          - gem: "Voltaic Mark"
      - name: "Early Maps"
        skills:
          - gem: "Volcanic Fissure"
            supports: [Brambleslam, Rapid Attacks II, Seismic Upheaval, Cooldown Recovery II, Break Endurance]
          - gem: "Scavenged Plating"
            supports: [Physical Mastery, Thornskin II, Prolonged Duration II]
          - gem: "Sniper's Mark"
            supports: [Charged Mark, Mark for Death II, Prolonged Duration II]
          - gem: "Earthshatter"
            supports: [Rapid Attacks II, Brambleslam, Cooldown Recovery II, Seismic Upheaval, Break Endurance]
          - gem: "Voltaic Barrier"
            supports: [Ahn's Citadel, Kaom's Madness, Magnified Area II, Frantic Rapid Attacks]
          - gem: "Blood Boil"
            supports: [Thornskin I, Pure Brutality, Swift Affliction II, Magnified Area II]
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
    unique: "Sculpted Suffering"
  offhand:
    base: Noble Tower Shield
    mods: [Physical Thorns Damage, +Maximum Life, Elemental Resistances]
  helmet:
    base: Noble Greathelm
    mods: [Critical Hit Chance, +Maximum Life, Elemental Resistances]
  body:
    base: Heavy Plate
    mods: [Physical Thorns Damage, Armour, Elemental Resistances]
  gloves:
    base: Ancient Mitts
    mods: [+Maximum Life, Elemental Resistances]
  boots:
    unique: "Briarpatch"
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
    - "Ruination"
    - "Devastation"
    - "Battle Fever"
  ascendancy: [Unfurled Finger, Mystic Attunement, Corrupted Lifeforce, Wildwood Persistence]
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

[[Scavenged Plating]] provides most of the Thorns as long as it stays at 10 stacks, which means breaking enemy armour all the time. Armour is also the main defence, and Briarpatch boots make Thorns critical hits easy.

The build cannot work before maps, so the campaign is played differently: [[Lightning Arrow]] with a bow up to Act 3, then a Spirit Walker with companions centred on The Mighty Silverfist (tamed in the Jungle Ruins with [[Tame Beast]]). Switch to Thorns once you own at least two Prized Pain rings (23%+ rolls), a 1600+ armour chest with physical Thorns, physical Thorns on the shield and belt, and Briarpatch. At the endgame, Spearfield replaces Volcanic Fissure.

## Playstyle

**Mapping and bosses.** [[Volcanic Fissure]] for everything; keep the cursor near tough enemies, since Brambleslam drops its brambles there. Mark bosses with [[Sniper's Mark]] and drop [[Voltaic Barrier]] on them.

**Lost Scavenged Plating stacks.** If a boss is already Fully Armour Broken you cannot break it again: one [[Mace Strike]] with Exploit Weakness removes the Broken Armour so you can start over.

**Red maps.** Ancestral Cry triggers Volcanic Step when you walk, and its slams also proc Prized Pain. The source fuels it with Animus Exchange (set II) and Zerphi's Infamy; Invigorating Grandeur heals you back after the life cost.

## Gear Priorities

At least two Prized Pain rings (three is ideal), the higher the 15-25% roll the better; corrupted they can reach 31%. Physical Thorns damage on the body armour, shield and belt, the higher the tier the better. Critical hit chance on the helmet, gloves and amulet. Briarpatch with 20% movement speed. Weapon: Sculpted Suffering to start, then a Marauding Mace with attack speed and "gain % of damage as extra physical" from level 76: local weapon damage does not scale the Prized Pain procs. The Brass Dome is the best chest. At the endgame, Palm of the Dreamer makes kills explode.

## FAQ

**Why not Spearfield right after the switch to Thorns?** Spearfield covers a huge cone but needs gear to clear well; the source moves to it at the endgame variant, once Palm of the Dreamer makes kills explode and chain.

**How do I keep my Scavenged Plating stacks?** Keep breaking armour; at the endgame Blasphemy with Vulnerability does it as an aura. Use Mace Strike (Spear Stab at the endgame) only when stacks drop on an already broken boss.

**When do I respec?** A small respec at level 36 (bow to companions), then about 130,000 gold to switch to Thorns once the gear conditions are met, not at a fixed level. Do not waste gold before that.
