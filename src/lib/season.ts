/**
 * The league currently running: challenges with how to complete them, and what its patch added or changed.
 * Texts are written for the site (en/fr); in-game names (bosses, areas, items) stay in English, as in the
 * patch notes. Sources: GGG Content Update 1.0.0 patch notes (pathofexile2.com, 7-8 December 2026), the
 * ExileCon 2026 / full release announcements on pathofexile.com, and league coverage on poe-vault and
 * poe2db.tw, December 2026; 1.0.1 patch notes (23 December 2026); challenge list from poe2db.tw and theclick.gg.
 */
import type { Locale } from "@/i18n/config";

type Text = { en: string; fr: string };

export type ChallengePhase = "campaign" | "maps" | "endgame";
export type ChallengeDifficulty = "easy" | "medium" | "hard";

export interface Challenge {
  id: string;
  /** In-game name. */
  name: string;
  goal: Text;
  phase: ChallengePhase;
  difficulty: ChallengeDifficulty;
  /** Sub-objectives, ticked one by one. `need` is how many count when fewer than all are required. */
  steps?: { name: string; where?: string }[];
  need?: number;
  /** The objectives come one after the other: shown as a path. */
  ordered?: true;
  tips: Text[];
  links?: { href: string; label: Text }[];
}

export const SEASON = {
  name: "Conquerors of Wraeclast",
  patch: "1.0.1",
  /** Launch: 11 December 2026, 11:00 AM PST (19:00 UTC). */
  start: "2026-12-11",
  /** End date, once GGG announces it (null: not announced yet). */
  end: null as string | null,
  notesUrl: "https://pathofexile2.com/community/post/24252",
  storageKey: "season-1.0",
};

/** Cosmetics unlocked by the number of challenges done (only obtainable in this league). */
export const REWARDS: { at: number; name: string; kind: Text }[] = [
  { at: 2, name: "Lordsworn Boots", kind: { en: "Boots", fr: "Bottes" } },
  { at: 4, name: "Lordsworn Gloves", kind: { en: "Gloves", fr: "Gants" } },
  { at: 6, name: "Lordsworn Body Armour", kind: { en: "Body armour", fr: "Armure de corps" } },
  { at: 8, name: "Lordsworn Helmet", kind: { en: "Helmet", fr: "Casque" } },
];

