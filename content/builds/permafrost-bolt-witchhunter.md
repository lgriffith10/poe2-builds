---
title: Permafrost Bolt Witchhunter
class: Mercenary
ascendancy: Witchhunter
author: Exile Codex
updated: 2026-12-25
patch: "1.0.1"
source:
  title: "Permafrost Bolt Witchhunter Build Guide"
  author: "aer0 (Maxroll)"
  url: https://maxroll.gg/poe2/build-guides/permafrost-bolt-witchhunter-build-guide
  updated: 2026-12-23
summary: "Crossbow Mercenary that freezes packs with Permafrost Bolts and detonates them with Fragmentation Rounds, from level 1 to endgame."
tags: [crossbow, cold, freeze, league starter]
damage: Cold / Physical
playstyle: Ranged attack
difficulty: easy
budget: low
tiers: {starter: A, endgame: B, bossing: B}
tierChanges:
  starter: up
pros:
  - "Very easy campaign"
  - "Same skills from level 1 to 100"
  - "Huge defensive shield from Witchhunter"
cons:
  - "The crossbow playstyle is not for everyone"
  - "Can get overrun with bad positioning"
skills:
  - gem: "Permafrost Bolts"
    supports: [Ice Bite II, Elemental Armament II, Close Combat II, Rapid Attacks II, Projectile Acceleration]
    weaponSet: 1
    note: "Main skill: a spread of bolts that freezes and shatters packs"
  - gem: "Fragmentation Rounds"
    supports: [Elemental Armament II, Cold Attunement, Concentrated Area, Deliberation, Elemental Focus]
    weaponSet: 2
    note: "Explodes frozen enemies; a freeze can be consumed twice on rares and three times on uniques"
  - gem: "Explosive Grenade"
    supports: [Multishot II, Elemental Armament II, Close Combat II, Deliberation, Elemental Penetration]
    weaponSet: 2
    note: "Damage while a boss cannot be frozen again yet"
  - gem: "Herald of Ash"
    supports: [Magnified Area II, Fire Mastery, Elemental Armament II, Fire Attunement]
    note: "First spirit gem; overkill ignites nearby enemies"
  - gem: "Herald of Ice"
    supports: [Cold Attunement, Elemental Armament II, Elemental Focus, Magnified Area II]
    weaponSet: 1
    note: "Cold explosions for clear, on weapon set 1"
  - gem: "Shard Scavenger"
    supports: [Prolonged Duration II, Physical Mastery]
    weaponSet: 2
    note: "Reloads the crossbow and a grenade after Fragmentation Rounds, on weapon set 2"
  - gem: "Wind Dancer"
    supports: [Pin, Pinned, Knockback]
    note: "Evasion, and knocks back enemies that hit you"
  - gem: "Freezing Mark"
    supports: [Mark of Siphoning II, Charged Mark, Lightning Exposure, Efficiency II]
    note: "Faster freezes on bosses; Charged Mark shocks them"
  - gem: "Sorcery Ward"
    supports: [Cold Mastery, Clarity I]
    note: "Shield based on your armour and evasion"
gemPriority:
  skills:
    - label: "1"
      gems: [Permafrost Bolts]
    - label: "2"
      gems: [Fragmentation Rounds]
    - label: "3"
      gems: [Explosive Grenade]
    - label: "4"
      gems: [Freezing Mark]
  spirit:
    - label: ""
      gems: [Herald of Ash]
    - label: ""
      gems: [Shard Scavenger]
    - label: ""
      gems: [Herald of Ice]
    - label: ""
      gems: [Wind Dancer]
  supports:
    - label: ""
      gems: [Ice Bite I]
    - label: ""
      gems: [Concentrated Area]
    - label: ""
      gems: [Elemental Armament I]
    - label: ""
      gems: [Elemental Armament I]
    - label: ""
      gems: [Multishot I]
    - label: ""
      gems: [Magnified Area I]
