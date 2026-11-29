/**
 * The league currently running: challenges with how to complete them, and what its patch added or changed.
 * Texts are written for the site (en/fr); in-game names (bosses, areas, items) stay in English, as in the
 * patch notes. Sources: GGG patch notes (via Maxroll) and challenge guides, September 2026.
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
  name: "Forbidden Rites",
  patch: "0.5.5",
  start: "2026-09-04",
  /** The league ends when 1.0 launches. */
  end: "2026-12-11",
  notesUrl: "https://www.pathofexile.com/forum/view-thread/4000864",
  storageKey: "season-0.5.5",
};

/** Cosmetics unlocked by the number of challenges done (only obtainable in this league). */
export const REWARDS: { at: number; name: string; kind: Text }[] = [
  { at: 2, name: "Locust Footprints", kind: { en: "Footprints", fr: "Empreintes de pas" } },
  { at: 4, name: "Locust Swarm", kind: { en: "Rare finisher effect", fr: "Effet d'achèvement des rares" } },
  { at: 6, name: "Wildwood Guardian", kind: { en: "Pet", fr: "Familier" } },
  { at: 8, name: "Wildwood Affliction", kind: { en: "Level-up effect", fr: "Effet de montée de niveau" } },
];

export const MECHANIC: Text[] = [
  {
    en: "Every campaign area has a Ritual. Twice per act (once per interlude), a cluster of Ritual Effigies sits on the area's boss: beat a boss in a Ritual and it follows you into the next Ritual of the cluster, up to a gauntlet of several bosses.",
    fr: "Chaque zone de la campagne a un Ritual. Deux fois par acte (une fois par interlude), un groupe de Ritual Effigies se trouve sur le boss de la zone : un boss battu dans un Ritual vous suit dans le Ritual suivant du groupe, jusqu'à un enchaînement de plusieurs boss.",
  },
  {
    en: "Rituals give Tribute, spent at the end on rewards: currency and gear while levelling, then Unique items once a boss chain is done. Rewards can be rerolled or deferred to come back later.",
    fr: "Les Rituals donnent du Tribute, dépensé à la fin en récompenses : monnaie et équipement pendant la campagne, puis objets uniques une fois un enchaînement de boss terminé. Les récompenses peuvent être relancées ou mises de côté pour plus tard.",
  },
  {
    en: "In maps, Ritual comes back with its own Atlas tree and tablets. Several Ritual Tablets add an extra altar. A Sacred Bloom reward adds the Viridian Wildwood to a group of maps: follow the wisp trails, and the wisps you bring back empower the map's monsters and its loot.",
    fr: "En cartes, le Ritual revient avec son propre arbre d'Atlas et ses tablettes. Plusieurs Ritual Tablets ajoutent un autel. La récompense Sacred Bloom ajoute la Viridian Wildwood à un groupe de cartes : suivez les traînées de feux follets, ceux que vous ramenez renforcent les monstres et le butin de la carte.",
  },
  {
    en: "In a party, everyone earns Tribute and has their own reward pool (not rerollable). Everyone in the area must hear Aoife's introduction before the Ritual starts.",
    fr: "En groupe, chacun gagne du Tribute et a ses propres récompenses (non relançables). Tout le monde dans la zone doit écouter l'introduction d'Aoife avant que le Ritual démarre.",
  },
];

