/**
 * Atlas strategies of the planner (/farming/planner): for each goal, the main tree's nodes in the order to take them,
 * with the option to pick on keystones.
 *
 * What a node does and when it unlocks comes from the game data (scripts/atlas-data.mjs). The "currency" order, and
 * the advice to start with Shrines on a fragile character, follow GamerBlurb's 1.0 Atlas guide (19 December 2026);
 * the other orders are our own reading of the nodes. The whole tree fills up in the end (75 points): a strategy only
 * decides what comes first.
 */
import type { Locale } from "@/i18n/config";
import { atlasNeighbours, type AtlasNode, type AtlasTree } from "./atlas-svg";
import type { MechanicId } from "./farming";

export const GOALS = ["progress", "currency", "bosses", "crafting", "uniques"] as const;
export type Goal = (typeof GOALS)[number];
/** How far the endgame quests are: each step unlocks a part of the main tree. */
export const STAGES = ["start", "gateway", "enigma", "monolith", "fortress"] as const;
export type Stage = (typeof STAGES)[number];
export type Master = "doryani" | "hilda" | "jado";

/** Step that unlocks a node; null for the five nodes found in special maps, which are left out of the 75 points. */
export function nodeStage(node: AtlasNode): Stage | null {
  const r = node.requires;
  if (!r) return "start";
  if (r.includes("entering")) return null;
  if (r.includes("Gateway")) return "gateway";
  if (r.includes("Enigma")) return "enigma";
  if (r.includes("Burning Monolith")) return "monolith";
  if (r.includes("Halls") || r.includes("Pinnacle")) return "fortress";
  throw new Error(`Atlas node "${node.name}": unknown requirement "${r}"`);
}

type Text = Record<Locale, string>;
interface Target {
  node: string;
  why: Text;
  /** Keystones: start of the option to pick. */
  pick?: string;
}
const t = (node: string, en: string, fr: string, pick?: string): Target => ({ node, why: { en, fr }, pick });

const SHRINES_FIRST: Target[] = [
  t("Scattered Relics", "Four times as many Shrines: each one makes the map easier.", "Quatre fois plus de Shrines : chacun rend la map plus facile."),
  t("Seasonal Blessing", "Their buffs are stronger and last longer.", "Leurs bonus sont plus forts et durent plus longtemps."),
  t("Eons of Contamination", "Magic monsters rather than Rare ones, and more Waystones from bosses.", "Des monstres magiques plutôt que des rares, et plus de Waystones sur les boss."),
];
const TABLETS: Target[] = [
  t("Environment of the Exceptional", "Rare Tablets with one more modifier, and 15% more Waystones from bosses.", "Des Tablets rares avec un modificateur de plus, et 15 % de Waystones en plus sur les boss."),
];
const FORTRESS: Target[] = [
  t("Matriarch's Power", "Every Tablet on the map strengthens the others.", "Chaque Tablet posée sur la map renforce les autres."),
  t("Patriarch's Power", "Every Tablet strengthens your Waystone's modifiers.", "Chaque Tablet renforce les modificateurs de votre Waystone."),
  t("Divine Power", "Some maps no longer use up a Tablet charge.", "Certaines maps ne consomment plus de charge de Tablet."),
];