leveling:
  - name: "Campaign"
    steps:
      - name: "Early Campaign"
        skills:
          - gem: "Permafrost Bolts"
            supports: [Ice Bite I, Elemental Armament I]
          - gem: "Fragmentation Rounds"
            supports: [Elemental Armament I, Concentrated Area]
          - gem: "Explosive Grenade"
            supports: [Multishot I, Magnified Area I]
          - gem: "Herald of Ash"
            supports: [Magnified Area I, Swift Affliction I]
      - name: "Late Campaign"
        skills:
          - gem: "Permafrost Bolts"
            supports: [Ice Bite I, Elemental Armament II, Freeze, Close Combat I]
          - gem: "Fragmentation Rounds"
            supports: [Elemental Armament I, Cold Attunement, Deliberation, Close Combat I]
          - gem: "Explosive Grenade"
            supports: [Multishot I, Magnified Area I, Elemental Armament I, Adhesive Grenades II]
          - gem: "Herald of Ash"
            supports: [Magnified Area I, Elemental Armament I]
          - gem: "Herald of Ice"
            supports: [Magnified Area II, Elemental Armament I, Cold Attunement]
          - gem: "Shard Scavenger"
            supports: [Prolonged Duration I]
          - gem: "Wind Dancer"
          - gem: "Freezing Mark"
            supports: [Charged Mark, Mark of Siphoning II]
          - gem: "Sorcery Ward"
            supports: [Cold Mastery, Clarity I]
      - name: "Early Maps"
        skills:
          - gem: "Permafrost Bolts"
            supports: [Ice Bite II, Elemental Armament II, Close Combat II, Rapid Attacks II, Projectile Acceleration]
          - gem: "Fragmentation Rounds"
            supports: [Elemental Armament II, Cold Attunement, Concentrated Area, Deliberation, Elemental Focus]
          - gem: "Explosive Grenade"
            supports: [Multishot II, Elemental Armament II, Close Combat II, Deliberation, Elemental Penetration]
          - gem: "Herald of Ash"
            supports: [Magnified Area II, Fire Mastery, Elemental Armament II, Fire Attunement]
          - gem: "Herald of Ice"
            supports: [Cold Attunement, Elemental Armament II, Elemental Focus, Magnified Area II]
          - gem: "Shard Scavenger"
            supports: [Prolonged Duration II, Physical Mastery]
          - gem: "Wind Dancer"
            supports: [Pin, Pinned, Knockback]
          - gem: "Freezing Mark"
            supports: [Mark of Siphoning II, Charged Mark, Lightning Exposure, Efficiency II]
          - gem: "Sorcery Ward"
            supports: [Cold Mastery, Clarity I]
    rotations:
      - name: "Single Target"
        steps:
          - gem: "Explosive Grenade"
          - gem: "Freezing Mark"
          - gem: "Permafrost Bolts"
          - gem: "Fragmentation Rounds"
      - name: "Clear"
        steps:
          - gem: "Permafrost Bolts"
          - gem: "Fragmentation Rounds"
rotations:
  - name: "Single Target"
    steps:
      - gem: "Explosive Grenade"
      - gem: "Freezing Mark"
      - gem: "Permafrost Bolts"
      - gem: "Fragmentation Rounds"
  - name: "Clear"
    steps:
      - gem: "Permafrost Bolts"
      - gem: "Fragmentation Rounds"
campaignChoices:
  relics: duration
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
  kaimana: conversion