export const CHALLENGES: Challenge[] = [
  {
    id: "riteseeker",
    name: "The Riteseeker",
    goal: { en: "Complete every Ritual boss gauntlet of the campaign.", fr: "Terminer chaque enchaînement de boss Ritual de la campagne." },
    phase: "campaign",
    difficulty: "easy",
    steps: [
      { name: "Grim Portents" },
      { name: "Grave Tidings" },
      { name: "Desert Omens" },
      { name: "Ash and Bone" },
      { name: "Savage Wilds" },
      { name: "Blood Offerings" },
      { name: "Blood in the Water" },
      { name: "Tidal Omens" },
      { name: "Shadow Over Ogham" },
      { name: "Sands of Ruin" },
      { name: "Death in the Ranges" },
    ],
    tips: [
      {
        en: "The Ritual Effigies are shown on the world map: do every Ritual of a cluster in a row, the boss you beat is carried into the next one.",
        fr: "Les Ritual Effigies sont indiquées sur la carte du monde : faites tous les Rituals d'un groupe à la suite, le boss battu est emporté dans le suivant.",
      },
      {
        en: "Interludes have their own gauntlet: don't skip them if you want the challenge in one campaign.",
        fr: "Les interludes ont leur propre enchaînement : ne les sautez pas si vous voulez le défi en une seule campagne.",
      },
      {
        en: "The last fight stacks several bosses at once: keep your resistances and flasks up to date before entering.",
        fr: "Le dernier combat cumule plusieurs boss à la fois : ayez des résistances et des flacons à jour avant d'entrer.",
      },
    ],
    links: [{ href: "/league-start", label: { en: "League start checklist", fr: "Checklist de début de ligue" } }],
  },
  {
    id: "hunter",
    name: "The Hunter",
    goal: { en: "Kill 15 of the 20 named rare monsters found in the campaign.", fr: "Tuer 15 des 20 monstres rares nommés de la campagne." },
    phase: "campaign",
    difficulty: "easy",
    need: 15,
    steps: [
      { name: "Areagne, Forgotten Witch", where: "Grelwood" },
      { name: "Vargir the Feral Mutt", where: "Ogham Farmlands" },
      { name: "The Ninth Treasure of Keth", where: "The Lost City" },
      { name: "Ranbu the Pale Shaman", where: "Sandswept Marsh" },
      { name: "The Brood Queen", where: "Infested Barrens" },
      { name: "The Noxious Behemoth", where: "Chimeral Wetlands" },
      { name: "Narag of the Vile Word", where: "Matlan Waterways" },
      { name: "Magmanore, the Molten", where: "Volcanic Warrens" },
      { name: "Clawcrunch", where: "Whakapanu Island" },
      { name: "Adelina, Guardian of the Pearl", where: "The Singing Caverns" },
      { name: "Fallen Quartermaster", where: "Abandoned Prison" },
      { name: "Forael, the Soulkeeper", where: "Abandoned Prison" },
      { name: "Harano, the Meat Carver", where: "Ngakanu" },
      { name: "Mimbok, the Enslaved", where: "Isle of Kin" },
      { name: "Moltenmettle", where: "The Khari Crossing" },
      { name: "Bloodgulp", where: "The Khari Crossing" },
      { name: "Fleshpierce", where: "The Khari Crossing" },
      { name: "Bloodbilge", where: "Qimah Reservoir" },
      { name: "Ashen Arachnid", where: "Ashen Forest" },
      { name: "Frozen Mandibles", where: "Ashen Forest" },
    ],
    tips: [
      {
        en: "They spawn somewhere in the listed area, not at a fixed spot: explore those areas fully instead of running to the exit.",
        fr: "Ils apparaissent quelque part dans la zone indiquée, pas à un endroit fixe : explorez ces zones en entier au lieu de foncer vers la sortie.",
      },
      {
        en: "Only 15 out of 20 count, so a missing one is not worth a new character. The Khari Crossing alone has three.",
        fr: "Seuls 15 sur 20 comptent : inutile de refaire un personnage pour un manquant. The Khari Crossing en a trois à elle seule.",
      },
      {
        en: "Their drops help the campaign: a good reason to do it on your first character.",
        fr: "Leur butin aide pendant la campagne : une bonne raison de le faire sur votre premier personnage.",
      },
    ],
  },
  {
    id: "ascendant",
    name: "The Ascendant",
    goal: { en: "Earn all 8 Ascendancy points.", fr: "Obtenir les 8 points d'ascendance." },
    phase: "maps",
    difficulty: "medium",
    steps: [
      { name: "1-2", where: "Trial of the Sekhemas" },
      { name: "3-4", where: "Trial of Chaos" },
      { name: "5-6", where: "Sekhemas 60+ / Chaos 65+" },
      { name: "7-8", where: "Sekhemas 75+ / Chaos 75+" },
    ],
    tips: [
      {
        en: "Trial of Chaos got easier in 0.5.5: a reward chest after each room, you can leave and resume from the same room, and modifiers have more, gentler tiers.",
        fr: "La Trial of Chaos est plus simple en 0.5.5 : un coffre après chaque salle, on peut sortir et reprendre à la même salle, et les modificateurs ont plus de paliers, plus doux.",
      },
      {
        en: "You must be in the arena when the trial boss dies for the points to count (hotfix after launch).",
        fr: "Il faut être dans l'arène quand le boss de l'épreuve meurt pour que les points comptent (correctif après le lancement).",
      },
      {
        en: "Points earned in someone else's trial count too, but doing it yourself avoids surprises.",
        fr: "Les points gagnés dans l'épreuve de quelqu'un d'autre comptent aussi, mais la faire vous-même évite les surprises.",
      },
    ],
    links: [{ href: "/guides/ascendancy-trials", label: { en: "Ascendancy trials guide", fr: "Guide des épreuves d'ascendance" } }],
  },
  {
    id: "master",
    name: "The Master",
    goal: { en: "Reach level 90.", fr: "Atteindre le niveau 90." },
    phase: "endgame",
    difficulty: "medium",
    tips: [
      {
        en: "Run tier 15 maps with experience tablets, ideally on dense mechanics like Abyss or Breach.",
        fr: "Faites des cartes de tier 15 avec des tablettes d'expérience, idéalement sur des mécaniques denses comme l'Abyss ou la Breach.",
      },
      {
        en: "Irradiating and corrupting a map each add a monster level: more experience per kill.",
        fr: "Irradier et corrompre une carte ajoutent chacun un niveau de monstre : plus d'expérience par monstre.",
      },
      {
        en: "Keep an Omen of Amelioration active: it prevents 75% of the experience lost on death (once per map). Past 85, a death costs hours.",
        fr: "Gardez un Omen of Amelioration actif : il évite 75 % de l'expérience perdue à la mort (une fois par carte). Après 85, une mort coûte des heures.",
      },
      {
        en: "The Untainted Paradise unique map gives a big experience bonus if you find one.",
        fr: "La carte unique Untainted Paradise donne un gros bonus d'expérience si vous en trouvez une.",
      },
    ],
    links: [{ href: "/farming", label: { en: "Endgame farming", fr: "Farming endgame" } }],
  },
  {
    id: "reliquarian",
    name: "The Reliquarian",
    goal: { en: "Buy 50 Unique items with Tribute.", fr: "Acheter 50 objets uniques avec du Tribute." },
    phase: "maps",
    difficulty: "medium",
    tips: [
      {
        en: "Start in the campaign: after each Ritual boss chain, the cheap Uniques on offer already count.",
        fr: "Commencez dès la campagne : après chaque enchaînement de boss Ritual, les uniques bon marché proposés comptent déjà.",
      },
      {
        en: "In maps, finish the Ritual quest and take the Ritual Atlas nodes that give Tribute; stack Tribute tablets.",
        fr: "En cartes, terminez la quête du Ritual et prenez les nœuds d'Atlas Ritual qui donnent du Tribute ; cumulez les tablettes de Tribute.",
      },
      {
        en: "Buy the cheapest Unique each time: any Unique counts. A map with six or more Rituals pays for several at once.",
        fr: "Achetez l'unique le moins cher à chaque fois : n'importe quel unique compte. Une carte avec six Rituals ou plus en paie plusieurs d'un coup.",
      },
      {
        en: "Royal Lenience (Ritual Atlas) lets you defer items with Tribute already offered, so less Tribute is wasted.",
        fr: "Royal Lenience (Atlas Ritual) permet de mettre de côté des objets avec le Tribute déjà offert : moins de Tribute perdu.",
      },
    ],
    links: [{ href: "/farming/ritual", label: { en: "Ritual farming", fr: "Farming du Ritual" } }],
  },
  {
    id: "nameless",
    name: "The Nameless",
    goal: { en: "Use 18 of the 24 Ritual Omens.", fr: "Utiliser 18 des 24 présages (Omens) du Ritual." },
    phase: "endgame",
    difficulty: "hard",
    tips: [
      {
        en: "Use the 18 cheapest. Skip Omen of Whittling and the Sinistral and Dextral Erasure and Annulment Omens: they cost several Divine Orbs.",
        fr: "Utilisez les 18 moins chers. Évitez Omen of Whittling et les Omens Sinistral et Dextral Erasure et Annulment : ils coûtent plusieurs Divine Orbs.",
      },
      {
        en: "Buy them in bulk at the Currency Exchange, or farm Rituals with tablets that raise the chance of Omens.",
        fr: "Achetez-les en lot à la Currency Exchange, ou farmez les Rituals avec des tablettes qui augmentent les chances d'Omens.",
      },
      {
        en: "Leave it for last: prices drop as the league goes on, and most Omens are used when crafting, so use them on items you were going to craft anyway.",
        fr: "Gardez-le pour la fin : les prix baissent au fil de la ligue, et la plupart des Omens servent en craft, donc utilisez-les sur des objets que vous comptiez crafter.",
      },
    ],
    links: [
      { href: "/database/currency", label: { en: "Currency and Omens", fr: "Monnaies et présages" } },
      { href: "/guides/crafting-basics", label: { en: "Crafting basics", fr: "Bases du craft" } },
    ],
  },
  {
    id: "cartographer",
    name: "The Cartographer",
    goal: { en: "Fully allocate three Atlas trees.", fr: "Remplir entièrement trois arbres d'Atlas." },
    phase: "endgame",
    difficulty: "medium",
    steps: [{ name: "Ritual" }, { name: "Delirium" }, { name: "Abyss" }],
    tips: [
      {
        en: "Each tree fills through its quest line and maps with that mechanic; its final boss gives points each time, so repeat it.",
        fr: "Chaque arbre se remplit via sa chaîne de quêtes et les cartes avec cette mécanique ; son boss final donne des points à chaque fois, donc refaites-le.",
      },
      {
        en: "Abyss: the Vessel of Kulemak gives Abyss Atlas points (hotfix after launch). Delirium: a Grand Mirror now spreads fog to 10 maps.",
        fr: "Abyss : le Vessel of Kulemak donne des points d'Atlas Abyss (correctif après le lancement). Delirium : un Grand Mirror répand désormais le brouillard sur 10 cartes.",
      },
      {
        en: "Do it while farming: these three mechanics pay well with the right build.",
        fr: "Faites-le en farmant : ces trois mécaniques rapportent bien avec le bon build.",
      },
    ],
    links: [
      { href: "/farming/planner", label: { en: "Atlas planner", fr: "Planificateur d'Atlas" } },
      { href: "/farming/delirium", label: { en: "Delirium", fr: "Delirium" } },
      { href: "/farming/abyss", label: { en: "Abyss", fr: "Abyss" } },
    ],
  },
  {
    id: "vanquisher",
    name: "The Vanquisher",
    goal: { en: "Defeat three pinnacle bosses (base versions).", fr: "Vaincre trois boss pinacles (versions de base)." },
    phase: "endgame",
    difficulty: "hard",
    steps: [
      { name: "The Aberration", where: "Expedition" },
      { name: "Xesht, We That Are One", where: "Breach" },
      { name: "Atziri, the Red Queen", where: "Vaal Temple" },
    ],
    tips: [
      {
        en: "Each boss ends its mechanic's quest line: do the quests while mapping, the fragments come along the way.",
        fr: "Chaque boss conclut la chaîne de quêtes de sa mécanique : faites les quêtes en cartes, les fragments viennent au passage.",
      },
      {
        en: "The base versions are enough. Before entering: capped resistances, chaos resistance, and enough single-target damage.",
        fr: "Les versions de base suffisent. Avant d'entrer : résistances au maximum, résistance au chaos, et assez de dégâts sur cible unique.",
      },
      {
        en: "If your build struggles on bosses, look at the bossing column of the tier list.",
        fr: "Si votre build peine sur les boss, regardez la colonne boss de la tier list.",
      },
    ],
    links: [
      { href: "/tier-list", label: { en: "Tier list", fr: "Tier list" } },
      { href: "/farming/expedition", label: { en: "Expedition", fr: "Expedition" } },
      { href: "/farming/breach", label: { en: "Breach", fr: "Breach" } },
      { href: "/farming/temple", label: { en: "Vaal Temple", fr: "Temple vaal" } },
    ],
  },
];