const TARGETS: Record<Goal, Target[]> = {
  progress: [
    t("Fellow Outcasts", "More Rogue Exiles, who can drop an extra Waystone.", "Plus de Rogue Exiles, qui peuvent lâcher un Waystone de plus."),
    t("Dressed in Fineries", "On the way, and Exiles carry better gear.", "Sur le chemin, et les Exiles portent un meilleur équipement."),
    t("Eons of Domination", "10% more Waystones from bosses, and Overseer Tablets to add Powerful Map Bosses.", "10 % de Waystones en plus sur les boss, et des Tablets Overseer pour ajouter des Powerful Map Bosses."),
    ...SHRINES_FIRST,
    t("Delwyn's Tracking", "On the way, with four times as many Azmeri Spirits.", "Sur le chemin, avec quatre fois plus d'Azmeri Spirits."),
    t("Light of the Draíocht", "On the way; Spirits can possess map bosses.", "Sur le chemin ; les Spirits peuvent posséder les boss de map."),
    t("Eons of Escalation", "The third node with 10% more Waystones, and 75% more Rare monsters.", "Le troisième nœud à 10 % de Waystones en plus, et 75 % de monstres rares en plus."),
    t("Forest Adept", "Opens the way up, with more Rogue Exiles in Forest areas.", "Ouvre la suite de l'arbre, avec plus de Rogue Exiles dans les zones Forest."),
    t("Grass Adept", "Opens the way up, with larger packs in Grass areas.", "Ouvre la suite de l'arbre, avec des packs plus gros dans les zones Grass."),
    t("Mutating Monsters", "10% more Tablets and Waystones.", "10 % de Tablets et de Waystones en plus."),
    t("Adaptive Biology", "10% more Tablets and Waystones again.", "Encore 10 % de Tablets et de Waystones en plus."),
    t("The Journey Ahead", "More monsters, so more of everything.", "Plus de monstres, donc plus de tout.", "10% increased Pack Size"),
    t("Uncommon Alliances", "Rogue Exiles can also drop Tablets.", "Les Rogue Exiles peuvent aussi lâcher des Tablets."),
    t("Overlord's Domain", "Powerful Map Bosses, your source of higher tiers, also bring a Rogue Exile.", "Les Powerful Map Bosses, qui vous font monter en palier, amènent aussi un Rogue Exile.", "1 additional Rogue Exiles"),
    t("Cataclysm's Wake", "On the way; areas with a Powerful Map Boss can be Corrupted.", "Sur le chemin ; les zones avec un Powerful Map Boss peuvent être Corrupted."),
    ...TABLETS,
    t("Healing the Land", "On the way; Cleansed areas can drop Fracturing Orbs.", "Sur le chemin ; les zones Cleansed peuvent lâcher des Fracturing Orbs."),
    t("Mountain Mastery", "60% more Tablets in Mountain areas.", "60 % de Tablets en plus dans les zones de montagne.", "60% increased Quantity of Tablets"),
    t("Civil Turmoil", "On the way, with larger packs in City areas.", "Sur le chemin, avec des packs plus gros en ville."),
    t("Spirit-Touched Spoils", "Leads to the last nodes; possessed monsters drop more Idols.", "Mène aux derniers nœuds ; les monstres possédés lâchent plus d'Idols."),
    ...FORTRESS,
  ],
  currency: [
    t("Delwyn's Tracking", "Four times as many Azmeri Spirits, the heart of this strategy.", "Quatre fois plus d'Azmeri Spirits, le cœur de cette stratégie."),
    t("Light of the Draíocht", "Spirits can possess map bosses, and some are Sacred.", "Les Spirits peuvent posséder les boss de map, et certains sont Sacred."),
    t("Eons of Escalation", "75% more Rare monsters for Spirits to possess.", "75 % de monstres rares en plus à faire posséder."),
    t("Grass Adept", "More Spirits and larger packs in Grass areas.", "Plus de Spirits et des packs plus gros dans les zones Grass."),
    ...SHRINES_FIRST,
    t("Divined Blessing", "Rarer loot from the monsters around Shrines.", "Un butin plus rare sur les monstres autour des Shrines.", "15% increased Rarity"),
    t("Adaptive Biology", "Opens the rest of the tree, with 10% more Tablets.", "Ouvre la suite de l'arbre, avec 10 % de Tablets en plus."),
    t("Evolving Throngs", "Larger magic packs empower Spirits faster.", "De plus gros packs magiques renforcent les Spirits plus vite.", "30% increased Magic Pack Size"),
    t("Curious Spirits", "A Shrine can release a Spirit.", "Un Shrine peut libérer un Spirit."),
    t("Nemesis Rising", "Rarer loot from Rare monsters.", "Un butin plus rare sur les monstres rares.", "15% increased Rarity"),
    t("Viridi's Sacrifice", "Spirits can be empowered 50% further: the key node here.", "Les Spirits montent 50 % plus haut en puissance : le nœud clé ici."),
    t("On the Wind", "A Spirit no longer vanishes when you step away.", "Un Spirit ne disparaît plus quand vous vous éloignez.", "Azmeri Spirits no longer dematerialise"),
    t("Overlord's Influence", "One more Spirit with every Powerful Map Boss.", "Un Spirit de plus avec chaque Powerful Map Boss.", "1 additional Azmeri Spirits"),
    t("The Chosen Path", "Raises the chance of Spirits once more, by 300%.", "Augmente encore de 300 % la chance de Spirits.", "Azmeri Spirits"),
    t("Healing the Land", "Cleansed areas can drop Fracturing Orbs.", "Les zones Cleansed peuvent lâcher des Fracturing Orbs."),
    t("Gift of the Cleansed", "More Spirits, and more Sacred ones, in Cleansed areas.", "Plus de Spirits, et plus de Sacred, dans les zones Cleansed.", "100% increased chance of Azmeri Spirits"),
    t("Grass Mastery", "Basic currency can drop as its Greater version.", "La monnaie de base peut tomber en version Greater.", "12% chance Basic"),
    t("Civil Turmoil", "On the way, with larger packs in City areas.", "Sur le chemin, avec des packs plus gros en ville."),
    t("Spirit-Touched Spoils", "50% more Idols and Rites of Passage, which sell well.", "50 % d'Idols et de Rites of Passage en plus, qui se vendent bien."),
    t("Sacred Sap", "Spirits gain power faster.", "Les Spirits montent plus vite en puissance.", "50% increased Azmeri Spirit empowerment"),
    ...TABLETS,
    ...FORTRESS,
  ],
  bosses: [
    t("Serle's Legacy", "Four times as many Summoning Circles, and they can make a nearby boss Powerful.", "Quatre fois plus de Summoning Circles, qui peuvent rendre Powerful un boss voisin."),
    t("Energised Runes", "Their bosses are stronger, and sometimes there are two.", "Leurs boss sont plus forts, et parfois ils sont deux."),
    t("Eons of Domination", "Rarer boss loot, and Overseer Tablets to add Powerful Map Bosses.", "Un butin de boss plus rare, et des Tablets Overseer pour ajouter des Powerful Map Bosses."),
    t("Blood on the Stones", "Fewer packs, a stronger boss.", "Moins de packs, un boss plus fort.", "Summoning Circle Bosses are Powerful"),
    t("Swamp Adept", "In Swamp areas a Rare monster can turn into a map boss.", "Dans les zones Swamp, un monstre rare peut devenir un boss de map."),
    t("Mutating Monsters", "Opens the rest of the tree, with 10% more Waystones from bosses.", "Ouvre la suite de l'arbre, avec 10 % de Waystones en plus sur les boss."),
    t("The Journey Ahead", "Rarer loot everywhere, bosses included.", "Un butin plus rare partout, boss compris.", "15% increased Rarity"),
    t("Irregular Stones", "A Circle can summon a Deadly Map Boss.", "Un Circle peut invoquer un Deadly Map Boss."),
    t("Overlord's Domain", "A Summoning Circle with every Powerful Map Boss.", "Un Summoning Circle avec chaque Powerful Map Boss.", "A Summoning Circle"),
    t("The Chosen Path", "Raises the chance of Summoning Circles once more, by 300%.", "Augmente encore de 300 % la chance de Summoning Circles.", "Summoning Circles"),
    t("Cataclysm's Wake", "Areas with a Powerful Map Boss can be Corrupted.", "Les zones avec un Powerful Map Boss peuvent être Corrupted."),
    t("Swamp Mastery", "On the way; Chaos Orbs can drop as Exalted Orbs.", "Sur le chemin ; des Chaos Orbs peuvent tomber en Exalted Orbs.", "30% chance Chaos Orbs"),
    t("Civil Contentment", "A Citadel boss can invade your City areas.", "Un boss de Citadel peut envahir vos villes."),
    t("Lord of the Runes", "In cities, a Circle can summon a Citadel boss.", "En ville, un Circle peut invoquer un boss de Citadel."),
    t("History of the Precursors", "Five Powerful Map Bosses bring the Citadel boss to full power.", "Cinq Powerful Map Bosses amènent le boss de Citadel à pleine puissance.", "Defeat 5 Powerful Map Bosses"),
    t("Patriarch's Power", "18% rarer loot from Unique monsters.", "Un butin 18 % plus rare sur les monstres uniques."),
    t("Matriarch's Power", "15% more items from map bosses.", "15 % d'objets en plus sur les boss de map."),
    t("Divine Power", "Some maps no longer use up a Tablet charge.", "Certaines maps ne consomment plus de charge de Tablet."),
  ],
  crafting: [
    t("Edict's Aftermath", "Four times as many Essence monsters.", "Quatre fois plus de monstres à Essence."),
    t("Multi-Dimensional Lattice", "An Exalted Orb adds an Essence to the monster.", "Un Exalted Orb ajoute une Essence au monstre."),
    t("Essence Dowsing", "Pick the family your item needs: Body gives life.", "Prenez la famille dont votre objet a besoin : Body donne de la vie.", "Greater Essence of the Body"),
    t("Eons of Escalation", "75% more Rare monsters, and 10% more Waystones.", "75 % de monstres rares en plus, et 10 % de Waystones en plus."),
    t("Desert Adept", "More Essences in Desert areas, and more of them Perfect.", "Plus d'Essences dans les zones Desert, et plus de Perfect."),
    t("Mutating Monsters", "Opens the rest of the tree, with 10% more Tablets.", "Ouvre la suite de l'arbre, avec 10 % de Tablets en plus."),
    t("Nemesis Rising", "On the way; rarer loot from Rare monsters.", "Sur le chemin ; un butin plus rare sur les monstres rares.", "15% increased Rarity"),
    t("Crystalline Overgrowth", "30% more Perfect Essences.", "30 % de Perfect Essences en plus."),
    t("Crystalline Patterns", "A second family to look for: Haste gives attack speed.", "Une deuxième famille à viser : Haste donne de la vitesse d'attaque.", "Greater/Perfect Essence of Haste"),
    t("Overlord's Domain", "One more Essence with every Powerful Map Boss.", "Une Essence de plus avec chaque Powerful Map Boss.", "1 additional Essences"),
    t("The Chosen Path", "Raises the chance of Essences once more, by 300%.", "Augmente encore de 300 % la chance d'Essences.", "Essences"),
    t("Cataclysm's Wake", "Opens the Corruption nodes.", "Ouvre les nœuds de Corruption."),
    t("Heart of Corruption", "One more Essence per monster in Corrupted areas.", "Une Essence de plus par monstre dans les zones Corrupted.", "100% increased chance of Essences"),
    t("Desert Mastery", "On the way; Alchemy Orbs can drop as Regal Orbs.", "Sur le chemin ; des Alchemy Orbs peuvent tomber en Regal Orbs.", "20% chance Alchemy Orbs"),
    t("Civil Contentment", "On the way; more Exceptional Items in City areas.", "Sur le chemin ; plus d'Exceptional Items en ville."),
    t("Intensifying Energies", "Corrupting an Essence can change it twice.", "Corrompre une Essence peut la changer deux fois."),
    t("Corrupted Lattices", "Corrupting never frees the monster by accident.", "Corrompre ne libère plus jamais le monstre par accident.", "Corrupting Essences cannot immediately"),
    ...TABLETS,
    ...FORTRESS,
  ],
  uniques: [
    t("Fellow Outcasts", "Four times as many Rogue Exiles, who drop what they wear.", "Quatre fois plus de Rogue Exiles, qui lâchent ce qu'ils portent."),
    t("Dressed in Fineries", "They wear Unique items 20% more often.", "Ils portent des uniques 20 % plus souvent."),
    t("Well-equipped Opponents", "Pick your character's attribute: their gear will match it.", "Prenez l'attribut de votre personnage : leur équipement ira avec."),
    t("Eons of Domination", "15% rarer loot from Unique monsters, Exiles included.", "Un butin 15 % plus rare sur les monstres uniques, Exiles compris."),
    t("Forest Adept", "More Exiles in Forest areas.", "Plus d'Exiles dans les zones Forest."),
    t("Mutating Monsters", "Opens the rest of the tree, with 10% more Tablets.", "Ouvre la suite de l'arbre, avec 10 % de Tablets en plus."),
    t("The Journey Ahead", "Rarer loot everywhere.", "Un butin plus rare partout.", "15% increased Rarity"),
    t("Uncommon Alliances", "Exiles can come in pairs.", "Les Exiles peuvent venir par deux."),
    t("Legendary Duels", "Pick the kind of Unique you want.", "Choisissez le type d'unique que vous cherchez."),
    t("Overlord's Domain", "One more Exile with every Powerful Map Boss.", "Un Exile de plus avec chaque Powerful Map Boss.", "1 additional Rogue Exiles"),
    t("The Chosen Path", "Raises the chance of Exiles once more, by 300%.", "Augmente encore de 300 % la chance d'Exiles.", "Rogue Exiles"),
    t("Cataclysm's Wake", "Opens the Corruption nodes.", "Ouvre les nœuds de Corruption."),
    t("Heart of Corruption", "More Exiles in Corrupted areas.", "Plus d'Exiles dans les zones Corrupted.", "100% increased chance of Rogue Exiles"),
    t("Forest Mastery", "On the way; more Lineage Supports.", "Sur le chemin ; plus de Lineage Supports.", "60% increased chance to find Lineage"),
    t("Civil Contentment", "On the way; more Exceptional Items in City areas.", "Sur le chemin ; plus d'Exceptional Items en ville."),
    t("Famous Locals", "Exiles in pairs in cities, with more Exceptional Items.", "Des Exiles par deux en ville, avec plus d'Exceptional Items."),
    ...TABLETS,
    ...FORTRESS,
  ],
};