export const MECHANIC: Text[] = [
  {
    en: "You join Varric and his mercenaries to conquer Wraeclast. In every campaign area, monsters guard small caches of supplies: kill them, take the supplies and bring them back to Varric to plan the next battle. Over 70 new points of interest along the campaign let you recruit troops and take on unique missions.",
    fr: "Vous rejoignez Varric et ses mercenaires pour conquérir Wraeclast. Dans chaque zone de la campagne, des monstres gardent de petites caches de provisions : tuez-les, prenez les provisions et rapportez-les à Varric pour préparer la bataille suivante. Plus de 70 nouveaux points d'intérêt le long de la campagne permettent de recruter des troupes et de faire des missions uniques.",
  },
  {
    en: "Battles are fought with an army you build: each unit type has strengths and weaknesses, so pick your troops for the fight ahead. You place them on the battlefield, then fight alongside them, pushing into the enemy's back line to take down its strongest fighters.",
    fr: "Les batailles se jouent avec une armée que vous constituez : chaque type d'unité a ses forces et ses faiblesses, choisissez donc vos troupes selon le combat. Vous les placez sur le champ de bataille, puis vous combattez avec elles en perçant la ligne arrière ennemie pour abattre ses meilleurs combattants.",
  },
  {
    en: "In the endgame, a new storyline asks you to stop the awakening of the ancient Blood Lord. With Varric you build a stronghold for one of three factions (Ezomyte, Karui or Maraketh), each with its own fortress style and unique troops. Conquered castles hide treasury rooms with gold, items and a new crafting material that reforges an item: unwanted modifiers are replaced by random fractured modifiers, which stay locked even through later crafts.",
    fr: "En endgame, une nouvelle histoire vous demande d'empêcher le réveil de l'ancien Blood Lord. Avec Varric, vous bâtissez une forteresse pour l'une des trois factions (Ezomyte, Karui ou Maraketh), chacune avec son style de fortification et ses troupes uniques. Les châteaux conquis cachent des salles du trésor avec de l'or, des objets et un nouveau matériau de craft qui reforge un objet : les modificateurs indésirables sont remplacés par des modificateurs fracturés aléatoires, qui restent verrouillés même lors des crafts suivants.",
  },
  {
    en: "Up to three commanders run the Atlas for you in real time: give each one troops, Waystones and, if you like, Tablets, and their army clears maps and brings back the loot (not the gold). Patch 1.0.1 lowered the power they need, and a commander stopped for lack of troops now starts again by itself.",
    fr: "Jusqu'à trois commandants parcourent l'Atlas à votre place en temps réel : donnez à chacun des troupes, des Waystones et, si vous voulez, des Tablets ; leur armée nettoie les cartes et ramène le butin (pas l'or). Le patch 1.0.1 a réduit la puissance demandée, et un commandant arrêté faute de troupes repart maintenant tout seul.",
  },
  {
    en: "Once the endgame storyline is done, every player of your faction fights together for over 100 castles across the league. Taking a castle from another faction grants bonuses such as increased item rarity and access to special maps with rewarding modifiers, and any castle your faction holds can be used as a starting point to explore the Atlas.",
    fr: "Une fois l'histoire de l'endgame terminée, tous les joueurs de votre faction se battent ensemble pour plus de 100 châteaux sur toute la ligue. Prendre un château à une autre faction donne des bonus comme une rareté des objets augmentée et l'accès à des cartes spéciales aux modificateurs rentables, et tout château tenu par votre faction sert de point de départ pour explorer l'Atlas.",
  },
  {
    en: "The quest The Sovereign of Silas leads to the league's bosses: the Warlords Eldra (Rathmire), Rithva (Lazarin) and Laukoto (Morukoa), then Sevira, Sovereign of Silas, in The Sanguar Sanctuary. Since 1.0.1, Sevira has 50% more life, drops as much as the other pinnacle bosses and allows unlimited revives, but you can no longer pause the fight. Warlords can only be Beckoned in maps of tier 15 and above.",
    fr: "La quête The Sovereign of Silas mène aux boss de la ligue : les Warlords Eldra (Rathmire), Rithva (Lazarin) et Laukoto (Morukoa), puis Sevira, Sovereign of Silas, dans The Sanguar Sanctuary. Depuis la 1.0.1, Sevira a 50 % de vie en plus, donne autant de butin que les autres boss pinacles et autorise des résurrections illimitées, mais le combat ne peut plus être mis en pause. Les Warlords ne peuvent être Beckoned que dans des cartes de tier 15 et plus.",
  },
];