/** What the patch added. */
export const ADDITIONS: { name: string; text: Text }[] = [
  {
    name: "Forbidden Rites",
    text: {
      en: "Challenge league (Standard, Hardcore, Solo Self-Found) built around Ritual, from the first area of the campaign.",
      fr: "Ligue de défi (Standard, Hardcore, Solo Self-Found) autour du Ritual, dès la première zone de la campagne.",
    },
  },
  {
    name: "Viridian Wildwood",
    text: {
      en: "New map encounter opened by a Sacred Bloom: collect wisps that empower the map's monsters and its rewards.",
      fr: "Nouvelle rencontre en cartes ouverte par une Sacred Bloom : des feux follets à ramasser, qui renforcent les monstres et les récompenses de la carte.",
    },
  },
  {
    name: "17 Soul Cores",
    text: {
      en: "13 Jiquani's Soul Cores (Abundance, Automation, Munitions, Severing…) and 4 Atziri's Soul Cores (Devotion, Alacrity, Inoculation, Vitality).",
      fr: "13 Jiquani's Soul Cores (Abundance, Automation, Munitions, Severing…) et 4 Atziri's Soul Cores (Devotion, Alacrity, Inoculation, Vitality).",
    },
  },
  {
    name: "Expedition Tablets",
    text: {
      en: "Expedition in maps without the Runes of Aldur league: each extra tablet adds an expedition, a Verisium Remnant or more density.",
      fr: "L'Expedition en cartes hors de la ligue Runes of Aldur : chaque tablette en plus ajoute une expédition, un Verisium Remnant ou plus de densité.",
    },
  },
  {
    name: "Royal Lenience",
    text: {
      en: "Ritual Atlas notable: defer items with Tribute already offered. Another notable lets you reroll into an item you cannot afford, at 500% of the price.",
      fr: "Notable de l'Atlas Ritual : mettre de côté des objets avec le Tribute déjà offert. Un autre notable permet de relancer vers un objet trop cher, à 500 % du prix.",
    },
  },
  {
    name: "Intensifying Corruption",
    text: {
      en: "New Doryani Atlas option: monsters released from Essences are Corrupted. Replaces Refined Formula.",
      fr: "Nouvelle option d'Atlas de Doryani : les monstres libérés des Essences sont corrompus. Remplace Refined Formula.",
    },
  },
  {
    name: "Abyssal Ravines",
    text: {
      en: "Can appear anywhere on the Atlas; maps on them always have Abysses.",
      fr: "Peuvent apparaître partout sur l'Atlas ; les cartes dessus ont toujours des Abysses.",
    },
  },
];

