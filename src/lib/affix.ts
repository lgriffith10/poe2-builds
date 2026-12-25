// Prefix or suffix? Finds the side of a modifier line on a given base, and groups a base's modifiers for its page.
// Pure code on top of the crafting data (public/data/craft.json): used by the build pages, the database and the tools.

import type { Affix, Crafter, Lord } from "./craft";
import { frenchModText, statKey } from "./craft-import";

/** "PS": the same line exists as a prefix and as a suffix on this item (item rarity on rings and amulets). */
export type AffixSide = Affix | "PS";

/**
 * Guides shorten some modifiers ("Energy Shield", "Life Leech"), or group several ("all Elemental Resistances" on a
 * helmet means any of the three). Each entry: guide wording -> the game modifiers it stands for.
 */
const SHORTHAND: [RegExp, RegExp][] = [
  [/^\+?(maximum )?(armour|evasion rating|energy shield|(armour|evasion) and (evasion|energy shield))$/, /^(# to|#% increased) (maximum |global )?(armour|evasion|energy shield)( rating)?(,? and (evasion|energy shield)|, evasion and energy shield)*$/],
  [/^#% to all elemental resistances$/, /^#% to (fire|cold|lightning) resistance$/],
  [/^# to strength, dexterity or intelligence$|^\+?(strength|dexterity) and (dexterity|intelligence)$/, /^# to (strength|dexterity|intelligence)$/],
  [/^deflection$/, /deflection rating/],
  [/^# to spirit$/, /^(# to|#% increased) spirit$/],
  [/^#% increased allies in presence damage$|^allies in presence deal increased damage$/, /^allies in your presence deal #% increased damage$/],
  [/^allies in presence gain added (\w+) damage$/, /^allies in your presence deal # to # added attack \w+ damage$/],
  [/^allies in presence attack speed$/, /^allies in your presence have #% increased attack speed$/],
  [/^allies in presence cast speed$/, /^allies in your presence have #% increased cast speed$/],
  [/^allies in presence critical hit chance$/, /^allies in your presence have #% increased critical hit chance$/],
  [/^presence area( of effect)?$/, /^#% increased presence area of effect$/],
  [/^#% increased minion damage$/, /^minions deal #% increased damage/],
  [/^leeches #% of physical damage as life$/, /^leech(es)? #% of physical (attack )?damage as life$/],
  [/^leeches #% of physical damage as mana$/, /^leech(es)? #% of physical (attack )?damage as mana$/],
  [/^#% increased (spell damage|spell physical damage)$/, /^#% (increased|more) spell (physical )?damage$/],
  [/^#% increased spell critical hit chance$/, /^#% increased critical hit chance for spells$/],
  [/^#% increased attack critical hit chance$/, /^#% increased critical hit chance for attacks$/],
  [/^(#% to critical hit chance|base critical hit chance)$/, /^#% (increased|to) critical hit chance$/],
  [/^#% increased critical damage bonus$/, /^#% (increased|to) critical damage bonus( for attack damage)?$/],
  [/^# to level of all attack skills$/, /^# to level of all (melee|projectile|attack) skills$/],
  [/^spirit reservation efficiency$/, /^#% increased spirit reservation efficiency of skills$/],
  [/^#% to block chance$/, /^#% increased block chance$/],
  [/^life regeneration$/, /^# life regeneration per second$/],
  [/^(life|mana) on kill$/, /^gain # (life|mana) per enemy killed$/],
  [/^life on hit$/, /^(gain|grants) # life per enemy hit/],
  [/^#?%? ?(increased )?projectile speed$/, /^#% increased projectile speed$/],
  [/^mana flask recovery$/, /^#% increased flask mana recovery rate$/],
  [/^life flask recovery$/, /^#% increased flask life recovery rate$/],
  [/^flask charges gained$/, /^#% increased flask charges gained$/],
  [/^charm duration$/, /^#% increased charm effect duration$/],
  [/^gain #% of damage as extra (\w+) damage( with spells)?$/, /^gain #% of damage as extra \w+ damage$/],
  [/^remnant effect$/, /^remnants you create have #% increased effect$/],
  [/^mana cost efficiency$/, /^#% increased mana cost efficiency$/],
  [/^life cost efficiency$/, /^#% increased life cost efficiency$/],
  [/^\+?shade limit$/, /^# to shade limit$/],
  [/^\+?maximum darkness$/, /^# to maximum darkness$/],
  [/^\+?crossbow bolts$/, /^loads (an|#) additional bolts?$/],
  [/^physical thorns damage$/, /^# to # physical thorns damage$/],
  [/^additional physical damage reduction$/, /^#% additional physical damage reduction$/],
  [/^armour applies to chaos damage$/, /^#% of armour also applies to chaos damage$/],
  [/^minion cooldown recovery$|^minions have #% increased cooldown recovery rate$/, /^minions have #% increased cooldown recovery rate$/],
  [/^exposure effect$/, /^#% increased exposure effect$/],
  [/^(additional arrow|chance to fire additional projectiles|#% surpassing chance to fire an additional (arrow|projectile))$/, /surpassing chance to fire an additional projectile$/],
  [/^spell damage with spells that cost life$/, /^#% more spell damage with spells that cost life$/],
  [/^maximum elemental resistances$/, /^#% to all maximum elemental resistances$/],
  [/^archon duration$/, /^#% increased archon buff duration$/],
  [/^stun buildup$/, /^causes #% increased stun buildup$/],
  [/^damage taken from mana before life$/, /^#% of damage is taken from mana before life$/],
  [/^rage on melee hit$/, /^gain # rage on melee hit$/],
  [/^#% increased armour break$/, /^break #% increased armour$/],
  [/^(break armour on hit|break armour equal to % of physical damage)$/, /^break armour equal to #% of physical damage dealt$/],
  [/^maximum infusion stacks$/, /^# to maximum number of elemental infusions$/],
  [/^minion attack and cast speed$/, /^minions have #% increased attack and cast speed$/],
  [/^minion elemental resistances$/, /^minions have #% to all elemental resistances$/],
  [/^minion area of effect$/, /^minions have #% increased area of effect$/],
  [/^minion movement speed$/, /^minions have #% increased movement speed$/],
  [/^minion critical hit chance$/, /^minions have #% increased critical hit chance$/],
  [/^minion immobilisation buildup$/, /^minions have #% increased immobilisation buildup$/],
  [/^minion damage per different command skill$/, /^#% increased minion damage per different command skill/],
  [/^#% increased (minion )?command(ed)? skill damage$/, /^minions deal #% increased damage with command skills$/],
  [/^minion (additional projectile chance|chance to fire an additional projectile)$/, /^minions have #% surpassing chance to fire an additional projectile$/],
  [/^minions break armour$/, /^minions break armour equal to #% of physical damage dealt$/],
  [/^#% increased effect of socketed items$/, /^#% increased effect of socketed augment items$/],
  [/^gain attack damage as extra (physical|fire|cold|lightning)$/, /^attacks gain #% of damage as extra \w+ damage$/],
  [/^archon of undeath on offering$/, /^#% chance to gain archon of undeath when you create an offering$/],
  [/^charm slots$/, /^has # charm slots?$/],
  [/^onslaught on kill$/, /^#% chance to gain onslaught on killing hits with this weapon$/],
  [/^onslaught on hit$/, /^#% chance to gain onslaught for # seconds on hit$/],
  [/^power charge on critical hit$/, /^#% chance to gain a power charge on critical hit$/],
  [/^additional combo gain$/, /^#% chance to build an additional combo on hit$/],
  [/^grenades explode twice$/, /^grenades have #% chance to activate a second time$/],
  [/^#% increased ambush damage$/, /^#% increased damage with ambushing skills$/],
  [/^ignite magnitude$/, /^#% increased ignite magnitude$/],
  [/^faster damaging ailments$/, /^damaging ailments deal damage #% faster$/],
  [/^quality of all skill gems$/, /^#% to quality of all skills$/],
];

interface SideIndex {
  /** Stat key of a one-line modifier -> side. */
  single: Map<string, AffixSide>;
  /** Stat key of a line that only comes with others on one modifier -> side. */
  hybrid: Map<string, AffixSide>;
}

const add = (map: Map<string, AffixSide>, key: string, side: Affix) => {
  const had = map.get(key);
  map.set(key, had && had !== side ? "PS" : side);
};

function indexMods(c: Crafter, ids: Iterable<number>): SideIndex {
  const out: SideIndex = { single: new Map(), hybrid: new Map() };
  for (const i of ids) {
    const mod = c.mod(i);
    const lines = mod.text.split("\n");
    for (const line of lines) add(lines.length === 1 ? out.single : out.hybrid, statKey(line), mod.affix);
  }
  return out;
}

function find(index: SideIndex, key: string): AffixSide | null {
  const exact = index.single.get(key) ?? index.hybrid.get(key);
  if (exact) return exact;
  const meaning = SHORTHAND.find(([wording]) => wording.test(key))?.[1];
  if (!meaning) return null;
  const sides = new Set([...index.single].filter(([k]) => meaning.test(k)).map(([, side]) => side));
  return sides.size === 1 ? [...sides][0] : null;
}

/** Looks up affix sides, keeping each pool's index (many bases share one). */
export class AffixFinder {
  private pools = new Map<number, SideIndex>();
  private all: SideIndex | null = null;
  constructor(readonly c: Crafter) {}

  /**
   * Side of a modifier line on a base, or null when the game data does not tell (implicits, granted skills…).
   * Lines the base's own pool lacks (essence or crafted modifiers) take the side they have on every other item, when
   * it is always the same.
   */
  side(base: string | null | undefined, line: string): AffixSide | null {
    const row = base ? this.c.data.bases[base] : undefined;
    const keys = [statKey(line), statKey(line.replace(/\breduced\b/, "increased")), statKey(line.replace(/\bincreased\b/, "reduced"))];
    if (row) {
      let index = this.pools.get(row[3]);
      if (!index) this.pools.set(row[3], (index = indexMods(this.c, [...this.c.pool(base!), ...this.c.desecratedPool(base!)])));
      for (const key of keys) {
        const side = find(index, key);
        if (side) return side;
      }
    }
    if (!this.all) {
      this.all = indexMods(this.c, this.c.data.mods.keys());
      for (const [key, side] of Object.entries(this.c.data.sides ?? {})) this.all.single.set(key, side);
    }
    for (const key of keys) {
      const side = find(this.all, key);
      if (side && side !== "PS") return side;
    }
    return null;
  }

  sides(base: string | null | undefined, lines: string[]): (AffixSide | null)[] {
    return lines.map((line) => this.side(base, line));
  }
}

/** One modifier of a base with its tiers, best first. */
export interface ModFamily {
  affix: Affix;
  /** Only added by desecration (abyssal bones), and by which lord when one is needed. */
  desecrated: boolean;
  lord: Lord | null;
  /** [required item level, affix name, text] */
  tiers: [number, string, string][];
}

const RANGE = /\((-?[\d.]+)-(-?[\d.]+)\)|(?<![\d.])-?\d+(?:\.\d+)?/g;

/** Merges tier texts of the same wording into one text with the widest ranges. */
export function widest(texts: string[]): string {
  const values = texts.map((t) => [...t.matchAll(RANGE)].map((m) => (m[1] !== undefined ? [Number(m[1]), Number(m[2])] : [Number(m[0]), Number(m[0])])));
  let k = 0;
  return texts[0].replace(RANGE, () => {
    const all = values.flatMap((v) => v[k] ?? []);
    k++;
    const [min, max] = [Math.min(...all), Math.max(...all)];
    return min === max ? String(min) : `(${min}-${max})`;
  });
}

/** Modifiers of a pool grouped by wording, in the pool's order. */
export function modFamilies(c: Crafter, ids: number[]): ModFamily[] {
  const groups = new Map<string, number[]>();
  for (const i of ids) {
    const m = c.mod(i);
    const key = `${m.affix}|${m.group}|${m.desecrated}|${m.lord ?? ""}|${m.text.split("\n").map(statKey).join("|")}`;
    const list = groups.get(key);
    if (list) list.push(i);
    else groups.set(key, [i]);
  }
  return [...groups.values()].map((list) => {
    const mods = list.map((i) => c.mod(i)).sort((a, b) => b.level - a.level);
    return { affix: mods[0].affix, desecrated: mods[0].desecrated, lord: mods[0].lord, tiers: mods.map((m) => [m.level, m.name, m.text]) };
  });
}

/** Positions of the modifiers that match the wanted lines (English): those of their own first, else the combined ones. */
export function wantedFamilies(families: ModFamily[], lines: string[]): Set<number> {
  const texts = families.map((f) => f.tiers[0][2].split("\n").map(statKey));
  const out = new Set<number>();
  for (const line of lines) {
    const key = statKey(line);
    const flipped = statKey(line.replace(/\bincreased\b/, "reduced"));
    const exact = texts.flatMap((t, i) => (t.includes(key) || t.includes(flipped) ? [i] : []));
    const alone = exact.filter((i) => texts[i].length === 1);
    let hits = alone.length ? alone : exact;
    if (!hits.length) {
      const meaning = SHORTHAND.find(([wording]) => wording.test(key))?.[1];
      if (meaning) hits = texts.flatMap((t, i) => (t.length === 1 && meaning.test(t[0]) ? [i] : []));
    }
    for (const i of hits) out.add(i);
  }
  return out;
}

/** Texts in the page's language, with the English ones kept for the search. */
export function localFamilies(c: Crafter, families: ModFamily[], lang: string): { families: ModFamily[]; english?: string[] } {
  if (lang !== "fr") return { families };
  return {
    families: families.map((f) => ({ ...f, tiers: f.tiers.map(([l, n, x]): [number, string, string] => [l, n, frenchModText(c, x)]) })),
    english: families.map((f) => f.tiers[0][2]),
  };
}
