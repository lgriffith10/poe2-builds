---
title: Stormblast Bolts Tactician
class: Mercenary
ascendancy: Tactician
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Stormblast Bolts Tactician Build Guide"
  author: "cptngarbage (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/stormblast-bolts-tactician
  updated: 2026-12-16
summary: "Crossbow Tactician with two buttons: Galvanic Rounds chains lightning through packs, and pre-stacked Stormblast Bolts blown up by a Projected Mirage take bosses apart while Right Where We Want Them keeps everything Pinned."
tags: [crossbow, projectile, lightning, pin, league start]
damage: Lightning / Cold / Fire
playstyle: Ranged
difficulty: easy
budget: medium
tiers: {starter: B}
pros:
  - "Only two buttons: one for packs, one for bosses"
  - "Huge single target burst with Stormblast Bolts"
  - "Pin from Right Where We Want Them shuts down monsters and bosses"
  - "Very mobile"
cons:
  - "Defence relies on crowd control: what you cannot Pin can hurt you"
  - "Trinity needs Painter's Servant with balanced elemental gain"
  - "Crossbow mana is paid per bolt since 1.0 (Galvanic Rounds got about 62% cheaper in 1.0.1), and Galvanic Rounds hits for less than the 1.0 notes announced"
skills:
  - gem: "Galvanic Rounds"
    supports: [Fork, Multishot II, Rapid Clip, Ricochet II, Elemental Penetration]
    weaponSet: 2
    note: "Clear: rapid-fire bolts that shoot chaining lightning beams"
  - gem: "Stormblast Bolts"
    supports: [Elemental Armament II, Concentrated Area, Close Combat II, Deliberation, Elemental Penetration]
    weaponSet: 1
    note: "Single target: bolts stick in the ground, Projected Mirage detonates them"
  - gem: "Herald of Thunder"
    supports: [Elemental Armament II, Magnified Area II, Longshot II, Elemental Focus, Precision II]
    weaponSet: 2
    note: "Extra lightning clear"
  - gem: "Projected Mirage"
    supports: [Explosive Shot, Cooldown Recovery II, Magnified Area II, Prolonged Duration II]
    weaponSet: 1
    note: "Spawns on dodge roll and fires Explosive Shot into the bolts"
  - gem: "Berserk"
    supports: []
    note: "More damage from Rage; it drains life, so run Vitality II"
  - gem: "Trinity"
    supports: [Fire Mastery, Armour Demolisher I, Uhtred's Augury]
    note: "Up to about 70% more damage with an even fire/cold/lightning split (Painter's Servant)"
  - gem: "Eternal Rage"
    supports: [Vitality II]
    note: "Rage for a ranged build, paired with Berserk"
  - gem: "Oil Grenade"
    supports: [Magnified Area II, Potent Exposure, Encroaching Ground, Short Fuse II]
    note: "Exposure until a Perfect Jeweller's Orb makes room for Elemental Penetration"
leveling:
  - name: "Campaign"
    steps:
      - name: "Act 1 Early"
        skills:
          - gem: "Permafrost Bolts"
            supports: [Elemental Armament I, Ice Bite I]
          - gem: "Fragmentation Rounds"
            supports: [Elemental Armament I, Concentrated Area]
          - gem: "Frost Bomb"
          - gem: "Flash Grenade"
          - gem: "Explosive Grenade"
            supports: [Magnified Area I]
      - name: "Act 1 Late"
        skills:
          - gem: "Permafrost Bolts"
            supports: [Elemental Armament I, Ice Bite I]
          - gem: "Fragmentation Rounds"
            supports: [Elemental Armament I, Concentrated Area]
          - gem: "Frost Bomb"
          - gem: "Flash Grenade"
            supports: [Multishot I]
          - gem: "Explosive Grenade"
          - gem: "Herald of Ice"
            supports: [Elemental Armament I, Magnified Area I]
      - name: "Act 2"
        skills:
          - gem: "Permafrost Bolts"
            supports: [Elemental Armament I, Ice Bite I]
          - gem: "Fragmentation Rounds"
            supports: [Elemental Armament I, Concentrated Area]
          - gem: "Flash Grenade"
            supports: [Multishot I]
          - gem: "Herald of Ice"
            supports: [Elemental Armament I, Magnified Area I]
          - gem: "Infernal Cry"
            supports: [Raging Cry]
          - gem: "Freezing Mark"
            supports: [Prolonged Duration I]
          - gem: "Supporting Fire"
            supports: [Bidding I, Brutality I]
      - name: "Act 3+"
        skills:
          - gem: "Permafrost Bolts"
            supports: [Elemental Armament II, Ice Bite II, Double Barrel II]
          - gem: "Fragmentation Rounds"
            supports: [Elemental Armament II, Concentrated Area, Deliberation]
          - gem: "Herald of Ice"
            supports: [Elemental Armament II, Magnified Area I]
          - gem: "Infernal Cry"
            supports: [Raging Cry]
          - gem: "Freezing Mark"
            supports: [Prolonged Duration I]
          - gem: "Supporting Fire"
            supports: [Bidding I, Brutality II]
          - gem: "Stormblast Bolts"
            supports: [Concentrated Area, Elemental Armament II, Deliberation]
          - gem: "Projected Mirage"
            supports: [Explosive Shot, Cooldown Recovery I, Magnified Area II, Prolonged Duration II]
          - gem: "Galvanic Rounds"
            supports: [Elemental Armament II, Multishot II]
          - gem: "Herald of Thunder"
            supports: [Elemental Armament II, Magnified Area II]
      - name: "Early Maps"
        skills:
          - gem: "Galvanic Rounds"
            supports: [Fork, Multishot II, Rapid Clip, Ricochet II, Elemental Penetration]
          - gem: "Stormblast Bolts"
            supports: [Elemental Armament II, Concentrated Area, Close Combat II, Deliberation, Elemental Penetration]
          - gem: "Herald of Thunder"
            supports: [Elemental Armament II, Magnified Area II, Longshot II, Elemental Focus, Precision II]
          - gem: "Projected Mirage"
            supports: [Explosive Shot, Cooldown Recovery II, Magnified Area II, Prolonged Duration II]
          - gem: "Berserk"
          - gem: "Trinity"
            supports: [Fire Mastery, Armour Demolisher I, Uhtred's Augury]
          - gem: "Eternal Rage"
            supports: [Vitality II]
          - gem: "Oil Grenade"
            supports: [Magnified Area II, Potent Exposure, Encroaching Ground, Short Fuse II]
    rotations:
      - name: "Early Clear"
        steps:
          - gem: "Explosive Grenade"
            label: "On large packs"
          - gem: "Permafrost Bolts"
            label: "Shoot until frozen"
          - gem: "Fragmentation Rounds"
            label: "Shoot the frozen monster"
      - name: "Early Bosses"
        steps:
          - gem: "Frost Bomb"
          - gem: "Supporting Fire"
            label: "After ascending"
          - gem: "Permafrost Bolts"
            label: "Shoot until frozen"
          - gem: "Fragmentation Rounds"
            label: "Shoot the frozen boss"
      - name: "Late Campaign Single Target"
        steps:
          - gem: "Stormblast Bolts"
            label: "Pre-stack as the boss emerges"
          - gem: "Projected Mirage"
            label: "Dodge roll to spawn it"
          - gem: "Stormblast Bolts"
            label: "Keep shooting"
rotations:
  - name: "Clear"
    steps:
      - gem: "Galvanic Rounds"
        label: "Hold"
  - name: "Single Target"
    steps:
      - gem: "Stormblast Bolts"
        label: "Pre-stack as the boss emerges"
      - gem: "Projected Mirage"
        label: "Dodge roll to spawn it"
      - gem: "Stormblast Bolts"
        label: "Keep shooting"
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: conversion
gear:
  weapon:
    base: Runemastered Tense Crossbow
    mods: [Increased Physical Damage, +Level of all Projectile Skills, +Level of all Attack Skills, Adds Physical Damage, Adds Cold Damage, Adds Lightning Damage]
    runes: ["2× Iron Rune: 16% increased Physical Damage"]
  helmet:
    base: Warded Helm
    mods: [Elemental Resistances, +Maximum Life, Armour, Armour and Evasion]
    runes: ["Storm Rune: +14% to Lightning Resistance"]
  body:
    unique: "Enfolding Dawn"
    runes: ["Glacial Rune: +14% to Cold Resistance", "Storm Rune: +14% to Lightning Resistance"]
  gloves:
    unique: "Painter's Servant"
    runes: ["Greater Glacial Rune: +18% to Cold Resistance", "Perfect Storm Rune: +22% to Lightning Resistance"]
  boots:
    base: Veteran Sabatons
    mods: [Movement Speed, +Maximum Life, Elemental Resistances]
    runes: ["Rune of Liberation: +0.3 metres to Dodge Roll distance"]
  amulet:
    unique: "Defiance of Destiny"
  ring1:
    base: Prismatic Ring
    mods: [Elemental Resistances, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life]
  ring2:
    base: Prismatic Ring
    mods: [Elemental Resistances, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life]
  belt:
    base: Utility Belt
    mods: [+Maximum Life, Elemental Resistances]
gearStages:
  campaign:
    weapon:
      base: Dyad Crossbow
      mods: [Increased Physical Damage, Adds Physical Damage, Adds Cold Damage, Adds Fire Damage, Adds Lightning Damage, Increased Attack Speed]
      runes: ["Lesser Iron Rune: 14% increased Physical Damage", "Lesser Glacial Rune: Adds 3 to 5 Cold Damage"]
    helmet:
      base: Visored Helm
      mods: [Elemental Resistances, +Maximum Life, Armour, Armour and Evasion]
      runes: ["Lesser Glacial Rune: +10% to Cold Resistance"]
    body:
      base: Rogue Armour
      mods: [Armour, Armour and Evasion, Evasion Rating, +Maximum Life, Elemental Resistances]
      runes: ["Lesser Desert Rune: +10% to Fire Resistance"]
    gloves:
      base: Layered Gauntlets
      mods: [Elemental Resistances, Adds Physical Damage to Attacks, Adds Fire Damage to Attacks, Adds Lightning Damage to Attacks, Adds Cold Damage to Attacks, +Maximum Life]
      runes: ["Lesser Desert Rune: +10% to Fire Resistance"]
    boots:
      base: Braced Sabatons
      mods: [Movement Speed, Elemental Resistances, +Maximum Life]
      runes: ["Lesser Desert Rune: +10% to Fire Resistance"]
    amulet:
      base: Bloodstone Amulet
      mods: [Elemental Resistances, +Level of all Projectile Skills, +Maximum Life]
    ring1:
      base: Ruby Ring
      mods: [Elemental Resistances, Adds Cold Damage to Attacks, Adds Fire Damage to Attacks, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life]
    ring2:
      base: Sapphire Ring
      mods: [Elemental Resistances, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life]
    belt:
      base: Rawhide Belt
      mods: [+Maximum Life, Elemental Resistances]
  mapping:
    weapon:
      base: Runemastered Tense Crossbow
      mods: [Increased Physical Damage, +Level of all Projectile Skills, +Level of all Attack Skills, Adds Physical Damage, Adds Cold Damage, Adds Lightning Damage]
      runes: ["2× Iron Rune: 16% increased Physical Damage"]
    helmet:
      base: Warded Helm
      mods: [Elemental Resistances, +Maximum Life, Armour, Armour and Evasion]
      runes: ["Storm Rune: +14% to Lightning Resistance"]
    body:
      unique: "Enfolding Dawn"
      runes: ["Glacial Rune: +14% to Cold Resistance", "Storm Rune: +14% to Lightning Resistance"]
    gloves:
      unique: "Painter's Servant"
      runes: ["Greater Glacial Rune: +18% to Cold Resistance", "Perfect Storm Rune: +22% to Lightning Resistance"]
    boots:
      base: Veteran Sabatons
      mods: [Movement Speed, +Maximum Life, Elemental Resistances]
      runes: ["Rune of Liberation: +0.3 metres to Dodge Roll distance"]
    amulet:
      unique: "Defiance of Destiny"
    ring1:
      base: Prismatic Ring
      mods: [Elemental Resistances, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life]
    ring2:
      base: Prismatic Ring
      mods: [Elemental Resistances, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life]
    belt:
      base: Utility Belt
      mods: [+Maximum Life, Elemental Resistances]
  endgame:
    weapon:
      base: Desolate Crossbow
      mods: [Increased Physical Damage, Adds Lightning Damage, Increased Elemental Damage with Attacks, +Level of all Attack Skills, Onslaught on Kill]
      runes: ["Saqawal's Rune of the Sky: Gain 5% of Damage as Extra Damage of all Elements", "Soul Core of Topotante: Attacks with this Weapon Penetrate 25% Elemental Resistances"]
    helmet:
      unique: "Constricting Command"
      runes: ["Raven-Touched Shard", "Tzamoto's Soul Core of Ferocity: +4 to Maximum Rage"]
    body:
      unique: "Morior Invictus"
      runes: ["4× Soul Core of Jiquani: 5% increased maximum Life"]
    gloves:
      unique: "Painter's Servant"
      runes: ["Greater Glacial Rune: +18% to Cold Resistance", "Perfect Storm Rune: +22% to Lightning Resistance"]
    boots:
      unique: "Decree of Flight"
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      unique: "Defiance of Destiny"
    ring1:
      base: Refined Breach Ring
      mods: [Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Fire Resistance, Chaos Resistance, +Maximum Life]
    ring2:
      unique: "Kalandra's Touch"
    belt:
      base: Utility Belt
      mods: [+Maximum Life, Elemental Resistances]
passives:
  attribute: str
  path:
    - "Remorseless"
    - "Ricochet"
    - "Overwhelm"
    - "Colossal Weapon"
    - "Specialised Shots"
    - "Reusable Ammunition"
    - "Full Salvo"
    - "Gem Enthusiast"
    - "Efficient Loading"
    - "Crystal Elixir"
    - "Forces of Nature"
    - "Run and Gun"
    - "Spray and Pray"
    - "Sitting Duck"
    - "Lockdown"
    - "Sand in the Eyes"
    - "Acceleration"
    - "Maiming Strike"
    - "Battle Dance"
    - "Light on your Feet"
    - "Blurred Motion"
    - "Battle Trance"
    - "Tempered Defences"
  ascendancy: [A Solid Plan, Suppressing Fire, Right Where We Want Them, Polish That Gear]
  weaponSet1: [Alchemical Oil, Giantslayer]
  weaponSet2: [Adrenaline Rush, Momentum]
farming:
  clear: 3
  single: 3
  tank: 2
  speed: 3
  style: ranged
  traits: [armour, evasion]
---
## How It Works

The build has two jobs and one button for each. [[Galvanic Rounds]] is a rapid-fire crossbow skill whose bolts shoot lightning beams that chain between monsters: that is the whole clear. Against a boss, shoot [[Stormblast Bolts]] into the ground while it spawns, then dodge roll: [[Projected Mirage]] appears and fires [[Explosive Shot]] into the bolts, which all explode at once. In the campaign it holds [[Explosive Grenade]] instead. Stormblast Bolts got 75% more damage in 1.0.

Defence comes from the Tactician. Right Where We Want Them and Suppressing Fire Pin enemies almost as soon as you hit them, and a Pinned monster can neither move nor attack. A Solid Plan halves the spirit cost of persistent buffs, which lets the build run [[Trinity]], [[Eternal Rage]], [[Berserk]], [[Herald of Thunder]] and Projected Mirage at the same time, for up to 195% more damage combined.

In the campaign you level with [[Permafrost Bolts]] to freeze and [[Fragmentation Rounds]] to shatter frozen monsters, and Supporting Fire (the first Tactician point, Unleash Hell!) carries the clear. Stormblast Bolts and Galvanic Rounds come in from Act 3.

## Mana and the 1.0.1 Patch

Since 1.0, crossbows pay mana for each bolt instead of once per reload, and the source warns about it. Patch 1.0.1 cut the cost of several crossbow skills: about 62% less for [[Galvanic Rounds]] and about 10% less for [[Fragmentation Rounds]], which you use in the campaign. The patch notes list no change for Stormblast Bolts or Permafrost Bolts. The source was last updated before that patch, so its mana warning is now out of date for clearing.

## Playstyle

**Weapon sets.** Crossbows load one ammo type at a time, so the source uses both weapon sets with the same crossbow: put one ammo skill on set I and the other on set II, then right-click the I above the weapon in your inventory to copy it to the empty set II (small spikes appear around the frame when it works). Bind Crossbow Shot I and II to your attack keys; the ammo skills themselves are only used to load. At the end of the campaign: Projected Mirage and Stormblast Bolts on set I, Galvanic Rounds and the heralds on set II.

**Packs.** Hold [[Galvanic Rounds]].

**Bosses.** Pre-stack [[Stormblast Bolts]] while the boss emerges, dodge roll to spawn the Mirage, keep shooting.

## Gear Priorities

Damage on the crossbow, the rings and the gloves comes first: physical and elemental flat damage, +levels to projectile skills. Movement speed on boots, then life, armour or evasion and resistances. Two uniques make the build: Painter's Servant gloves split your damage evenly between the three elements so [[Trinity]] keeps its Resonance, and Enfolding Dawn gives the spirit for every buff. The source advises buying both as soon as you find Exalted or Chaos Orbs in the campaign. Its mapping setup wears Defiance of Destiny. Surefooted Sigil and Decree of Flight suit the dodge roll gameplay. Once you can replace Enfolding Dawn, take a high armour chest with at least 30 Spirit.

Later, Constricting Command with 4 fewer enemies required to be Surrounded opens strong passive nodes. Do not switch with a lower roll, and do not overpay for 5 fewer, which does nothing more. Mageblood and Headhunter are chase belts, not requirements.

## FAQ

**Should I put quality on Stormblast Bolts?** No. The source warns that quality makes it miss when combined with [[Trinity]]. Spend it elsewhere. Trinity levels matter more: at level 23 its peak goes from 60% to 70% more damage.

**Why does Trinity keep dropping?** It needs an even split between fire, cold and lightning. "Gain % as extra" modifiers are not converted by Painter's Servant, so an uneven roll (5/10/5) is worse than a smaller even one (5/5/5). Only add a source of gain if you get the same amount of the other two elements.

**My weapon sets are a mess.** Follow the weapon set setup above exactly: the second set must be empty before you copy the crossbow into it. Dying can unload your bolts, so reload before re-engaging.

**Why is Berserk killing me?** It drains life based on your Rage. Run Vitality II and Hard to Kill, or rely on life gained on kill.