/** What the patch changed, by area. */
export const CHANGES: { area: Text; items: Text[] }[] = [
  {
    area: { en: "Runes of Aldur moves to the core game", fr: "Runes of Aldur passe dans le jeu de base" },
    items: [
      {
        en: "Farrow, Dannig and Expedition are part of the base Atlas, Standard included. Expedition starts in Act 4.",
        fr: "Farrow, Dannig et l'Expedition font partie de l'Atlas de base, Standard compris. L'Expedition commence à l'acte 4.",
      },
      {
        en: "The Act 4 quest The Runeseeker unlocks the Verisium Anvil; Farrow can be placed in your hideout in every league.",
        fr: "La quête de l'acte 4 The Runeseeker débloque la Verisium Anvil ; Farrow peut être placé dans votre refuge dans toutes les ligues.",
      },
      {
        en: "Aldur's Saga only exists in Runes of Aldur; its modifiers can appear naturally on Grand Expeditions.",
        fr: "Aldur's Saga n'existe que dans Runes of Aldur ; ses modificateurs peuvent apparaître naturellement sur les Grand Expeditions.",
      },
    ],
  },
  {
    area: { en: "Trial of Chaos", fr: "Trial of Chaos" },
    items: [
      {
        en: "Rewards are now only currency and Soul Cores (no more corrupted items), with a chest at the end of each room.",
        fr: "Les récompenses ne sont plus que de la monnaie et des Soul Cores (plus d'objets corrompus), avec un coffre à la fin de chaque salle.",
      },
      {
        en: "You can leave and resume from the same room. After a 10-trial Ultimatum you can continue twice, with a double-or-nothing wager.",
        fr: "On peut sortir et reprendre à la même salle. Après un Ultimatum de 10 épreuves, on peut continuer deux fois, avec un pari quitte ou double.",
      },
      {
        en: "Survive goes faster (next wave after a clear, rares shorten the timer); turrets and statues are simpler; modifiers have more, gentler tiers and show real values.",
        fr: "Survive va plus vite (vague suivante après un nettoyage, les rares réduisent le chrono) ; tourelles et statues simplifiées ; les modificateurs ont plus de paliers, plus doux, avec leurs vraies valeurs.",
      },
      {
        en: "Inherent bonuses by area level (rarity of monsters, pack size, boss drops), also added to the Trial of the Sekhemas from level 65.",
        fr: "Bonus inhérents selon le niveau de zone (rareté des monstres, taille des groupes, butin des boss), ajoutés aussi à la Trial of the Sekhemas dès le niveau 65.",
      },
    ],
  },
  {
    area: { en: "Endgame and Atlas", fr: "Endgame et Atlas" },
    items: [
      {
        en: "Corrupted Nexus maps can be retried after a failure, and dying no longer prevents the corrupted boss from spawning.",
        fr: "Les cartes Corrupted Nexus peuvent être retentées après un échec, et mourir n'empêche plus le boss corrompu d'apparaître.",
      },
      {
        en: "Delirium: a Grand Mirror spreads fog to 10 maps; Recurring Nightmares gives +30% Deliriousness; packs no longer scale past 100% Deliriousness.",
        fr: "Delirium : un Grand Mirror répand le brouillard sur 10 cartes ; Recurring Nightmares donne +30 % de Deliriousness ; les groupes n'augmentent plus au-delà de 100 %.",
      },
      {
        en: "Breach: Unstable Breach rares come in waves of 5. Tablets: of the Invasion 1-2 rares (from 1-3), Abyss of Champions 2-3 rares (from 1-2).",
        fr: "Breach : les rares d'Unstable Breach arrivent par vagues de 5. Tablettes : of the Invasion 1-2 rares (au lieu de 1-3), Abyss of Champions 2-3 rares (au lieu de 1-2).",
      },
      {
        en: "Arbiters and several bosses lose their all-elemental resistance for one resistance and one weakness (Ash: cold weakness, Divinity: fire weakness).",
        fr: "Les Arbiters et plusieurs boss perdent leur résistance à tous les éléments pour une résistance et une faiblesse (Ash : faible au froid, Divinity : faible au feu).",
      },
      {
        en: "Oath Rune monsters are no longer immune to damage; several Verisium Sentries can stack runic modifiers on one monster.",
        fr: "Les monstres de l'Oath Rune ne sont plus immunisés aux dégâts ; plusieurs Verisium Sentries peuvent cumuler leurs modificateurs runiques sur un monstre.",
      },
    ],
  },
  {
    area: { en: "Soul Cores", fr: "Soul Cores" },
    items: [
      {
        en: "Many cores are stronger: Citaqualotl 40% elemental attack damage in a weapon (from 30%), +6% all resistances (from 5%); Jiquani 5% maximum life in body armour (from 3%).",
        fr: "Beaucoup de cores sont renforcés : Citaqualotl 40 % de dégâts élémentaires d'attaque en arme (au lieu de 30 %), +6 % à toutes les résistances (au lieu de 5 %) ; Jiquani 5 % de vie maximum en armure (au lieu de 3 %).",
      },
      {
        en: "Ailment cores switch to magnitude: Tacati 25% poison magnitude, Xopec 25% shock magnitude, Tzamoto 60% freeze buildup.",
        fr: "Les cores d'altérations passent à la magnitude : Tacati 25 % de magnitude de poison, Xopec 25 % de magnitude de choc, Tzamoto 60 % d'accumulation de gel.",
      },
      {
        en: "A \"limit 1\" was added to eight cores (Jiquani, Opiloti, Puhuarte, Ticaba, Topotante, Tzamoto, Xopec, Zalatl): one per character.",
        fr: "Une « limite 1 » a été ajoutée à huit cores (Jiquani, Opiloti, Puhuarte, Ticaba, Topotante, Tzamoto, Xopec, Zalatl) : un seul par personnage.",
      },
      {
        en: "Attribute requirement conversion of the Atmohua, Cholotl and Zantipi cores goes from 20% to 40%.",
        fr: "La conversion de prérequis d'attributs des cores Atmohua, Cholotl et Zantipi passe de 20 % à 40 %.",
      },
    ],
  },
  {
    area: { en: "Skills and weapon sets", fr: "Compétences et sets d'armes" },
    items: [
      {
        en: "A skill bound to a weapon set can no longer be used without that set; auras and supports of the inactive set no longer apply.",
        fr: "Une compétence liée à un set d'armes ne peut plus être utilisée sans ce set ; les auras et supports du set inactif ne s'appliquent plus.",
      },
      {
        en: "Unique-granted skills can no longer borrow a non-unique weapon from the other set.",
        fr: "Les compétences données par un unique ne peuvent plus emprunter une arme non unique de l'autre set.",
      },
      {
        en: "Fixes: Ferocious Roar scaling past gem level 20, Legacy of Chernobog's Pillar stacking, Melee Splash on Azmerian swarms, chaos ignites on oil ground.",
        fr: "Corrections : Ferocious Roar au-delà du niveau 20, cumul de Legacy of Chernobog's Pillar, Melee Splash sur les essaims azmeri, ignitions de chaos sur le sol huileux.",
      },
    ],
  },
  {
    area: { en: "Quality of life", fr: "Confort de jeu" },
    items: [
      {
        en: "World map shows where a waypoint leads; a notification when you get Atlas points; chat shows your challenge count.",
        fr: "La carte du monde montre l'origine des points de passage ; une notification à chaque point d'Atlas gagné ; le chat affiche votre nombre de défis.",
      },
      {
        en: "Currency Exchange: switch between stash and inventory. Expedition Uniques fit in the Unique stash tab in every league.",
        fr: "Currency Exchange : bascule entre coffre et inventaire. Les uniques d'Expedition vont dans l'onglet d'uniques dans toutes les ligues.",
      },
    ],
  },
];

export const pick = (text: Text, lang: Locale) => text[lang];
