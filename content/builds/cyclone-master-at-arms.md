---
title: Cyclone Master at Arms
class: Duelist
ascendancy: Master at Arms
author: Exile Codex
updated: 2026-12-25
patch: "1.0"
source:
  title: "Duelist Master at Arms Leveling Guide"
  author: "DarkPirate (Metaroad), from Ronarray's guide"
  url: https://metaroad.gg/poe2/build-guides/duelist-master-at-arms-leveling-guide-poe2-10
  updated: 2026-12-15
summary: "Master at Arms from level 1 to maps: Bloodied Blade into Charged Slash does the campaign, then Cyclone takes over once Greentusk and Wake of Destruction are in hand."
tags: [melee, sword, channelling, physical, league start, leveling]
damage: Physical / Lightning
playstyle: Melee
difficulty: medium
budget: medium
tiers:
  endgame: A
  bossing: B
pros:
  - "Strong clear from act 1 with the Charged Slash spin"
  - "Levels on cheap rare swords"
  - "Many gear options at every stage"
  - "Cyclone hits harder and stops faster since 1.0.1"
cons:
  - "Cyclone feels weak until you own Greentusk and Wake of Destruction"
  - "Stances and charges take practice"
  - "Greentusk only fits in the third weapon set, which this page cannot show"
  - "The source guide is older than patch 1.0.1"
skills:
  - gem: "Cyclone"
    supports: [Rageforged II, Burgeon II, Momentum, Close Combat II]
    weaponSet: 1
    note: "Main skill once you own the uniques; hold it for 6 to 8 seconds, then renew the stances"
  - gem: "Engage"
    supports: [Rapid Attacks I, Rage I]
    note: "Weapon set III with Greentusk: builds Frenzy Charges"
  - gem: "Gladiator's Prowess"
    supports: [Armour Demolisher II, Eroding Sands, Ancestral Advantage]
    note: "Weapon set III: puts you in both stances; only works while dual wielding"
  - gem: "Charged Slash"
    supports: [Lightning Attunement, Elemental Armament II, Ancestral Call I, Living Lightning I]
    weaponSet: 1
    note: "Campaign main skill, used from Ready Stance"
  - gem: "Intimidate"
    supports: [Tireless]
    weaponSet: 1
    note: "Warcry with shockwaves for extra damage"
  - gem: "Herald of Blood"
    supports: [Magnified Area II, Execute II]
    note: "Clears packs; replaces Herald of Ash once Engage gives you Blood Stance"
  - gem: "Berserk"
    supports: [Vitality II]
    note: "Spirit skill added in early maps"
  - gem: "Attrition"
    supports: []
    note: "Helps when bosses take too long"
leveling:
  - name: "Campaign"
    steps:
      - name: "Lvl 1-23"
        skills:
          - gem: "Bloodied Blade"
            supports: [Rage I, Rapid Attacks I]
          - gem: "Charged Slash"
            supports: [Rapid Attacks I, Elemental Armament I, Lightning Attunement]
          - gem: "Sword Slash"
            supports: [Concentrated Area, Brutality I]
          - gem: "Intimidate"
            supports: [Tireless]
          - gem: "Shroud"
          - gem: "Parry"
          - gem: "Herald of Ash"
      - name: "Lvl 23-46"
        skills:
          - gem: "Charged Slash"
            supports: [Lightning Attunement, Elemental Armament II, Rapid Attacks I]
          - gem: "Bloodied Blade"
            supports: [Defensive Stance, Rapid Attacks I, Ancestral Advantage]
          - gem: "Herald of Ash"
            supports: [Magnified Area I]
          - gem: "Intimidate"
            supports: [Tireless]
          - gem: "Shroud"
          - gem: "Parry"
      - name: "Lvl 46-65"
        skills:
          - gem: "Cyclone"
            supports: [Rapid Attacks I, Burgeon I, Ancestral Call I, Close Combat I]
          - gem: "Engage"
            supports: [Rapid Attacks I, Rage I]
          - gem: "Gladiator's Prowess"
            supports: [Defensive Stance, Rapid Attacks I, Rage I, Ancestral Advantage]
          - gem: "Charged Slash"
            supports: [Lightning Attunement, Elemental Armament II, Ancestral Call I, Living Lightning I]
          - gem: "Blade Conduit"
            supports: [Rapid Attacks I]
          - gem: "Echoing Strikes"
          - gem: "Intimidate"
            supports: [Tireless]
          - gem: "Herald of Blood"
            supports: [Magnified Area I]
          - gem: "Attrition"
          - gem: "Shroud"
          - gem: "Parry"
      - name: "Early Endgame"
        skills:
          - gem: "Cyclone"
            supports: [Rageforged II, Burgeon II, Momentum, Close Combat II]
          - gem: "Engage"
            supports: [Rapid Attacks I, Rage I]
          - gem: "Gladiator's Prowess"
            supports: [Armour Demolisher II, Eroding Sands, Ancestral Advantage]
          - gem: "Charged Slash"
            supports: [Lightning Attunement, Elemental Armament II, Ancestral Call I, Living Lightning I]
          - gem: "Intimidate"
            supports: [Tireless]
          - gem: "Herald of Blood"
            supports: [Magnified Area II, Execute II]
          - gem: "Berserk"
            supports: [Vitality II]
          - gem: "Attrition"
