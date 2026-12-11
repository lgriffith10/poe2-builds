/**
 * The league currently running: challenges with how to complete them, and what its patch added or changed.
 * Texts are written for the site (en/fr); in-game names (bosses, areas, items) stay in English, as in the
 * patch notes. Sources: GGG Content Update 1.0.0 patch notes (pathofexile2.com, 7-8 December 2026), the
 * ExileCon 2026 / full release announcements on pathofexile.com, and league coverage on poe-vault and
 * poe2db.tw, December 2026. The league challenge list was not public at launch: CHALLENGES is empty until
 * it can be checked in game.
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
  tips: Text[];
  links?: { href: string; label: Text }[];
}

export const SEASON = {
  name: "Conquerors of Wraeclast",
  patch: "1.0",
  /** Launch: 11 December 2026, 11:00 AM PST (19:00 UTC). */
  start: "2026-12-11",
  /** End date, once GGG announces it (null: not announced yet). */
  end: null as string | null,
  notesUrl: "https://pathofexile2.com/community/post/683",
  storageKey: "season-1.0",
};

/** Cosmetics unlocked by the number of challenges done (only obtainable in this league). */
export const REWARDS: { at: number; name: string; kind: Text }[] = [
  { at: 2, name: "Lordsworn Armour Set", kind: { en: "Armour set: 1st piece", fr: "Set d'armure : 1re pièce" } },
  { at: 4, name: "Lordsworn Armour Set", kind: { en: "Armour set: 2nd piece", fr: "Set d'armure : 2e pièce" } },
  { at: 6, name: "Lordsworn Armour Set", kind: { en: "Armour set: 3rd piece", fr: "Set d'armure : 3e pièce" } },
  { at: 8, name: "Lordsworn Armour Set", kind: { en: "Armour set: 4th piece", fr: "Set d'armure : 4e pièce" } },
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
    en: "Commanders run the Atlas for you in real time: give one troops and Waystones and their army clears maps and collects the rewards. Guides covering the reveal report up to three commanders at once.",
    fr: "Des commandants parcourent l'Atlas à votre place en temps réel : donnez-leur des troupes et des Waystones, leur armée nettoie les cartes et ramène les récompenses. Les guides qui ont couvert la présentation parlent de trois commandants au maximum en même temps.",
  },
  {
    en: "Once the endgame storyline is done, every player of your faction fights together for over 100 castles across the league. Taking a castle from another faction grants bonuses such as increased item rarity and access to special maps with rewarding modifiers, and any castle your faction holds can be used as a starting point to explore the Atlas.",
    fr: "Une fois l'histoire de l'endgame terminée, tous les joueurs de votre faction se battent ensemble pour plus de 100 châteaux sur toute la ligue. Prendre un château à une autre faction donne des bonus comme une rareté des objets augmentée et l'accès à des cartes spéciales aux modificateurs rentables, et tout château tenu par votre faction sert de point de départ pour explorer l'Atlas.",
  },
];

/**
 * The league challenges were not published before launch (the in-game panel is the reference). Only
 * challenges checked against an official or in-game source go here.
 */
export const CHALLENGES: Challenge[] = [];

/** What the patch added. */
export const ADDITIONS: { name: string; text: Text }[] = [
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
