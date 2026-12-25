/**
 * Tablets on the mechanic pages (/farming/<slug>#tablets): how well two mechanics share a map, which Tablets to
 * place and the modifiers to look for.
 *
 * Modifiers and their ranges come from the game data (RePoE mods.json, domain "tablet"). A pair or a setup with a
 * `source` follows that Maxroll page (1.0, December 2026); the others are our own reading of the modifiers and Atlas
 * nodes, and the page says so.
 */
import type { Locale } from "@/i18n/config";
import { MECHANIC_INFO, type MechanicId } from "./farming";

export type TabletMechanic = Exclude<MechanicId, "sekhemas" | "chaos">;
export const TABLET_MECHANICS: TabletMechanic[] = ["breach", "ritual", "delirium", "expedition", "abyss", "temple"];
export const hasTablets = (id: MechanicId): id is TabletMechanic => (TABLET_MECHANICS as MechanicId[]).includes(id);

/** great: each makes the other better. good: works, with a condition. neutral: nothing links them. */
export const SYNERGIES = ["great", "good", "neutral"] as const;
export type Synergy = (typeof SYNERGIES)[number];
type Text = Record<Locale, string>;

const MAXROLL = "https://maxroll.gg/poe2";
export const SOURCES = {
  ritual: { title: "Ritual (Maxroll)", url: `${MAXROLL}/resources/ritual` },
  abyss: { title: "200% Delirium Abyss (Maxroll)", url: `${MAXROLL}/currency/200-delirium-abyss-farming-strategy` },
  chests: { title: "Abyssal Chest Farming (Maxroll)", url: `${MAXROLL}/currency/abyssal-chest-farming` },
  breach: { title: "Breach Rare Monster Farming (Maxroll)", url: `${MAXROLL}/currency/breach-rare-monster-farming-strategy` },
  strongbox: { title: "Buried Strongbox Farming (Maxroll)", url: `${MAXROLL}/currency/buried-strongbox-farming-strategy` },
  bossRush: { title: "Delirium Boss Rush (Maxroll)", url: `${MAXROLL}/currency/delirium-boss-rush` },
  atziri: { title: "Vaal Temple Atziri Farming (Maxroll)", url: `${MAXROLL}/currency/vaal-temple-atziri-farming` },
  tablets: { title: "Tablet Farming (Maxroll)", url: `${MAXROLL}/currency/tablet-farming-strategy` },
};
type Source = keyof typeof SOURCES;