gear:
  weapon:
    base: Desolate Crossbow
    mods: [Increased Physical Damage, Adds Physical Damage, Increased Attack Speed, +Level of all Projectile Skills, +Crossbow Bolts]
    runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
  helmet:
    base: Freebooter Cap
    mods: [Evasion Rating, +Maximum Life, Deflection]
    runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
  body:
    base: Corsair Coat
    mods: [Evasion Rating, +Maximum Life, Deflection]
    runes: ["2× Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
  gloves:
    base: Polished Bracers
    mods: [Evasion Rating, +Maximum Life, Adds Cold Damage to Attacks]
    runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
  boots:
    base: Drakeskin Boots
    mods: [Movement Speed, Evasion Rating, +Maximum Life, Deflection]
    runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
  amulet:
    base: Bloodstone Amulet
    mods: [+Maximum Life, +Spirit, +Level of all Projectile Skills]
  ring1:
    base: Amethyst Ring
    mods: [+Maximum Life, Adds Cold Damage to Attacks]
  ring2:
    base: Amethyst Ring
    mods: [+Maximum Life, Adds Cold Damage to Attacks]
  belt:
    base: Plate Belt
    mods: [+Maximum Life, Armour]
gearStages:
  campaign:
    weapon:
      base: Blackfire Crossbow
      mods: [Increased Physical Damage, Increased Attack Speed, Adds Physical Damage]
      runes: ["2× Iron Rune: 16% increased Physical Damage"]
    helmet:
      base: Closed Helm
      mods: [Armour and Evasion, +Maximum Life]
      runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    body:
      base: Patchwork Vest
      mods: [+Maximum Life, Evasion Rating]
      runes: ["2× Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Spined Bracers
      mods: [Evasion Rating, Adds Cold Damage to Attacks, +Maximum Life]
      runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    boots:
      base: Stacked Sabatons
      mods: [Deflection, Movement Speed]
      runes: ["Iron Rune: 16% increased Armour, Evasion and Energy Shield"]
    amulet:
      base: Bloodstone Amulet
      mods: [+All Attributes, Evasion Rating]
    ring1:
      base: Amethyst Ring
      mods: [+Maximum Life, Adds Cold Damage to Attacks]
    ring2:
      base: Amethyst Ring
      mods: [Adds Cold Damage to Attacks, +Maximum Life]
    belt:
      base: Linen Belt
      mods: [+Maximum Life]
  mapping:
    weapon:
      base: Desolate Crossbow
      mods: [Increased Physical Damage, Adds Physical Damage, Increased Attack Speed, +Level of all Projectile Skills, +Crossbow Bolts]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    helmet:
      base: Freebooter Cap
      mods: [Evasion Rating, +Maximum Life, Deflection]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    body:
      base: Corsair Coat
      mods: [Evasion Rating, +Maximum Life, Deflection]
      runes: ["2× Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    gloves:
      base: Polished Bracers
      mods: [Evasion Rating, +Maximum Life, Adds Cold Damage to Attacks]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    boots:
      base: Drakeskin Boots
      mods: [Movement Speed, Evasion Rating, +Maximum Life, Deflection]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    amulet:
      base: Bloodstone Amulet
      mods: [+Maximum Life, +Spirit, +Level of all Projectile Skills]
    ring1:
      base: Amethyst Ring
      mods: [+Maximum Life, Adds Cold Damage to Attacks]
    ring2:
      base: Amethyst Ring
      mods: [+Maximum Life, Adds Cold Damage to Attacks]
    belt:
      base: Plate Belt
      mods: [+Maximum Life, Armour]
  endgame:
    weapon:
      base: Desolate Crossbow
      mods: [Increased Physical Damage, Adds Physical Damage, +Level of all Projectile Skills, Increased Attack Speed, +Crossbow Bolts]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    helmet:
      base: Freebooter Cap
      mods: [Evasion Rating, +Maximum Life, Deflection]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    body:
      unique: "Hyrri's Ire"
      runes: ["2× Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    gloves:
      unique: "Sine Aequo"
      runes: ["Idol of Sirrius: 8% increased Attack Speed"]
    boots:
      base: Drakeskin Boots
      mods: [Movement Speed, Evasion Rating, +Maximum Life, Deflection]
      runes: ["Greater Iron Rune: 18% increased Armour, Evasion and Energy Shield"]
    amulet:
      unique: "Yoke of Suffering"
    ring1:
      base: Amethyst Ring
      mods: [+Maximum Life, Adds Cold Damage to Attacks]
    ring2:
      base: Amethyst Ring
      mods: [+Maximum Life, Adds Cold Damage to Attacks]
    belt:
      base: Plate Belt
      mods: [+Maximum Life, Armour]
passives:
  attribute: str
  path:
    - "Remorseless"
    - "Ricochet"
    - "Overwhelm"
    - "Colossal Weapon"
    - "Curved Weapon"
    - "Afterimage"
    - "Gem Enthusiast"
    - "Reusable Ammunition"
    - "Full Salvo"
    - "Efficient Loading"
    - "Giantslayer"
    - "Cull the Hordes"
    - "Bounty Hunter"
    - "Crystal Elixir"
    - "Forces of Nature"
    - "Escape Strategy"
    - "Careful Consideration"
    - "Acceleration"
    - "Maiming Strike"
    - "Escape Velocity"
    - "Freedom of Movement"
    - "Harness the Elements"
    - "Enhanced Reflexes"
    - "Beastial Skin"
    - "Deep Freeze"
    - "Primal Sundering"
  ascendancy: [Pitiless Killer, "Judge, Jury, and Executioner", Obsessive Rituals, Ceremonial Ablution]
  weaponSet1: [Adrenaline Rush, The Spring Hare]
  weaponSet2: [Grenadier, Cluster Bombs]
farming:
  clear: 2
  single: 2
  tank: 2
  speed: 1
  style: ranged
  traits: []
---
## How It Works

[[Permafrost Bolts]] can be used from level 1, so you play the endgame build from the start. Both it and [[Fragmentation Rounds]] fire a spread of bolts, so they hit hardest at close range. Fragmentation Rounds only shine on frozen enemies, but thanks to its built-in pierce you only need one frozen enemy in a pack: the explosions spread to other frozen enemies and chain through the group. [[Shard Scavenger]] then reloads your crossbow instantly after Fragmentation Rounds.

Witchhunter's Pitiless Killer and Judge, Jury, and Executioner speed up kills, while Obsessive Rituals turns armour and evasion into the [[Sorcery Ward]] shield and Ceremonial Ablution makes that shield stop physical and chaos hits too.

Patch 1.0.1 made Fragmentation Rounds about 10% cheaper in mana. The patch notes list no other change to the skills of this build.

## Weapon Swap Setup

1. Lock your crossbow to both weapon sets by right-clicking the Weapon Set I indicator.
2. Put [[Permafrost Bolts]] on set 1, and [[Fragmentation Rounds]] and [[Explosive Grenade]] on set 2.
3. Bind Crossbow Shot I and II to separate keys and load each ammunition once.

You can now fire both in sequence without reloading.

## Playstyle

**Mapping.** Early on, freeze with Permafrost Bolts and finish with Fragmentation Rounds. Later, Permafrost Bolts clear on their own and you save Fragmentation Rounds for rares.

**Bossing.** Apply [[Freezing Mark]], freeze the boss with Permafrost Bolts, then fire Fragmentation Rounds three times: a unique enemy's freeze can be consumed three times, a rare's twice. Bosses resist freezing for a short time afterwards, so throw [[Explosive Grenade]] before you freeze them again. You can also drop grenades just before the boss spawns. [[Wind Dancer]] knocks back enemies that hit you.

## Endgame Progression

**Early maps.**
- Cap resistances and meet attribute requirements first.
- A crossbow with as much flat damage and attack speed as possible.
- Stack evasion: Obsessive Rituals bases the Sorcery Ward shield on it. Then add life and more evasion until red maps feel safe.

**Endgame uniques.**
- **Hyrri's Ire** is the best-in-slot and most important item: it doubles your evasion when you have not been hit in the last 4 seconds, and with it your deflection and the Sorcery Ward shield. The higher your evasion, the less often you get hit and the more often the shield stays up.
- **Yoke of Suffering** gives enemies 80% increased damage taken when they suffer all four elemental ailments. Permafrost Bolt chills and freezes, Charged Mark shocks enemies you freeze with Freezing Mark, and Explosive Grenade ignites on single target. Instill Rhythm of Ice on the amulet, which gives your freezes a chance to be consumed one more time.
- **Sine Aequo** improves freeze uptime and damage: enemies are immobilised when the bar reaches half, roughly doubling freeze uptime on single targets.

## FAQ

**How do I improve my defences?** Stack evasion. Besides avoiding hits, it scales your other layers: Deflect is based on your evasion rating, the [[Sorcery Ward]] shield depends entirely on your evasion, and being hit less lets that shield regenerate faster. The shield caps at 5,000 damage, reached at 16,667 combined armour and evasion. Past that point, invest in Deflection.

**Which gems should get quality first?** [[Permafrost Bolts]] first, for extra projectiles that speed up clearing and freeze tanky enemies, then [[Fragmentation Rounds]], then [[Explosive Grenade]], both for single target damage.

**I don't have enough Spirit for all my buffs, what should I do?** Once you have found an extra Spirit gem, run [[Herald of Ice]] and [[Shard Scavenger]] together through weapon swap: Permafrost Bolts and Herald of Ice on weapon set 1, Fragmentation Rounds and Shard Scavenger on weapon set 2.

**I don't have enough attributes to level all my gems, what can I do?** Rearrange the attribute travel nodes on your tree until the totals, combined with your gear, meet the requirements. If Strength is short, keep [[Herald of Ash]] and [[Overwhelming Presence]] at lower levels.