/** The eight league challenges, in the game's order. Phase, difficulty and tips are ours. */
export const CHALLENGES: Challenge[] = [
  {
    id: "the-general",
    name: "The General",
    goal: {
      en: "Complete the five Conquerors of Wraeclast missions of the campaign, one per act from Act 1 to Act 5.",
      fr: "Terminez les cinq missions Conquerors of Wraeclast de la campagne, une par acte de l'acte 1 à l'acte 5.",
    },
    phase: "campaign",
    difficulty: "easy",
    steps: [
      { name: "Ogham Prison", where: "Act 1" },
      { name: "Arid Reservoir", where: "Act 2" },
      { name: "Azak Village", where: "Act 3" },
      { name: "Raider Village", where: "Act 4" },
      { name: "Heretical Temple", where: "Act 5" },
    ],
    ordered: true,
    tips: [
      {
        en: "Bring the supplies you find in each area back to Varric: they pay for launching the missions.",
        fr: "Rapportez à Varric les provisions trouvées dans chaque zone : elles servent à lancer les missions.",
      },
    ],
  },
  {
    id: "the-collector",
    name: "The Collector",
    goal: {
      en: "Collect the boons of 14 campaign landmarks.",
      fr: "Récupérez les bonus de 14 lieux marquants de la campagne.",
    },
    phase: "campaign",
    difficulty: "easy",
    steps: [
      { name: "Beira of the Rotten Pack", where: "Clearfell" },
      { name: "The King in the Mists", where: "Freythorn" },
      { name: "Candlemass, the Living Rite", where: "Ogham Manor" },
      { name: "Medallion", where: "Valley of the Titans" },
      { name: "Sisters of Garukhan", where: "Spires of Deshar" },
      { name: "Ignagduk, the Bog Witch", where: "Azak Bog" },
      { name: "Venom Draught", where: "Venom Crypts" },
      { name: "Blackjaw, the Remnant", where: "Jiquani's Machinarium" },
      { name: "Great White One", where: "Whakapanu Island" },
      { name: "Goddess of Justice", where: "Abandoned Prison" },
      { name: "Navali's Rest", where: "Eye of Hinekora" },
      { name: "Ancestral Tattoos", where: "Halls of the Dead" },
      { name: "Waterwheel", where: "The Cisterns" },
      { name: "Source of the Blight", where: "Blighted Crypt" },
    ],
    tips: [
      {
        en: "Take each boon as you pass through its area, so you do not have to come back later.",
        fr: "Prenez chaque bonus en traversant sa zone, pour ne pas avoir à y revenir plus tard.",
      },
    ],
  },
  {
    id: "the-ascendent",
    name: "The Ascendent",
    goal: {
      en: "Earn all 8 Ascendancy Points by completing the Trials of Ascendancy.",
      fr: "Obtenez les 8 points d'ascendance en terminant les Trials of Ascendancy.",
    },
    phase: "maps",
    difficulty: "medium",
    steps: [
      { name: "First Trial" },
      { name: "Second Trial" },
      { name: "Third Trial" },
      { name: "Final Trial" },
    ],
    ordered: true,
    tips: [],
  },
  {
    id: "the-master",
    name: "The Master",
    goal: { en: "Reach level 90.", fr: "Atteignez le niveau 90." },
    phase: "maps",
    difficulty: "medium",
    tips: [],
  },
  {
    id: "the-commander",
    name: "The Commander",
    goal: {
      en: "Fully upgrade your castle: 23 upgrades for the faction you chose.",
      fr: "Améliorez entièrement votre château : 23 améliorations pour la faction choisie.",
    },
    phase: "endgame",
    difficulty: "hard",
    steps: [
      { name: "Karui: 23 upgrades" },
      { name: "Ezomyte: 23 upgrades" },
      { name: "Maraketh: 23 upgrades", where: "Sekhema" },
    ],
    need: 1,
    tips: [
      {
        en: "Only one faction is needed. Buildings cost Supplies, so keep collecting them on the Atlas.",
        fr: "Une seule faction suffit. Les bâtiments coûtent des provisions : continuez à en ramasser sur l'Atlas.",
      },
    ],
  },
  {
    id: "the-forgemaster",
    name: "The Forgemaster",
    goal: {
      en: "Use 12 of the 17 reforging currencies of the league.",
      fr: "Utilisez 12 des 17 monnaies de reforge de la ligue.",
    },
    phase: "endgame",
    difficulty: "medium",
    steps: [
      { name: "Sanguar Resin", where: "Weapon, Quiver" },
      { name: "Crimson Iron", where: "Weapon, Quiver" },
      { name: "Sanguine Iron", where: "Weapon, Quiver" },
      { name: "Sovereign Iron", where: "Weapon, Quiver" },
      { name: "Sanguar Thread", where: "Armour, Belt" },
      { name: "Scarlet Hide", where: "Armour, Belt" },
      { name: "Incurable Hide", where: "Armour, Belt" },
      { name: "Undying Hide", where: "Armour, Belt" },
      { name: "Sanguar Oil", where: "Amulet, Ring" },
      { name: "Vermilion Gold", where: "Amulet, Ring" },
      { name: "Auric Gold", where: "Amulet, Ring" },
      { name: "Eternal Gold", where: "Amulet, Ring" },
      { name: "Raw Bloodstone", where: "Jewel" },
      { name: "Bloodvial of Komaki", where: "Weapon" },
      { name: "Bloodvial of Eldra", where: "Armour" },
      { name: "Bloodvial of Rithva", where: "Amulet, Ring" },
      { name: "Bloodvial of Sevira", where: "Amulet, Belt" },
    ],
    need: 12,
    tips: [
      {
        en: "Each currency only works on its own item types. Patch 1.0.1 fixed Sanguar Resin, Sanguar Thread and Sanguar Oil in this challenge.",
        fr: "Chaque monnaie ne marche que sur ses types d'objets. Le patch 1.0.1 a corrigé Sanguar Resin, Sanguar Thread et Sanguar Oil dans ce défi.",
      },
    ],
  },
  {
    id: "the-wayfarer",
    name: "The Wayfarer",
    goal: { en: "Complete three of the six league objectives.", fr: "Accomplissez trois des six objectifs de ligue." },
    phase: "endgame",
    difficulty: "medium",
    steps: [
      { name: "Complete 5 Maps within a Rite of the Nameless" },
      { name: "Complete a Simulacrum" },
      { name: "Complete a Hive Fortress" },
      { name: "Defeat an Abyssal Depths Boss" },
      { name: "Complete a Grand Expedition" },
      { name: "Defeat Xipocado, Royal Architect", where: "Atziri's Temple" },
    ],
    need: 3,
    tips: [
      {
        en: "Pick the three that suit your build: the other three do not count for anything more.",
        fr: "Choisissez les trois qui conviennent à votre build : les trois autres n'apportent rien de plus.",
      },
    ],
  },
  {
    id: "the-reaper",
    name: "The Reaper",
    goal: {
      en: "Defeat the four Conquerors of Wraeclast bosses.",
      fr: "Battez les quatre boss de Conquerors of Wraeclast.",
    },
    phase: "endgame",
    difficulty: "hard",
    steps: [
      { name: "Laukoto, Warlord of Morukoa", where: "Morukoa" },
      { name: "Rithva, Warlord of Lazarin", where: "Lazarin" },
      { name: "Eldra, Warlord of Rathmire", where: "Rathmire Castle" },
      { name: "Sevira, Sovereign of Silas", where: "The Sanguar Sanctuary" },
    ],
    tips: [
      {
        en: "The quest The Sovereign of Silas leads to all four: the three Warlords first, then Sevira.",
        fr: "La quête The Sovereign of Silas mène aux quatre : les trois Warlords d'abord, puis Sevira.",
      },
      {
        en: "Since 1.0.1 the Sevira fight has unlimited revives, but it can no longer be paused.",
        fr: "Depuis la 1.0.1, le combat contre Sevira a des réapparitions illimitées, mais on ne peut plus le mettre en pause.",
      },
    ],
  },
];