interface Pair {
  of: [TabletMechanic, TabletMechanic];
  synergy: Synergy;
  why: Text;
  source?: Source;
}
const PAIRS: Pair[] = [
  {
    of: ["delirium", "ritual"], synergy: "great", source: "ritual",
    why: {
      en: "Altars also revive the Delirium monsters killed in their circle, including the bosses Kosis and Omniphobia. The fog's extra packs become extra Tribute.",
      fr: "Les autels ressuscitent aussi les monstres de Delirium tués dans leur cercle, boss Kosis et Omniphobia compris. Les packs en plus du brouillard deviennent du Tribute en plus.",
    },
  },
  {
    of: ["delirium", "abyss"], synergy: "great", source: "abyss",
    why: {
      en: "Fog multiplies the loot of the many Rares that pits release. Maxroll's best Abyss farm runs maps at 200% deliriousness, with fog from a Grand Mirror: it takes no Tablet slot.",
      fr: "Le brouillard multiplie le butin des nombreux rares qui sortent des puits. Le meilleur farm d'Abyss de Maxroll se fait à 200 % de délire, avec le brouillard d'un Grand Mirror : il ne prend pas d'emplacement de Tablet.",
    },
  },
  {
    of: ["abyss", "breach"], synergy: "great", source: "abyss",
    why: {
      en: "Both pay in Rares that drop raw currency, so the same modifiers feed both: more Rares, more effectiveness, more monster rarity.",
      fr: "Les deux paient en rares qui lâchent de la monnaie brute. Les mêmes modificateurs nourrissent donc les deux : plus de rares, plus d'efficacité, plus de rareté des monstres.",
    },
  },
  {
    of: ["abyss", "expedition"], synergy: "great", source: "abyss",
    why: {
      en: "Maxroll puts an Expedition Tablet next to its Abyss ones: along with Breach, it is the best raw ground loot outside Abyss, and it wants the same modifiers.",
      fr: "Maxroll place une Expedition Tablet à côté de celles d'Abyss : avec Breach, c'est le meilleur butin brut au sol hors Abyss, et elle demande les mêmes modificateurs.",
    },
  },
  {
    of: ["breach", "expedition"], synergy: "great", source: "abyss",
    why: {
      en: "The two best mechanics for raw ground loot outside Abyss, according to Maxroll. They share the same modifiers, and neither gets in the other's way.",
      fr: "Les deux meilleures mécaniques pour le butin brut au sol hors Abyss, d'après Maxroll. Elles partagent les mêmes modificateurs et ne se gênent pas.",
    },
  },
  {
    of: ["delirium", "breach"], synergy: "good", source: "breach",
    why: {
      en: "Fog makes Breach Rares pay much more. Bring it with a Grand Mirror rather than a Delirium Tablet: a mirror's fog moves on while you stay to stabilise the Breach.",
      fr: "Le brouillard rend les rares de Breach bien plus rentables. Amenez-le avec un Grand Mirror plutôt qu'une Delirium Tablet : le brouillard d'un miroir avance pendant que vous restez stabiliser la Breach.",
    },
  },
  {
    of: ["delirium", "expedition"], synergy: "good", source: "strongbox",
    why: {
      en: "On a map under Grand Mirror fog, each Rare killed adds 1% deliriousness, and buried Strongboxes are full of Rares: Maxroll goes from 0 to 200% in one map. With a plain mirror, placing explosives costs you the fog.",
      fr: "Sur une carte sous le brouillard d'un Grand Mirror, chaque rare tué ajoute 1 % de délire, et les Strongboxes enterrés en sont pleins : Maxroll passe de 0 à 200 % en une carte. Avec un simple miroir, poser les explosifs vous fait perdre le brouillard.",
    },
  },
  {
    of: ["ritual", "abyss"], synergy: "neutral",
    why: {
      en: "Both like dense maps with many Rares, but we found no source saying that altars revive Abyssal monsters. Fine for variety.",
      fr: "Les deux aiment les cartes denses et pleines de rares, mais aucune source trouvée ne dit que les autels ressuscitent les monstres abyssaux. Bien pour varier.",
    },
  },
  {
    of: ["ritual", "breach"], synergy: "neutral",
    why: {
      en: "Each keeps to its own corner of the map. Only the general modifiers, such as more Rares, help both.",
      fr: "Chacune reste dans son coin de la carte. Seuls les modificateurs généraux, comme plus de rares, servent aux deux.",
    },
  },
  {
    of: ["ritual", "expedition"], synergy: "neutral",
    why: {
      en: "Tribute and explosives have nothing in common, and their best Tablet modifiers do not overlap.",
      fr: "Le Tribute et les explosifs n'ont rien en commun, et leurs meilleurs modificateurs de Tablets ne se recoupent pas.",
    },
  },
  ...(
    [
      ["delirium", "Vaal Beacons make you stop while the fog moves on.", "Les Vaal Beacons vous arrêtent pendant que le brouillard avance."],
      ["abyss", "Beacon monsters use the same general modifiers, nothing more.", "Les monstres des Vaal Beacons profitent des mêmes modificateurs généraux, rien de plus."],
      ["breach", "The two encounters do not affect each other.", "Les deux rencontres n'ont pas d'effet l'une sur l'autre."],
      ["ritual", "The two encounters do not affect each other.", "Les deux rencontres n'ont pas d'effet l'une sur l'autre."],
      ["expedition", "The two encounters do not affect each other.", "Les deux rencontres n'ont pas d'effet l'une sur l'autre."],
    ] as const
  ).map(
    ([other, en, fr]): Pair => ({
      of: ["temple", other],
      synergy: "neutral",
      why: {
        en: `${en} Crystals for the temple come faster with Temple Tablets only.`,
        fr: `${fr} Les cristaux du temple viennent plus vite avec des Temple Tablets seules.`,
      },
    }),
  ),
];

