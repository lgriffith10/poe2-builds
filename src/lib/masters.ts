/**
 * Atlas Master to pick for a mechanic (/farming/<slug>#master): which one, the four abilities to turn on and when to
 * switch to another.
 *
 * Ability texts come from poe2db (1.0). A choice with a `source` is the Master of that Maxroll strategy, with the four
 * abilities of its planner; an ability marked `ours`, or a choice without a source, is our own reading, and the page
 * says so. The two trials are not maps, so they have no Master to pick.
 */
import type { Locale } from "@/i18n/config";
import type { Master } from "./atlas-strategies";
import { SOURCES, type TabletMechanic } from "./tablets";

export const MASTER_NAMES: Record<Master, string> = { jado: "Jado", hilda: "Hilda", doryani: "Doryani" };
type Text = Record<Locale, string>;

/** `icon`: the ability's tile in public/data/atlas-art/masters (scripts/atlas-data.mjs). */
const ABILITIES = {
  "Unexpected Missions": { icon: "JadoKeystone3", effect: "Corrupted Waystones open a random Map area, with 1 additional random Modifier" },
  "Unforeseen Threats": { icon: "JadoKeystone4", effect: "5% chance on completing Maps for a nearby Anomaly Map to be revealed" },
  "Mysterious Gifts": { icon: "JadoKeystone5", effect: "Rare Strongbox Monsters have 5% chance to drop a Cryptic Key" },
  "Partial Translations": { icon: "JadoKeystone7", effect: "Randomly gain between 0 and 40% increased effect of Explicit Modifiers on Tablets" },
  "Long Days": { icon: "JadoKeystone9", effect: "20% more chance of Random Extra Content" },
  "Untold Histories": { icon: "JadoKeystone11", effect: "Pinnacle Bosses take 35% less Damage and have 50% increased chance to drop Lineage Supports" },
  "Stitch the Flesh": { icon: "DoryaniKeystone1", effect: "Your Maps have an additional Revival, up to 6" },
  "Evolutionary Pressure": { icon: "DoryaniKeystone3", effect: "1% increased Rarity of Items and 2% increased Monster Effectiveness per Explicit Modifier on the Map" },
  "Improved Calibration": { icon: "DoryaniKeystone4", effect: "Waystones have 25% more effect of Prefix Modifiers, or of Suffix Modifiers" },
  "Hidden Patterns": { icon: "DoryaniKeystone9", effect: "10% chance when completing a Map to make nearby Maps accessible" },
  "Breeding Season": { icon: "HildaKeystone1", effect: "15% increased Rare Monsters, with 25% increased chance of Monster Modifiers" },
  "Mighty Prey": { icon: "HildaKeystone2", effect: "25% chance to upgrade Map Bosses to Powerful Map Bosses" },
  "Soul Eaters": { icon: "HildaKeystone5", effect: "Map Bosses have 2% increased Effectiveness per 100 Power of Monsters slain in the Area" },
  "Ancient Inscriptions": { icon: "HildaKeystone8", effect: "8% increased effect of Explicit Modifiers on Tablets for each type of Tablet affecting Map area" },
  "Claimed Territories": { icon: "HildaKeystone12", effect: "Overlord's Influence and Overlord's Domain have 45% chance to add twice as much content" },
} as const;
type Ability = keyof typeof ABILITIES;

interface Pick {
  ability: Ability;
  why: Text;
  ours?: boolean;
}
interface Choice {
  master: Master;
  why: Text;
  picks: [Pick, Pick, Pick, Pick];
  source?: keyof typeof SOURCES;
  /** The other Masters, when they become the better choice. */
  otherwise: { master: Master; when: Text }[];
}
const p = (ability: Ability, en: string, fr: string, ours?: boolean): Pick => ({ ability, why: { en, fr }, ours });

const missions = p("Unexpected Missions", "One more modifier on every corrupted map, so corrupt your Waystones.", "Un modificateur de plus sur chaque carte corrompue : corrompez donc vos Waystones.");
const threats = p("Unforeseen Threats", "A bonus along the way: Anomaly maps hold special bosses.", "Un bonus en chemin : les cartes Anomaly cachent des boss spéciaux.");
const longDays = p("Long Days", "More Shrines, Strongboxes and Rogue Exiles in passing.", "Plus de Shrines, de Strongboxes et de Rogue Exiles au passage.");