/** What the patch added. */
export const ADDITIONS: { name: string; text: Text }[] = [
  {
    name: "1.0.1: three new Uniques",
    text: {
      en: "The mace Goldshaper, the crossbow Gatecrasher and the talisman Zalatl's Ire can now drop. Eight unique weapons (Redbeak, Greentusk, Winter's Bite…) get a Verisium upgrade.",
      fr: "La masse Goldshaper, l'arbalète Gatecrasher et le talisman Zalatl's Ire peuvent désormais tomber. Huit armes uniques (Redbeak, Greentusk, Winter's Bite…) reçoivent une amélioration au Verisium.",
    },
  },
  {
    name: "1.0.1: two new Supports",
    text: {
      en: "Toxic Residue makes projectiles that cross your poisonous gas clouds poison on hit. Scattered Fragments spreads the fragments of a skill over a wider area.",
      fr: "Toxic Residue fait empoisonner les projectiles qui traversent vos nuages de gaz empoisonnés. Scattered Fragments disperse les fragments d'une compétence sur une zone plus large.",
    },
  },
  {
    name: "1.0.1: league items",
    text: {
      en: "Bat Idol (a Hunting Grounds reward), Enriched Crimson Amulet and Enriched Bloodstone Amulet, Essence of the Sanguar and Bloodbound Essence, two Vampiric Shrines (Romira's Swarming and Reaping Shrine), and shield, focus and buckler modifiers for the Bloodvial of Eldra.",
      fr: "Bat Idol (une récompense des Hunting Grounds), Enriched Crimson Amulet et Enriched Bloodstone Amulet, Essence of the Sanguar et Bloodbound Essence, deux Vampiric Shrines (Romira's Swarming et Reaping Shrine), et des modificateurs de bouclier, focus et buckler pour la Bloodvial of Eldra.",
    },
  },
  {
    name: "Conquerors of Wraeclast",
    text: {
      en: "Challenge league (Standard, Hardcore, Solo Self-Found, private versions too). A Hardcore character that dies continues in the Standard Conquerors of Wraeclast league.",
      fr: "Ligue de défi (Standard, Hardcore, Solo Self-Found, aussi en version privée). Un personnage Hardcore qui meurt continue dans la ligue Standard Conquerors of Wraeclast.",
    },
  },
  {
    name: "Acts 5 and 6",
    text: {
      en: "The end of the campaign, back in Oriath: 24 areas, 18 new Unique Bosses, over 20 new Champion Rare encounters and over 120 new base item types. The Interludes are removed, their content moved elsewhere.",
      fr: "La fin de la campagne, de retour à Oriath : 24 zones, 18 nouveaux boss uniques, plus de 20 nouvelles rencontres de rares champions et plus de 120 nouveaux types de bases. Les interludes disparaissent, leur contenu est déplacé ailleurs.",
    },
  },
  {
    name: "Duelist",
    text: {
      en: "New class with the Knight and Master at Arms Ascendancies, 23 new skills (Cyclone, Earthrend, Rain of Steel, Worldcutter…), over 20 One and Two Hand Sword bases each, and 140 new passives shared with the Mercenary.",
      fr: "Nouvelle classe avec les ascendances Knight et Master at Arms, 23 nouvelles compétences (Cyclone, Earthrend, Rain of Steel, Worldcutter…), plus de 20 bases d'épées à une main et autant à deux mains, et 140 nouveaux passifs partagés avec le Mercenary.",
    },
  },
  {
    name: "Shadow",
    text: {
      en: "New class with the Assassin and Infiltrator Ascendancies, 28 new skills (Blade Vortex, Ethereal Knives, Fire Trap, Viper Strike…), over 20 Dagger and Trap bases each, and 166 new passives shared with the Monk.",
      fr: "Nouvelle classe avec les ascendances Assassin et Infiltrator, 28 nouvelles compétences (Blade Vortex, Ethereal Knives, Fire Trap, Viper Strike…), plus de 20 bases de dagues et autant de pièges, et 166 nouveaux passifs partagés avec le Monk.",
    },
  },
  {
    name: "66 new Uniques",
    text: {
      en: "66 new Unique items (Aegis Aurora, Kaom's Roots, The Wanderer…) and a large number of existing Uniques reworked, many now granting their own skill.",
      fr: "66 nouveaux objets uniques (Aegis Aurora, Kaom's Roots, The Wanderer…) et un grand nombre d'uniques existants refaits, beaucoup donnant désormais leur propre compétence.",
    },
  },
  {
    name: "Lineage and Support gems",
    text: {
      en: "12 new Lineage Supports (Ngamahu's Fire, Hyrri's Draw, Sevira's Malice…) and 70 new Support gems, each tier counted (Abundant Remnants I and II…).",
      fr: "12 nouveaux Lineage Supports (Ngamahu's Fire, Hyrri's Draw, Sevira's Malice…) et 70 nouvelles gemmes de soutien, chaque palier compté (Abundant Remnants I et II…).",
    },
  },
  {
    name: "Other new skills",
    text: {
      en: "Molten Forge (mace), Blood Rage (spear), Spirits of Solerai (Sorceress persistent skill) and Soul Extraction (occult), which removes the new Decay debuff applied by Contagion, Essence Drain or Profane Ritual.",
      fr: "Molten Forge (masse), Blood Rage (lance), Spirits of Solerai (compétence persistante de la Sorceress) et Soul Extraction (occulte), qui retire le nouveau débuff Decay posé par Contagion, Essence Drain ou Profane Ritual.",
    },
  },
  {
    name: "Six new keystones",
    text: {
      en: "Emergency Aid, Trarthan Ingenuity, Arcane Archery (a Wand with a Bow), Withering Disintegration, Indomitable Will and Embrace the Night (Nightguard instead of Spirit).",
      fr: "Emergency Aid, Trarthan Ingenuity, Arcane Archery (une baguette avec un arc), Withering Disintegration, Indomitable Will et Embrace the Night (Nightguard au lieu de l'Esprit).",
    },
  },
  {
    name: "Death Recap",
    text: {
      en: "A new screen showing what killed you.",
      fr: "Un nouvel écran qui montre ce qui vous a tué.",
    },
  },
  {
    name: "Couch Co-op with two accounts",
    text: {
      en: "Local co-op can now use two Path of Exile accounts instead of sharing one, with paneled Trade Market screens for each player.",
      fr: "La coop locale peut désormais utiliser deux comptes Path of Exile au lieu d'un seul partagé, avec un écran de marché séparé pour chaque joueur.",
    },
  },
  {
    name: "macOS and Turkish",
    text: {
      en: "Native macOS support, for both the standalone client and Steam, and a Turkish translation.",
      fr: "Prise en charge de macOS, pour le client autonome comme pour Steam, et traduction en turc.",
    },
  },
];