campaignChoices:
  relics: charges
  venom: stun
  tawhoa: lightning
  tasalio: cold
  ngamahu: fire
  justice: life
rotations:
  - name: "Campaign"
    steps:
      - gem: "Bloodied Blade"
        label: "Hold until Ready Stance"
      - gem: "Charged Slash"
  - name: "Cyclone"
    steps:
      - gem: "Engage"
      - gem: "Gladiator's Prowess"
        label: "Enter both stances"
      - gem: "Cyclone"
        label: "6 to 8 seconds, then repeat"
gear:
  weapon:
    base: Corroded Longsword
    mods: [Increased Physical Damage, Adds Physical Damage, +Level of all Melee Skills, Increased Attack Speed]
    runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    note: "Weapon set III (not shown): Greentusk with a rare Sickle Sword, or two Greentusk"
  helmet:
    mods: [+Maximum Life, Fire Resistance, Chaos Resistance]
  body:
    mods: [+Maximum Life, +Spirit, Armour, Chaos Resistance]
  gloves:
    mods: [Adds Physical Damage to Attacks, +Level of all Melee Skills, Increased Attack Speed]
  boots:
    unique: Wake of Destruction
  amulet:
    base: Bloodstone Amulet
    mods: [+Level of all Melee Skills, +Maximum Life]
    note: "Anointed with Bestial Rage"
  ring1:
    base: Topaz Ring
    mods: [Adds Physical Damage to Attacks, +Maximum Life, Chaos Resistance, +Strength, +Dexterity]
  ring2:
    base: Amethyst Ring
    mods: [Adds Physical Damage to Attacks, +Maximum Life, +All Attributes]
  belt:
    base: Utility Belt
    mods: [+Maximum Life, Elemental Resistances]
gearStages:
  campaign:
    weapon:
      base: Corroded Longsword
      mods: [Increased Physical Damage, Adds Physical Damage, +Level of all Melee Skills, Increased Attack Speed]
    helmet:
      mods: [+Maximum Life, Armour, Elemental Resistances]
    body:
      mods: [+Maximum Life, Armour, Elemental Resistances]
    gloves:
      mods: [Adds Physical Damage to Attacks, Increased Attack Speed, +Maximum Life, Elemental Resistances]
    boots:
      unique: Wake of Destruction
    amulet:
      mods: [+Attributes, +Level of all Melee Skills]
    ring1:
      base: Iron Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life]
    ring2:
      base: Iron Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life]
    belt:
      base: Rawhide Belt
      mods: [+Maximum Life]
    offhand2:
      base: Aegis Buckler
      mods: []
  mapping:
    weapon:
      base: Corroded Longsword
      mods: [Increased Physical Damage, Adds Physical Damage, +Level of all Melee Skills, Increased Attack Speed]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    helmet:
      mods: [+Maximum Life, Fire Resistance, Chaos Resistance]
    body:
      mods: [+Maximum Life, +Spirit, Armour, Chaos Resistance]
    gloves:
      mods: [Adds Physical Damage to Attacks, +Level of all Melee Skills, Increased Attack Speed]
    boots:
      unique: Wake of Destruction
    amulet:
      base: Bloodstone Amulet
      mods: [+Level of all Melee Skills, +Maximum Life]
    ring1:
      base: Topaz Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life, Chaos Resistance, +Strength, +Dexterity]
    ring2:
      base: Amethyst Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life, +All Attributes]
    belt:
      base: Utility Belt
      mods: [+Maximum Life, Elemental Resistances]
  endgame:
    weapon:
      base: Tyrant Blade
      mods: [Increased Physical Damage, Adds Physical Damage, +Level of all Melee Skills]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    offhand:
      base: Balanced Longsword
      mods: [Increased Physical Damage, Adds Physical Damage, +Level of all Melee Skills]
      runes: ["2× Greater Iron Rune: 18% increased Physical Damage"]
    helmet:
      unique: Blood Price
    body:
      base: Death Mail
      mods: [+Maximum Life, Armour, Armour applies to Elemental Damage, Chaos Resistance]
    gloves:
      base: Titan Mitts
      mods: [+Level of all Melee Skills, Adds Physical Damage to Attacks, Increased Attack Speed, +Maximum Life, Cold Resistance]
    boots:
      base: Dragonscale Boots
      mods: [Movement Speed, +Maximum Life, Elemental Resistances]
      runes: ["Farrul's Rune of the Chase: 5% increased Movement Speed"]
    amulet:
      base: Solar Amulet
      mods: [+Level of all Melee Skills, +Maximum Life]
    ring1:
      unique: "Berek's Grip"
    ring2:
      base: Iron Ring
      mods: [Adds Physical Damage to Attacks, +Maximum Life, +All Attributes, Chaos Resistance]
    belt:
      unique: "Ryslatha's Coil"