const mixing = (en: string, fr: string) => ({
  master: "hilda" as const,
  when: {
    en: `${en} Ancient Inscriptions then gives a steady 24% effect, more than Jado's 20% average.`,
    fr: `${fr} Ancient Inscriptions donne alors 24 % d'effet à coup sûr, plus que les 20 % de Jado en moyenne.`,
  },
});
const dying = {
  master: "doryani" as const,
  when: {
    en: "If you die too often: Stitch the Flesh adds a revival to each map.",
    fr: "Si vous mourez trop souvent : Stitch the Flesh ajoute une résurrection à chaque carte.",
  },
};

const CHOICES: Record<TabletMechanic, Choice> = {
  breach: {
    master: "jado",
    source: "breach",
    why: {
      en: "The Breach farm rests on Tablets that add Rares when a Breach stabilises. Jado strengthens those very modifiers: an average roll adds one Rare to each Unstable Breach, the best one adds two.",
      fr: "Le farm de Breach repose sur des Tablets qui ajoutent des rares quand la Breach se stabilise. Jado renforce justement ces modificateurs : un tirage moyen ajoute un rare à chaque Unstable Breach, le meilleur en ajoute deux.",
    },
    picks: [
      p("Partial Translations", "The reason to take him: more Rares in every Breach.", "La raison de le prendre : plus de rares dans chaque Breach."),
      p("Unexpected Missions", "One more modifier. The random area even helps: City layouts are poor for Breach.", "Un modificateur de plus. La zone au hasard aide même : les cartes City se prêtent mal à Breach."),
      longDays,
      threats,
    ],
    otherwise: [mixing("If you run Breach, Abyss and Expedition Tablets together.", "Si vous posez ensemble des Tablets de Breach, d'Abyss et d'Expedition."), dying],
  },
  ritual: {
    master: "hilda",
    why: {
      en: "Ritual goes best with Delirium, so with Tablets of different types, and Hilda rewards each type. She also adds Rares, which the altars bring back a second time.",
      fr: "Ritual se marie surtout avec Delirium, donc avec des Tablets de types différents, et Hilda récompense chaque type. Elle ajoute aussi des rares, que les autels font revenir une deuxième fois.",
    },
    picks: [
      p("Ancient Inscriptions", "24% effect with Ritual, Delirium and Overseer Tablets.", "24 % d'effet avec des Tablets Ritual, Delirium et Overseer."),
      p("Breeding Season", "More Rares to kill in the circles, then to kill again.", "Plus de rares à tuer dans les cercles, puis à retuer."),
      p("Mighty Prey", "A Powerful Map Boss on one map in four, helped by the Overseer Tablet.", "Un Powerful Map Boss une carte sur quatre, que l'Overseer Tablet met en valeur."),
      p("Soul Eaters", "The denser the map, the more its boss is worth.", "Plus la carte est dense, plus son boss rapporte."),
    ],
    otherwise: [
      {
        master: "jado",
        when: {
          en: "If you place three Ritual Tablets: Partial Translations can strengthen all their Tribute, reroll and Omen modifiers.",
          fr: "Si vous posez trois Ritual Tablets : Partial Translations peut renforcer tous leurs modificateurs de Tribute, de relance et d'Omens.",
        },
      },
      dying,
    ],
  },
  delirium: {
    master: "doryani",
    source: "bossRush",
    why: {
      en: "The boss rush is about crossing the Atlas fast to find Grand Mirrors and City maps. Doryani opens nearby maps for you. Maxroll notes that all three Masters work here; he is simply the best for exploring.",
      fr: "La course aux boss consiste à traverser l'Atlas vite pour trouver des Grand Mirrors et des cartes City. Doryani vous ouvre les cartes voisines. Maxroll précise que les trois Masters conviennent ici : il est simplement le meilleur pour explorer.",
    },
    picks: [
      p("Hidden Patterns", "The reason to take him: you cross the Atlas much faster.", "La raison de le prendre : vous traversez l'Atlas bien plus vite."),
      p("Improved Calibration", "Choose Prefixes: they carry the rewards of a Waystone.", "Choisissez les préfixes : ce sont eux qui portent les récompenses d'une Waystone."),
      p("Evolutionary Pressure", "Rarity and effectiveness, free, on maps with six modifiers.", "De la rareté et de l'efficacité gratuites sur des cartes à six modificateurs."),
      p("Stitch the Flesh", "A safety net when rushing bosses in the fog.", "Un filet de sécurité quand on fonce aux boss dans le brouillard."),
    ],
    otherwise: [
      mixing("If you mix Delirium, Ritual and Overseer Tablets.", "Si vous mélangez des Tablets Delirium, Ritual et Overseer."),
      {
        master: "jado",
        when: {
          en: "Once you farm with three Delirium Tablets instead of exploring: he can strengthen their fog, splinter and boss modifiers.",
          fr: "Quand vous farmez avec trois Delirium Tablets au lieu d'explorer : il peut renforcer leurs modificateurs de brouillard, de Splinters et de boss.",
        },
      },
    ],
  },
  expedition: {
    master: "jado",
    source: "strongbox",
    why: {
      en: "At 50% increased effect, three Tablets give 18 buried Strongboxes instead of 12. Jado is the surest way to reach that threshold, along with the Tablet nodes of the Atlas tree.",
      fr: "À 50 % d'effet en plus, trois Tablets donnent 18 Strongboxes enterrés au lieu de 12. Jado est le meilleur moyen d'atteindre ce seuil, avec les nœuds de Tablets de l'arbre d'Atlas.",
    },
    picks: [
      p("Partial Translations", "The reason to take him: six more Strongboxes when the roll is good.", "La raison de le prendre : six Strongboxes de plus quand le tirage est bon."),
      p("Mysterious Gifts", "A Cryptic Key reopens your best Strongbox, or sells.", "Une Cryptic Key rouvre votre meilleur Strongbox, ou se vend."),
      { ...missions, ours: true },
      { ...longDays, ours: true },
    ],
    otherwise: [mixing("If you run Expedition, Breach and Abyss Tablets together.", "Si vous posez ensemble des Tablets d'Expedition, de Breach et d'Abyss."), dying],
  },
  abyss: {
    master: "hilda",
    source: "abyss",
    why: {
      en: "The Omen and currency farm uses one Tablet of each type, up to four in a City: 32% increased effect. And everything rests on Rares, which Hilda makes more numerous and more rewarding.",
      fr: "Le farm d'Omens et de monnaie utilise une Tablet de chaque type, jusqu'à quatre en City : 32 % d'effet en plus. Et tout repose sur les rares, que Hilda rend plus nombreux et plus rentables.",
    },
    picks: [
      p("Ancient Inscriptions", "The reason to take her, as long as each Tablet is of a different type.", "La raison de la prendre, tant que chaque Tablet est d'un type différent."),
      p("Breeding Season", "More Rares, each with more modifiers, so more loot.", "Plus de rares, avec plus de modificateurs, donc plus de butin."),
      p("Soul Eaters", "Pits release hordes, and each kill makes the Map Boss more rewarding.", "Les puits libèrent des hordes, et chaque mort rend le boss de carte plus rentable."),
      p("Claimed Territories", "Extra content around Powerful Map Bosses, if you took both Overlord nodes.", "Du contenu en plus autour des Powerful Map Bosses, si vous avez pris les deux nœuds Overlord."),
    ],
    otherwise: [
      {
        master: "jado",
        when: {
          en: "If you farm chests with three Abyss Tablets: Partial Translations raises the chance of four additional Abysses. That is Maxroll's choice for its budget version.",
          fr: "Si vous farmez les coffres avec trois Abyss Tablets : Partial Translations augmente la chance d'avoir quatre Abysses de plus. C'est le choix de Maxroll pour sa version économique.",
        },
      },
      dying,
    ],
  },
  temple: {
    master: "jado",
    source: "atziri",
    why: {
      en: "He helps at both ends: more crystals from your Temple Tablets to open the temple, then a better chance of a Lineage Support on Atziri.",
      fr: "Il aide aux deux bouts : plus de cristaux grâce à vos Temple Tablets pour ouvrir le temple, puis plus de chances d'avoir un Lineage Support sur Atziri.",
    },
    picks: [
      p("Partial Translations", "Raises the chance of an extra crystal on each Vaal Beacon.", "Augmente la chance d'un cristal de plus sur chaque Vaal Beacon."),
      p("Untold Histories", "Atziri drops Atziri's Communion more often, and takes less damage: expect a longer fight.", "Atziri lâche plus souvent Atziri's Communion, mais subit moins de dégâts : le combat sera plus long."),
      p("Mysterious Gifts", "Cryptic Keys from Strongboxes found on the way.", "Des Cryptic Keys sur les Strongboxes trouvés en chemin."),
      threats,
    ],
    otherwise: [dying],
  },
};

export function mechanicMaster(id: TabletMechanic, lang: Locale) {
  const c = CHOICES[id];
  return {
    master: c.master,
    why: c.why[lang],
    source: c.source ? SOURCES[c.source] : null,
    picks: c.picks.map((x) => ({ name: x.ability, ...ABILITIES[x.ability], why: x.why[lang], ours: Boolean(x.ours) })),
    otherwise: c.otherwise.map((o) => ({ master: o.master, when: o.when[lang] })),
  };
}
export const MASTER_LIST_SOURCE = { title: "Atlas Masters (poe2db)", url: "https://poe2db.tw/us/Atlas_Masters" };