export interface Companion {
  id: TabletMechanic;
  synergy: Synergy;
  why: string;
  source: { title: string; url: string } | null;
}
/** The five other mechanics with Tablets, best match first. */
export function tabletCompanions(id: TabletMechanic, lang: Locale): Companion[] {
  return TABLET_MECHANICS.filter((x) => x !== id)
    .map((other) => {
      const found = PAIRS.filter((p) => p.of.includes(id) && p.of.includes(other));
      if (found.length !== 1) throw new Error(`Tablets: ${found.length} entries for ${id} + ${other}, expected 1`);
      const { synergy, why, source } = found[0];
      return { id: other, synergy, why: why[lang], source: source ? SOURCES[source] : null };
    })
    .sort((a, b) => SYNERGIES.indexOf(a.synergy) - SYNERGIES.indexOf(b.synergy));
}

/** One line of a setup: `mechanic` gives the line its colour, `mods` are in-game modifiers. */
interface TabletLine {
  n: number;
  tablet: string;
  mechanic?: TabletMechanic;
  mods?: string[];
}
interface Setup {
  title: Text;
  note: Text;
  tablets: TabletLine[];
  source?: Source;
}
const one = (id: TabletMechanic, mods?: string[], n = 1): TabletLine => ({ n, tablet: id === "temple" ? "Temple Tablet" : `${MECHANIC_INFO[id].name} Tablet`, mechanic: id, mods });

/** Raw ground loot: the trio Maxroll names as the best partners, one Tablet each. */
const GROUND_LOOT: Setup = {
  title: { en: "Raw currency, three mechanics", fr: "Monnaie brute, trois mécaniques" },
  note: {
    en: "The three best mechanics for ground loot, with the shared modifiers below on each Tablet. Maxroll names these partners for its Abyss farm; one plain Tablet of each is our budget version.",
    fr: "Les trois meilleures mécaniques pour le butin au sol, avec les modificateurs communs ci-dessous sur chaque Tablet. Maxroll cite ces partenaires pour son farm d'Abyss ; une Tablet simple de chaque est notre version économique.",
  },
  tablets: [one("abyss"), one("breach"), one("expedition")],
};
const FOG_AND_ALTARS: Setup = {
  title: { en: "Fog and altars", fr: "Brouillard et autels" },
  note: {
    en: "Follow the fog, then finish the altars where you killed the most. The Overseer Tablet can add Azmeri Spirits: with Ancient Enmities, possessed monsters give 25% more Tribute.",
    fr: "Suivez le brouillard, puis finissez les autels là où vous avez le plus tué. L'Overseer Tablet peut ajouter des Azmeri Spirits : avec Ancient Enmities, les monstres possédés donnent 25 % de Tribute en plus.",
  },
  tablets: [
    one("ritual", ["Ritual Altars in Map allow rerolling Favours (1-3) additional times"]),
    one("delirium", ["Delirium Monsters in Map have (15-30)% increased Pack Size"]),
    { n: 1, tablet: "Overseer Tablet", mods: ["Map contains (1-2) additional Azmeri Spirits"] },
  ],
};

