// Item comparison: two items copied in game (Ctrl+C, English or French client), read with the price check's parser
// (src/lib/price-check.ts), matched stat by stat and scored. Only items of the same family (bow with bow, helmet with
// helmet) are compared. The score is a weighted share per stat, not a damage or survival simulation: each stat both
// items can have is split between them by value, then weighted by the importance the player gives its group.

import { statKey } from "./craft-import";
import { CASTER_WEAPONS } from "./trade-categories";
import type { PricedItem, PriceLine } from "./price-check";
import { DEFAULT_SETTINGS, parseWeapon, weaponDps, type DpsSettings } from "./weapon-dps";

export const GROUPS = ["offense", "life", "defense", "res", "attr", "speed", "other"] as const;
export type Group = (typeof GROUPS)[number];
export type Weights = Record<Group, number>;

export interface CompareRow {
  key: string;
  group: Group;
  /** prop / pseudo: code worded by the interface; line: the mod with its numbers as "#". */
  kind: "prop" | "pseudo" | "dps" | "line";
  label: string;
  a: number | null;
  b: number | null;
  tierA: string | null;
  tierB: string | null;
  /** Counted in the score (lines already summed in a pseudo total are shown only). */
  scored: boolean;
}

export interface GroupScore {
  group: Group;
  a: number;
  b: number;
}

export interface CompareResult {
  rows: CompareRow[];
  /** Points of each item (sum over scored rows of weight × share). */
  a: number;
  b: number;
  groups: GroupScore[];
}

const GROUP_RULES: [RegExp, Group][] = [
  [/Movement Speed/i, "speed"],
  [/Resistance/i, "res"],
  [/\b(Strength|Dexterity|Intelligence|Attributes)\b/i, "attr"],
  [/\b(Life|Mana|Energy Shield|Spirit)\b/i, "life"],
  [/\b(Armour|Evasion|Block|Deflect|Stun Threshold|Ailment Threshold)\b/i, "defense"],
  [/Damage|Attack Speed|Cast Speed|Critical|Accuracy|Level of all|Projectile|Skill Speed|Penetrat/i, "offense"],
];
const PROP_GROUP: Record<string, Group> = { ar: "defense", ev: "defense", es: "life", pdps: "offense", edps: "offense" };
const PSEUDO_GROUP: Record<string, Group> = {
  elemental_resistance: "res",
  chaos_resistance: "res",
  life: "life",
  mana: "life",
  strength: "attr",
  dexterity: "attr",
  intelligence: "attr",
};

export const groupOf = (en: string): Group => GROUP_RULES.find(([re]) => re.test(en))?.[1] ?? "other";

/** Family of an item: its trade category ("weapon.bow", "armour.helmet"…). */
export const familyOf = (item: PricedItem) => item.category;

/** Default importance of each group (0-3) for a family. */
export function defaultWeights(family: string | null): Weights {
  if (family?.startsWith("weapon.")) return { offense: 3, life: 1, defense: 1, res: 1, attr: 1, speed: 1, other: 1 };
  if (family === "armour.boots") return { offense: 1, life: 3, defense: 2, res: 2, attr: 1, speed: 3, other: 1 };
  if (family?.startsWith("armour.")) return { offense: 1, life: 3, defense: 2, res: 2, attr: 1, speed: 1, other: 1 };
  return { offense: 2, life: 3, defense: 1, res: 2, attr: 1, speed: 1, other: 1 };
}