/** Mechanics that go well with a goal: they get one more point in the ranking, for this reason. */
export const GOAL_MECHANICS: Record<Goal, Partial<Record<MechanicId, Text>>> = {
  progress: {},
  currency: {
    ritual: {
      en: "Goes with this tree: with Ancient Enmities, monsters touched by Spirits give 25% more Tribute.",
      fr: "Va avec cet arbre : avec Ancient Enmities, les monstres touchés par les Spirits donnent 25 % de Tribute en plus.",
    },
    expedition: { en: "First in Maxroll's farming tier list of 17 December.", fr: "Première de la tier list de farm de Maxroll du 17 décembre." },
  },
  bosses: {},
  crafting: {},
  uniques: {},
};

export const goalMaster = (goal: Goal, fragile: boolean): Master => (fragile ? "doryani" : goal === "uniques" ? "jado" : goal === "progress" || goal === "bosses" ? "hilda" : "doryani");

export interface PlanStep {
  id: number;
  stage: Stage;
  why: Text;
  /** The option to pick, as the game writes it. */
  pick: string | null;
}

/** The nodes to take up to `stage`, in order. Throws when a strategy does not match the tree (checked at build time). */
export function atlasPlan(tree: AtlasTree, goal: Goal, stage: Stage, fragile: boolean): PlanStep[] {
  const byName = new Map(Object.entries(tree.nodes).map(([id, n]) => [n.name, Number(id)]));
  const adj = atlasNeighbours(tree);
  const names = new Set<string>();
  const targets = [...(fragile ? SHRINES_FIRST : []), ...TARGETS[goal]].filter((x) => !names.has(x.node) && names.add(x.node));
  const taken = new Set([tree.root]);
  const steps: PlanStep[] = [];
  for (const s of STAGES.slice(0, STAGES.indexOf(stage) + 1)) {
    let left = targets.filter((x) => {
      const id = byName.get(x.node);
      if (id === undefined) throw new Error(`Atlas strategy "${goal}": unknown node "${x.node}"`);
      return nodeStage(tree.nodes[id]) === s;
    });
    // A node waits until one of its neighbours is taken: the order above stays readable, the path always valid.
    while (left.length) {
      const next = left.find((x) => adj.get(byName.get(x.node)!)!.some((n) => taken.has(n)));
      if (!next) throw new Error(`Atlas strategy "${goal}" (${s}): ${left.map((x) => x.node).join(", ")} cannot be reached`);
      left = left.filter((x) => x !== next);
      const id = byName.get(next.node)!;
      const pick = next.pick ? tree.nodes[id].options?.find((o) => o.startsWith(next.pick!)) : null;
      if (pick === undefined) throw new Error(`Atlas strategy "${goal}": "${next.node}" has no option "${next.pick}"`);
      taken.add(id);
      steps.push({ id, stage: s, why: next.why, pick });
    }
  }
  return steps;
}