const SETUPS: Record<TabletMechanic, Setup[]> = {
  breach: [
    {
      title: { en: "Breach only: Rares", fr: "Breach seule : les rares" },
      note: {
        en: "Over a dozen Rares at the end of each Unstable Breach. A big investment: the unique Tablet carries the farm.",
        fr: "Plus d'une douzaine de rares à la fin de chaque Unstable Breach. Gros investissement : la Tablet unique porte le farm.",
      },
      source: "breach",
      tablets: [
        { n: 1, tablet: "Wraeclast Besieged", mechanic: "breach", mods: ["Unstable Breaches in Map spawn 5 additional Rare Monsters when Stabilised"] },
        one("breach", ["Unstable Breaches in Map spawn 2 additional Rare Monsters when Stabilised"], 2),
      ],
    },
    GROUND_LOOT,
  ],
  ritual: [FOG_AND_ALTARS],
  delirium: [
    {
      title: { en: "Delirium only: boss rush", fr: "Delirium seul : la course aux boss" },
      note: {
        en: "Cheap and fast: rush the Map Boss in the fog to spawn Grand Mirrors, then keep the fogged maps for a richer farm.",
        fr: "Rapide et peu cher : foncez au boss de carte dans le brouillard pour faire apparaître des Grand Mirrors, puis gardez les cartes embrumées pour un farm plus riche.",
      },
      source: "bossRush",
      tablets: [
        one("delirium", ["Delirium Encounters in Map are (15-30)% more likely to spawn Unique Bosses"]),
        one("delirium", ["Delirium Fog in Map spawns (12-26)% increased Mirror Shards"]),
        one("delirium", ["(15-30)% increased Stack size of Simulacrum Splinters found in Map"]),
      ],
    },
    FOG_AND_ALTARS,
  ],
  expedition: [
    {
      title: { en: "Expedition only: buried Strongboxes", fr: "Expedition seule : les Strongboxes enterrés" },
      note: {
        en: "At least 12 Strongboxes per map, 18 once your Tablet modifiers have 50% increased effect. Look for monster rarity on each Tablet too.",
        fr: "Au moins 12 Strongboxes par carte, 18 dès que vos modificateurs de Tablets ont 50 % d'effet en plus. Cherchez aussi la rareté des monstres sur chaque Tablet.",
      },
      source: "strongbox",
      tablets: [one("expedition", ["Expeditions contain 2 buried Strongboxes in Map", "Map has (15-20)% increased Monster Rarity"], 3)],
    },
    GROUND_LOOT,
  ],
  abyss: [
    {
      title: { en: "Abyss only: chests, on a budget", fr: "Abyss seule : les coffres, à petit budget" },
      note: {
        en: "With two Tablets that double the chance of rewards, every pit gives some.",
        fr: "Avec deux Tablets qui doublent la chance de récompenses, chaque puits en donne.",
      },
      source: "chests",
      tablets: [
        one("abyss", ["Map has (20-40)% chance to contain four additional Abysses"]),
        one("abyss", ["Abyss Pits in Map are twice as likely to have Rewards"], 2),
      ],
    },
    {
      title: { en: "Four Tablets in a City, high-end", fr: "Quatre Tablets en City, haut de gamme" },
      note: {
        en: "For City maps at 200% deliriousness, with the fourth slot from History of the Precursors and Hilda as Master. The unique Tablet has a single use and adds 14 to 18 Abysses. On the three others, look for the additional random modifier and more Rare Monsters.",
        fr: "Pour des cartes City à 200 % de délire, avec le quatrième emplacement de History of the Precursors et Hilda comme Master. La Tablet unique n'a qu'une utilisation et ajoute 14 à 18 Abysses. Sur les trois autres, cherchez le modificateur aléatoire supplémentaire et plus de monstres rares.",
      },
      source: "abyss",
      tablets: [
        { n: 1, tablet: "Unforeseen Consequences", mechanic: "abyss" },
        one("breach"),
        one("expedition"),
        { n: 1, tablet: "Irradiated Tablet" },
      ],
    },
    GROUND_LOOT,
  ],
  temple: [
    {
      title: { en: "Temple only: crystals for Atziri", fr: "Temple seul : des cristaux pour Atziri" },
      note: {
        en: "Three perfect Tablets give a 30% chance of an extra crystal. If they cost too much, plain Temple Tablets do the job.",
        fr: "Trois Tablets parfaites donnent 30 % de chance d'un cristal de plus. Si elles coûtent trop cher, des Temple Tablets simples suffisent.",
      },
      source: "atziri",
      tablets: [one("temple", ["(5-10)% chance to gain an additional Crystal from Vaal Beacons in Map"], 3)],
    },
  ],
};
export const tabletSetups = (id: TabletMechanic, lang: Locale) =>
  SETUPS[id].map((s) => ({ title: s.title[lang], note: s.note[lang], tablets: s.tablets, source: s.source ? SOURCES[s.source] : null }));

/** Modifiers any Tablet can roll that help every mechanic on the map. */
export const SHARED_MODS = [
  "Map has (25-35)% increased number of Rare Monsters",
  "Monsters have (10-15)% increased Effectiveness",
  "Map has (15-20)% increased Monster Rarity",
  "Map has 1 additional random Modifier",
  "(8-12)% increased Rarity of Items found in Map",
];
/** Where the rules on mixing Tablets come from. */
export const TABLET_RULE_SOURCES = [SOURCES.abyss, SOURCES.tablets];