/** Local damage, speed and critical lines of an attack weapon: already counted in its DPS. */
const IN_DPS = /^(#% increased Physical Damage|Adds # to # \w+ Damage|#% increased Attack Speed|#% (increased|to) Critical Hit Chance|# to # added \w+ damage)$/i;

const template = (s: string) => s.replace(/\d+(?:[.,]\d+)?/g, "#");
const tierText = (l: PriceLine) => (l.tier && l.tiers ? `T${l.tier}` : null);

/** Rows of one item, by match key. Lines of the same stat (implicit + explicit) are added together. */
function rowsOf(item: PricedItem, raw: string, dps: DpsSettings) {
  const out = new Map<string, Omit<CompareRow, "a" | "b" | "tierA" | "tierB"> & { v: number; tier: string | null }>();
  const put = (key: string, row: Omit<CompareRow, "key" | "a" | "b" | "tierA" | "tierB">, v: number, tier: string | null) => {
    const prev = out.get(key);
    out.set(key, prev ? { ...prev, v: prev.v + v, tier: prev.tier ?? tier } : { key, ...row, v, tier });
  };
  const attackWeapon = !!item.category?.startsWith("weapon.") && !CASTER_WEAPONS.has(item.category);
  for (const l of item.lines) {
    // DPS rows come from the weapon itself, with the player's settings.
    if (l.source === "property" && (l.id === "pdps" || l.id === "edps")) continue;
    if (l.source === "property") put(`prop-${l.text}`, { kind: "prop", label: l.text, group: PROP_GROUP[l.text] ?? "defense", scored: true }, l.value ?? 0, null);
    else if (l.source === "pseudo")
      put(`pseudo-${l.text}`, { kind: "pseudo", label: l.text, group: PSEUDO_GROUP[l.text] ?? "other", scored: true }, l.value ?? 0, null);
    else {
      const en = l.en ?? l.text;
      put(
        `line-${statKey(en)}`,
        { kind: "line", label: template(l.text), group: groupOf(en), scored: !l.inPseudo && !(attackWeapon && IN_DPS.test(template(en).replace(/^\+/, ""))) },
        l.value ?? 1,
        tierText(l),
      );
    }
  }
  if (item.category?.startsWith("weapon.")) {
    const w = parseWeapon(raw);
    if (w) {
      const d = weaponDps(w, dps);
      for (const k of ["physical", "elemental", "chaos"] as const)
        if (d[k] >= 1) put(`dps-${k}`, { kind: "dps", label: k, group: "offense", scored: false }, d[k], null);
      put("dps-total", { kind: "dps", label: "total", group: "offense", scored: true }, d.withCrit, null);
    }
  }
  return out;
}

/** Share of a stat for each item: 1 for the higher value, 0 for the lower end (0 or the most negative). */
function shares(a: number, b: number): [number, number] {
  const lo = Math.min(a, b, 0);
  const hi = Math.max(a, b, 0);
  return hi === lo ? [0, 0] : [(a - lo) / (hi - lo), (b - lo) / (hi - lo)];
}

const KIND_ORDER: Record<CompareRow["kind"], number> = { dps: 0, prop: 1, pseudo: 2, line: 3 };
const DPS_ORDER = ["dps-physical", "dps-elemental", "dps-chaos", "dps-total"];

export function compareItems(a: PricedItem, rawA: string, b: PricedItem, rawB: string, weights: Weights, dps: DpsSettings = DEFAULT_SETTINGS): CompareResult {
  const ra = rowsOf(a, rawA, dps);
  const rb = rowsOf(b, rawB, dps);
  const rows: CompareRow[] = [];
  for (const key of new Set([...ra.keys(), ...rb.keys()])) {
    const x = ra.get(key);
    const y = rb.get(key);
    const base = (x ?? y)!;
    rows.push({
      key,
      group: base.group,
      kind: base.kind,
      label: base.label,
      a: x ? x.v : null,
      b: y ? y.v : null,
      tierA: x?.tier ?? null,
      tierB: y?.tier ?? null,
      scored: (x?.scored ?? true) && (y?.scored ?? true),
    });
  }
  rows.sort((p, q) => KIND_ORDER[p.kind] - KIND_ORDER[q.kind] || DPS_ORDER.indexOf(p.key) - DPS_ORDER.indexOf(q.key) || GROUPS.indexOf(p.group) - GROUPS.indexOf(q.group));

  const groups = new Map<Group, GroupScore>();
  let sa = 0;
  let sb = 0;
  for (const r of rows) {
    if (!r.scored) continue;
    const [x, y] = shares(r.a ?? 0, r.b ?? 0);
    const w = weights[r.group];
    sa += w * x;
    sb += w * y;
    const g = groups.get(r.group) ?? { group: r.group, a: 0, b: 0 };
    g.a += x;
    g.b += y;
    groups.set(r.group, g);
  }
  return { rows, a: sa, b: sb, groups: GROUPS.flatMap((g) => (groups.has(g) ? [groups.get(g)!] : [])) };
}
