---
title: Stormblast Bolts Tactician
class: Mercenary
ascendancy: Tactician
author: Exile Codex
updated: 2026-12-12
patch: "1.0"
source:
  title: "Stormblast Bolts Tactician Build Guide"
  author: "cptngarbage (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/stormblast-bolts-tactician
  updated: 2026-12-12
summary: "Crossbow Tactician with two buttons: Galvanic Rounds chains lightning through packs, and pre-stacked Stormblast Bolts blown up by a Projected Mirage take bosses apart while Right Where We Want Them keeps everything Pinned."
tags: [crossbow, projectile, lightning, pin, league start]
damage: Lightning / Cold / Fire
playstyle: Ranged
difficulty: easy
budget: medium
pros:
  - "Only two buttons: one for packs, one for bosses"
  - "Huge single target burst with Stormblast Bolts"
  - "Pin from Right Where We Want Them shuts down monsters and bosses"
  - "Very mobile"
cons:
  - "Defence relies on crowd control: what you cannot Pin can hurt you"
  - "Trinity needs Painter's Servant with balanced elemental gain"
  - "Crossbow mana costs are now paid per bolt (unannounced 1.0 change); Galvanic Rounds turned out weaker than the patch notes said"
skills:
  - gem: "Galvanic Rounds"
    supports: [Fork, Multishot II, Rapid Clip, Ricochet II, Elemental Penetration]
    note: "Clear: rapid-fire bolts that shoot chaining lightning beams"
  - gem: "Stormblast Bolts"
    supports: [Elemental Armament II, Concentrated Area, Close Combat II, Deliberation, Elemental Penetration]
    note: "Single target: bolts stick in the ground, Projected Mirage detonates them"
  - gem: "Herald of Thunder"
    supports: [Elemental Armament II, Magnified Area II, Longshot II, Elemental Focus, Precision II]
    note: "Extra lightning clear"
  - gem: "Projected Mirage"
    supports: [Explosive Grenade, Short Fuse II, Cooldown Recovery II, Magnified Area II, Prolonged Duration II]
    note: "Spawns on dodge roll and fires Explosive Grenade into the bolts"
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
    note: "Exposure until a third gem socket allows Elemental Penetration"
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
            supports: [Explosive Grenade, Short Fuse II, Cooldown Recovery I]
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
            supports: [Explosive Grenade, Short Fuse II, Cooldown Recovery II, Magnified Area II, Prolonged Duration II]
          - gem: "Berserk"
          - gem: "Trinity"
            supports: [Fire Mastery, Armour Demolisher I, Uhtred's Augury]
          - gem: "Eternal Rage"
            supports: [Vitality II]
          - gem: "Oil Grenade"
            supports: [Magnified Area II, Potent Exposure, Encroaching Ground, Short Fuse II]
    rotations:
      - name: "Clear"
        steps:
          - gem: "Permafrost Bolts"
            label: "Shoot until Frozen"
          - gem: "Fragmentation Rounds"
            label: "Shoot Frozen Mob"
      - name: "Supplemental Clear"
        steps:
          - gem: "Supporting Fire"
            label: "Use on larger packs"
          - gem: "Explosive Grenade"
            label: "Early Act 1"
      - name: "Single Target"
        steps:
          - gem: "Frost Bomb"
            label: "Use"
          - gem: "Infernal Cry"
          - gem: "Freezing Mark"
          - gem: "Supporting Fire"
          - gem: "Fragmentation Rounds"
            label: "Shoot until Frozen"
          - gem: "Permafrost Bolts"
          - gem: "Fragmentation Rounds"
            label: "Shoot Frozen Mob"
rotations:
  - name: "Clear Ratha's"
    steps:
      - gem: "Shockburst Shards"
        label: "x4"
      - gem: "Shockburst Shards"
        label: "4x"
  - name: "Clear Rampart/Arjuns"
    steps:
      - gem: "Shockburst Shards"
        label: "Shoot Gun"
      - gem: "Shockburst Shards"
        label: "Shoot More Gun"
      - gem: "Shockburst Shards"
        label: "You won't believe this"
      - gem: "Shockburst Shards"
        label: "Hell Yeah"
      - gem: "Shockburst Shards"
        label: "Pew Pew Pew"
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
  helmet:
    base: Warded Helm
    mods: [Elemental Resistances, +Maximum Life, Armour, Armour and Evasion]
  body:
    unique: "Enfolding Dawn"
  gloves:
    unique: "Painter's Servant"
  boots:
    base: Veteran Sabatons
    mods: [Movement Speed, +Maximum Life, Elemental Resistances]
  amulet:
    unique: "Surefooted Sigil"
  ring1:
    base: Prismatic Ring
    mods: [Elemental Resistances, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life]
  ring2:
    base: Prismatic Ring
    mods: [Elemental Resistances, Adds Fire Damage to Attacks, Adds Cold Damage to Attacks, Adds Lightning Damage to Attacks, Adds Physical Damage to Attacks, +Maximum Life]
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

The build has two jobs and one button for each. [[Galvanic Rounds]] is a rapid-fire crossbow skill whose bolts shoot lightning beams that chain between monsters: that is the whole clear. Against a boss, shoot [[Stormblast Bolts]] into the ground while it spawns, then dodge roll: [[Projected Mirage]] appears and fires [[Explosive Grenade]] into the bolts, which all explode at once. Stormblast Bolts got 75% more damage in 1.0.

Defence comes from the Tactician. Right Where We Want Them and Suppressing Fire Pin enemies almost as soon as you hit them, and a Pinned monster can neither move nor attack. A Solid Plan halves the spirit cost of persistent buffs, which lets the build run [[Trinity]], [[Eternal Rage]], [[Berserk]], [[Herald of Thunder]] and Projected Mirage at the same time, for up to 195% more damage combined.

In the campaign you level with [[Permafrost Bolts]] to freeze and [[Fragmentation Rounds]] to shatter frozen monsters, and Supporting Fire (the first Tactician point, Unleash Hell!) carries the clear. Stormblast Bolts and Galvanic Rounds come in from Act 3.

## Playstyle

**Weapon sets.** Crossbows load one ammo type at a time, so the source uses both weapon sets with the same crossbow: put one ammo skill on set I and the other on set II, then right-click the I above the weapon in your inventory to copy it to the empty set II (small spikes appear around the frame when it works). Bind Crossbow Shot I and II to your attack keys; the ammo skills themselves are only used to load. At the end of the campaign: Projected Mirage and Stormblast Bolts on set I, Galvanic Rounds and the heralds on set II.

**Packs.** Hold [[Galvanic Rounds]].

**Bosses.** Pre-stack [[Stormblast Bolts]] while the boss emerges, dodge roll to spawn the Mirage, keep shooting.

## Gear Priorities

Damage on the crossbow, the rings and the gloves comes first: physical and elemental flat damage, +levels to projectile skills. Movement speed on boots, then life, armour or evasion and resistances. Two uniques make the build: Painter's Servant gloves split your damage evenly between the three elements so [[Trinity]] keeps its Resonance, and Enfolding Dawn gives the spirit for every buff. The source advises buying both as soon as you find Exalted or Chaos Orbs in the campaign. Surefooted Sigil (or Decree of Flight) suits the dodge roll gameplay. Later, Constricting Command with 4 fewer allies for Surrounded opens strong passive nodes; 5 fewer does nothing more.

## FAQ

**Why does Trinity keep dropping?** It needs an even split between fire, cold and lightning. "Gain % as extra" modifiers are not converted by Painter's Servant, so an uneven roll (5/10/5) is worse than a smaller even one (5/5/5). Only add a source of gain if you get the same amount of the other two elements.

**My weapon sets are a mess.** Follow the weapon set setup above exactly: the second set must be empty before you copy the crossbow into it. Dying can unload your bolts, so reload before re-engaging.

**Why is Berserk killing me?** It drains life based on your Rage. Run Vitality II and Hard to Kill, or rely on life gained on kill.