passives:
  attribute: str
  path:
    - "Guts and Glory"
    - "Armed to the Teeth"
    - "Overwhelm"
    - "Colossal Weapon"
    - "Curved Weapon"
    - "Battle Dance"
    - "Perpetual Motion"
    - "Crushing Judgement"
    - "Ripping Blade"
    - "Battle Trance"
    - "Tempered Defences"
    - "Finality"
    - "For Battle"
    - "Blazing Arms"
    - "Mass Hysteria"
    - "Devastation"
    - "Heavy Blade"
    - "Authority"
    - "Smash"
    - "Brutal"
    - "Sturdy Metal"
    - "Polished Iron"
    - "Cruel Methods"
    - "Fortifying Blood"
    - "Voracious"
    - "Iron Reflexes"
  ascendancy: [Manifold Master, Formative Years, Traditions of Combat, Defensive Styles]
farming:
  clear: 3
  single: 2
  tank: 2
  speed: 2
  style: melee
  traits: [armour, physical]
---

## How It Works

This guide has two main skills, one after the other.

From level 1, hold [[Bloodied Blade]] until you are in Ready Stance, then use [[Charged Slash]]. The spin hits everything around you and shocks it. Bloodied Blade builds the Rage and gives the stance; Charged Slash does the damage, so level that gem first.

[[Cyclone]] unlocks around level 23, but do not switch yet. It needs three things: [[Greentusk]], [[Wake of Destruction]] and Ancestral Call I. The switch depends on your items, not on your level. Until you own them, Charged Slash finishes the campaign just as well.

With the uniques in hand, [[Engage]] builds Frenzy Charges, [[Gladiator's Prowess]] spends one to put you in Blood Stance and Sand Stance together, and Cyclone benefits from both. Wake of Destruction leaves Shocked Ground behind you, and spinning through it makes Cyclone stronger.

## What 1.0.1 Changed

Cyclone launched weak, which is why the source moved the campaign to Charged Slash. Patch 1.0.1 raised its base damage by about 28% at all levels and made its minimum channel time and its recovery much shorter. The source was last updated on December 15, before the patch, so its advice on when to switch does not take this into account. Greentusk also gained a Verisium upgrade.

## Weapon Sets

Manifold Master comes first in the ascendancy because it gives a third weapon set.

- **Set I:** your two-handed sword, for Cyclone, Charged Slash and everything else.
- **Set II:** during the campaign, a buckler for [[Parry]].
- **Set III:** Greentusk and another one-handed sword, for Engage and Gladiator's Prowess. Lock both skills to this set. Gladiator's Prowess only works with two weapons.

## Playstyle

**Campaign.** Bloodied Blade, Charged Slash, repeat. Add [[Intimidate]] when you want more damage.

**Cyclone.** Engage, Gladiator's Prowess, then Cyclone for 6 to 8 seconds, and start again. While leveling, [[Blade Conduit]] drops Shocked Ground: spin into it at once.

**No Greentusk yet?** [[Hiltless]] also gives you Blood Stance. Otherwise, use Parry, then Bloodied Blade, then your damage skill.

## Passives and Ascendancy

Go straight to Overwhelm, then Devastation and Finality. In maps, take Iron Reflexes to turn your evasion into armour.

Manifold Master first, with Weapon Mastery: Determination. Then Formative Years for [[Blood of the Arena]] and Traditions of Combat. Defensive Styles comes last and lets leeched life overflow.

## Gear Priorities

- **Two-handed sword:** physical damage first, then +levels to melee skills, then attack speed. If you must take an element, take lightning.
- **Boots:** movement speed above all, until Wake of Destruction.
- **Rings and gloves:** flat physical damage first. Attack speed is good on gloves.
- **Everything else:** life, armour and resistances.
- **Early maps:** the build goes fully physical. The source found the elemental version too weak in higher map tiers.
- **Endgame:** two two-handed swords with Giant's Blood, but only when both have +3 or more to melee or attack skills. [[Berek's Grip]] then replaces Wake of Destruction, with [[Ryslatha's Coil]] and [[Blood Price]].

## FAQ

**When should I switch to Cyclone?** When Greentusk, Wake of Destruction and Ancestral Call I are all in hand. The source's planner shows it at level 46-65.

**Can I stay on Charged Slash?** Yes. The source has a separate endgame guide for it, and it stays on the bar here too.

**Which Spirit skill first?** [[Herald of Ash]]. Move to [[Herald of Blood]] once Engage gives you Blood Stance.

**I run out of mana.** Look for mana leech on one ring.