/** What the patch changed, by area. */
export const CHANGES: { area: Text; items: Text[] }[] = [
  {
    area: { en: "Patch 1.0.1 (23 December)", fr: "Patch 1.0.1 (23 décembre)" },
    items: [
      {
        en: "Traps: 7 active at once (from 5). Throwing several at a time costs one cooldown and spreads them in an arc. Multitrap and Contingency Plan throw 2 more traps (from 1).",
        fr: "Pièges : 7 actifs à la fois (au lieu de 5). En lancer plusieurs ne coûte qu'un temps de recharge et les répartit en arc. Multitrap et Contingency Plan lancent 2 pièges de plus (au lieu de 1).",
      },
      {
        en: "Swords and daggers: Cyclone deals about 28% more base damage and starts faster, Worldcutter 15% more, Blade Vortex slows you half as much, Shadow Extraction hits harder.",
        fr: "Épées et dagues : Cyclone inflige environ 28 % de dégâts de base en plus et démarre plus vite, Worldcutter 15 % de plus, Blade Vortex ralentit deux fois moins, Shadow Extraction frappe plus fort.",
      },
      {
        en: "Crossbows: mana costs drop on Galvanic Rounds (-62%), Armour Piercing Rounds (-59%), Rapid Shot (-50%), Ice Shards (-33%), Shockburst Shards (-20%) and Fragmentation Rounds (-10%).",
        fr: "Arbalètes : le coût en mana baisse sur Galvanic Rounds (-62 %), Armour Piercing Rounds (-59 %), Rapid Shot (-50 %), Ice Shards (-33 %), Shockburst Shards (-20 %) et Fragmentation Rounds (-10 %).",
      },
      {
        en: "Ascendancies: better Assassin coins and longer Reaper's Touch, a smarter Knight's Squire, a wider Entwined Realities for the Oracle. Stormweaver's Shaper of Storms and Shaper of Winter are now one node, so those points must be reallocated.",
        fr: "Ascendances : meilleures pièces d'Assassin et Reaper's Touch plus long, un Squire du Knight plus malin, un Entwined Realities plus large pour l'Oracle. Shaper of Storms et Shaper of Winter du Stormweaver ne font plus qu'un nœud : ces points sont à réallouer.",
      },
      {
        en: "Passive tree: new notables Infinite Incantation, Harmony of Elements and Explosives Expert.",
        fr: "Arbre passif : nouveaux notables Infinite Incantation, Harmony of Elements et Explosives Expert.",
      },
      {
        en: "Atlas tree: On the Wind can trap Azmeri Spirits in brambles, Secrets of the Ancients gives an extra Restricted Room, Armaments of Evil becomes a choice between three bonuses.",
        fr: "Arbre d'Atlas : On the Wind peut piéger les Azmeri Spirits dans des ronces, Secrets of the Ancients donne une Restricted Room de plus, Armaments of Evil devient un choix entre trois bonus.",
      },
      {
        en: "Rings and amulets: the low and middle tiers of elemental, chaos and spell damage are higher, and a Divine Orb updates items you already have.",
        fr: "Anneaux et amulettes : les paliers bas et moyens de dégâts élémentaires, de chaos et des sorts montent, et un Divine Orb met à jour les objets que vous avez déjà.",
      },
    ],
  },
  {
    area: { en: "Ailments", fr: "Altérations" },
    items: [
      {
        en: "Poison lasts 4 seconds (from 2). New Necrotic Poison does not count toward the poison limit; Gas Clouds now apply a single Necrotic Poison while you stand in them.",
        fr: "Le poison dure 4 secondes (au lieu de 2). Le nouveau Necrotic Poison ne compte pas dans la limite de poisons ; les Gas Clouds appliquent désormais un seul Necrotic Poison tant qu'on reste dedans.",
      },
      {
        en: "Bleeding deals 30% of the hit's physical damage per second (from 15%) and lasts 8 seconds on monsters (from 5).",
        fr: "Le saignement inflige 30 % des dégâts physiques du coup par seconde (au lieu de 15 %) et dure 8 secondes sur les monstres (au lieu de 5).",
      },
      {
        en: "Ignite lasts 5 seconds (from 4); Wildfire-type spreading happens every 0.5 seconds (from 1). Exposure is -30% elemental resistance (from -20%).",
        fr: "L'ignition dure 5 secondes (au lieu de 4) ; la propagation de type Wildfire se fait toutes les 0,5 seconde (au lieu de 1). L'Exposure vaut -30 % de résistance élémentaire (au lieu de -20 %).",
      },
      {
        en: "Freeze and Pin can be Consumed several times: once on Normal and Magic enemies, twice on Rares, three times on Uniques.",
        fr: "Le gel et le Pin peuvent être consommés plusieurs fois : une fois sur les ennemis normaux et magiques, deux fois sur les rares, trois fois sur les uniques.",
      },
      {
        en: "Bleeding, Poison, Armour Break, Blind, Daze and Impale sources were removed from the passive tree: harder to apply, stronger once applied. Impale is capped at 20 stacks (from 60).",
        fr: "Les sources de saignement, poison, Armour Break, aveuglement, Daze et Impale ont été retirées de l'arbre : plus dures à appliquer, plus fortes une fois appliquées. L'Impale est limité à 20 cumuls (au lieu de 60).",
      },
    ],
  },
  {
    area: { en: "Critical hits and passive tree", fr: "Coups critiques et arbre passif" },
    items: [
      {
        en: "Almost all increased critical hit chance is gone from the passive tree. Critical Weakness now adds +1% to total critical chance per stack, lasts 8 seconds (from 4) and stacks 10 times (from 20).",
        fr: "Presque tout le bonus de chance de critique a disparu de l'arbre passif. Critical Weakness ajoute désormais +1 % à la chance de critique totale par cumul, dure 8 secondes (au lieu de 4) et se cumule 10 fois (au lieu de 20).",
      },
      {
        en: "Weapon critical chance modifiers become local increased critical chance, 57-66% at tier 1 (from +4.41-5%). Critical chance now rolls on gloves, critical damage bonus no longer does; critical chance no longer rolls on jewels.",
        fr: "Les modificateurs de chance de critique des armes deviennent une augmentation locale, 57-66 % au tier 1 (au lieu de +4,41-5 %). La chance de critique apparaît désormais sur les gants, plus le bonus de dégâts critiques ; la chance de critique n'apparaît plus sur les joyaux.",
      },
      {
        en: "63 jewel sockets, now behind notables instead of on the attribute highways; jewel radius reduced by 30%. Missing jewels come back with /reclaimjewels.",
        fr: "63 emplacements de joyaux, désormais derrière des notables au lieu des autoroutes d'attributs ; rayon des joyaux réduit de 30 %. Les joyaux manquants se récupèrent avec /reclaimjewels.",
      },
      {
        en: "Free passive tree refund for existing characters. Maximum charge nodes were removed except the former +2 notables, now +1.",
        fr: "Remise à zéro gratuite de l'arbre pour les personnages existants. Les nœuds de charges maximum ont été retirés, sauf les anciens notables à +2, désormais à +1.",
      },
      {
        en: "Opening Blows replace \"enemy at full life\" conditions: the hit counts above 65% life on Normal enemies, 80% on Magic, 90% on Rares and 95% on Uniques.",
        fr: "Les Opening Blows remplacent les conditions « ennemi à vie pleine » : le coup compte au-dessus de 65 % de vie sur les ennemis normaux, 80 % sur les magiques, 90 % sur les rares et 95 % sur les uniques.",
      },
    ],
  },
  {
    area: { en: "Charms and flasks", fr: "Charmes et flacons" },
    items: [
      {
        en: "Up to 6 Charm slots (from 3). Belt implicits give +1-2 Charm slots (from +1-3), and the Rune of Liberation gives +1 in a weapon.",
        fr: "Jusqu'à 6 emplacements de charmes (au lieu de 3). Les implicites de ceinture donnent +1-2 emplacements (au lieu de +1-3), et la Rune of Liberation en donne +1 dans une arme.",
      },
      {
        en: "Flask passives: mana flask recovery about 25% (from 10%), life flask recovery about 20% (from 10%), 0.25 charges per second (from 0.1). Bonuses \"during flask effect\" now last a fixed duration.",
        fr: "Passifs de flacons : récupération des flacons de mana environ 25 % (au lieu de 10 %), des flacons de vie environ 20 % (au lieu de 10 %), 0,25 charge par seconde (au lieu de 0,1). Les bonus « pendant l'effet du flacon » durent désormais un temps fixe.",
      },
      {
        en: "New belt prefix: up to +0.56-0.62 flask charges per second. Fine Belt implicit 0.25-0.33 charges per second (from 0.17).",
        fr: "Nouveau préfixe de ceinture : jusqu'à +0,56-0,62 charge de flacon par seconde. Implicite de la Fine Belt à 0,25-0,33 charge par seconde (au lieu de 0,17).",
      },
    ],
  },
  {
    area: { en: "Endgame and Atlas", fr: "Endgame et Atlas" },
    items: [
      {
        en: "The core Atlas tree is rebuilt with fewer nodes: 75 points to fill it. Points only come from maps with icons in the fortress or quest objectives, with many more available than needed.",
        fr: "L'arbre d'Atlas principal est refait avec moins de nœuds : 75 points pour le remplir. Les points viennent seulement des cartes avec une icône dans la forteresse ou des objectifs de quête, avec bien plus de points disponibles que nécessaire.",
      },
      {
        en: "League pinnacle bosses give 3 Atlas points from their tree (from 6); Expedition is unchanged.",
        fr: "Les boss pinacles de ligue donnent 3 points d'Atlas de leur arbre (au lieu de 6) ; l'Expedition ne change pas.",
      },
      {
        en: "The Jade Isles, Sacred Reservoir, Derelict Mansion, Sealed Vault, The Patriarch Halls and The Matriarch Halls can now be failed: no retry after a death.",
        fr: "The Jade Isles, Sacred Reservoir, Derelict Mansion, Sealed Vault, The Patriarch Halls et The Matriarch Halls peuvent désormais échouer : pas de nouvel essai après une mort.",
      },
      {
        en: "Twilight Reliquary: 2,259 more foiled Unique options. Corrupted Precursor Beacon: 48 new Unique rewards, plus Swords, Daggers and Traps.",
        fr: "Twilight Reliquary : 2 259 options d'uniques foiled en plus. Corrupted Precursor Beacon : 48 nouvelles récompenses uniques, plus les épées, dagues et pièges.",
      },
    ],
  },
  {
    area: { en: "Crafting and items", fr: "Craft et objets" },
    items: [
      {
        en: "Item quality hard cap is 50% (from 40%). Fracturing Orbs need a Rare with at least 4 fracturable modifiers; Fluxes now transform a single random modifier.",
        fr: "La limite de qualité d'un objet passe à 50 % (au lieu de 40 %). Les Fracturing Orbs exigent un rare avec au moins 4 modificateurs fracturables ; les Fluxes transforment désormais un seul modificateur aléatoire.",
      },
      {
        en: "Fewer gem levels for casters, now prefixes: Staff +4 to all Spell gems (from +6), Wand +3 (from +4), Focus +1 (from +2).",
        fr: "Moins de niveaux de gemmes pour les lanceurs de sorts, désormais en préfixe : bâton +4 à toutes les gemmes de sort (au lieu de +6), baguette +3 (au lieu de +4), focus +1 (au lieu de +2).",
      },
      {
        en: "Stronger jewellery and life: elemental and chaos damage on rings 35-40% at tier 1 (from 27-30%), spell damage on amulets 39-45% (from 27-30%), life on body armour +225-250 (from +200-214).",
        fr: "Bijoux et vie renforcés : dégâts élémentaires et chaos sur anneaux 35-40 % au tier 1 (au lieu de 27-30 %), dégâts des sorts sur amulettes 39-45 % (au lieu de 27-30 %), vie sur armure +225-250 (au lieu de +200-214).",
      },
      {
        en: "Many martial weapons get new attack speed, critical chance and base damage. Aldur's Legacy Runes are Socket-Bound, with 7 new ones; the Reforging Bench is renamed Forgemaster's Bench.",
        fr: "Beaucoup d'armes martiales changent de vitesse d'attaque, de chance de critique et de dégâts de base. Les runes Aldur's Legacy sont Socket-Bound, avec 7 nouvelles ; le Reforging Bench devient le Forgemaster's Bench.",
      },
    ],
  },
  {
    area: { en: "Quality of life", fr: "Confort de jeu" },
    items: [
      {
        en: "While paused you can open your inventory, character and skill screens and read the buffs and debuffs on you or the boss; the pause menu can be minimised.",
        fr: "En pause, on peut ouvrir l'inventaire, la fiche de personnage et les compétences, et lire les buffs et débuffs sur soi ou sur le boss ; le menu de pause se réduit.",
      },
      {
        en: "Switch between mouse-and-keyboard and controller UI in game; option to show English item names in other languages; option to split the Life orb into Life and Energy Shield.",
        fr: "Bascule entre l'interface clavier-souris et manette en jeu ; option pour afficher les noms d'objets en anglais dans les autres langues ; option pour séparer l'orbe de vie en Vie et Bouclier d'énergie.",
      },
      {
        en: "Waystones show the monster level of the map; hold Shift when selecting a character to log into town instead of your hideout.",
        fr: "Les Waystones affichent le niveau des monstres de la carte ; maintenez Maj en choisissant un personnage pour vous connecter en ville plutôt qu'au refuge.",
      },
      {
        en: "Companions revive after 15 seconds (other minions 7.5); campaign experience is adjusted so you fall behind the monsters' level less often.",
        fr: "Les Companions reviennent après 15 secondes (les autres sbires 7,5) ; l'expérience de la campagne est ajustée pour être moins souvent en retard sur le niveau des monstres.",
      },
    ],
  },
];

export const pick = (text: Text, lang: Locale) => text[lang];
