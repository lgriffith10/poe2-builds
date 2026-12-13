// Item filter (.filter, PoE2 syntax) generation, shared by the server (validation) and the build page (settings).
// Two forms: a block to paste at the top of an existing filter (NeverSink's, for instance: the first matching rule
// wins, so these rules take precedence), and a standalone filter with simple generic rules after them.
// The game refuses to load a whole filter when one Class or BaseType value matches no item: every value written
// here must exist in game (validate-builds checks the guides' filters against FILTER_CLASSES and the base list).

/** What a guide's filter highlights, worked out on the server from its gear (lib/loot-filter). */
export interface FilterTargets {
  title: string;
  url: string;
  /** Gear bases of the guide (rares and crafting bases). */
  bases: string[];
  /** In-game item classes of its weapons ("Crossbows", "Tower Shields"...). */
  weaponClasses: string[];
  /** Base types of its uniques, and the uniques' names (for the comment and the legend). */
  uniqueBases: string[];
  uniques: string[];
}

export type FilterRuleKind = "unique" | "rare" | "craft" | "weapon";
export const RULE_KINDS: FilterRuleKind[] = ["unique", "rare", "craft", "weapon"];

/** Colour names the game accepts for light beams (PlayEffect) and minimap icons. */
export const GAME_COLORS = ["Red", "Green", "Blue", "Brown", "White", "Yellow", "Cyan", "Grey", "Orange", "Pink", "Purple"] as const;
export type GameColor = (typeof GAME_COLORS)[number];
export const ICON_SHAPES = ["Circle", "Diamond", "Hexagon", "Square", "Star", "Triangle", "Cross", "Moon", "Kite", "Pentagon"] as const;
export type IconShape = (typeof ICON_SHAPES)[number];

/** How one rule looks in game. Colours are #rrggbb; `beam`/`icon` null means none, `sound` 0 means silent. */
export interface FilterStyle {
  enabled: boolean;
  size: number;
  text: string;
  border: string;
  background: string;
  beam: GameColor | null;
  /** The beam only flashes when the item drops instead of staying on. */
  beamTemp: boolean;
  icon: { size: 0 | 1 | 2; color: GameColor; shape: IconShape } | null;
  /** Built-in alert sound 1-16, 0 for none. */
  sound: number;
}

export interface FilterSettings {
  rules: Record<FilterRuleKind, FilterStyle>;
  /** Minimum item level of the normal and magic crafting bases. */
  craftItemLevel: number;
  /** Hide normal and magic gear in maps (area level 65+) in the standalone filter. */
  strict: boolean;
}

/** Loud on purpose: solid backgrounds, beams and minimap icons so the build's drops can't be missed. */
export const DEFAULT_SETTINGS: FilterSettings = {
  craftItemLevel: 75,
  strict: false,
  rules: {
    unique: {
      enabled: true,
      size: 45,
      text: "#ffffff",
      border: "#ffffff",
      background: "#c85a14",
      beam: "Orange",
      beamTemp: false,
      icon: { size: 0, color: "Orange", shape: "Star" },
      sound: 1,
    },
    rare: {
      enabled: true,
      size: 45,
      text: "#ffffff",
      border: "#ffffff",
      background: "#006ebe",
      beam: "Cyan",
      beamTemp: false,
      icon: { size: 0, color: "Cyan", shape: "Diamond" },
      sound: 2,
    },
    craft: {
      enabled: true,
      size: 42,
      text: "#bef0ff",
      border: "#50c8ff",
      background: "#0a2d46",
      beam: "Cyan",
      beamTemp: true,
      icon: { size: 1, color: "Cyan", shape: "Circle" },
      sound: 0,
    },
    weapon: {
      enabled: true,
      size: 42,
      text: "#ffff77",
      border: "#ffdc3c",
      background: "#3c2d00",
      beam: "Yellow",
      beamTemp: true,
      icon: { size: 1, color: "Yellow", shape: "Triangle" },
      sound: 3,
    },
  },
};

/** In-game item classes this generator may write (PoE2 1.0, RePoE item_classes). */
export const FILTER_CLASSES = new Set([
  "Amulets", "Belts", "Body Armours", "Boots", "Bows", "Bucklers", "Claws", "Crest Shields", "Crossbows", "Daggers", "Flails",
  "Foci", "Gloves", "Helmets", "One Hand Axes", "One Hand Maces", "One Hand Swords", "Quarterstaves", "Quivers", "Rings",
  "Sceptres", "Spears", "Staves", "Talismans", "Targes", "Tower Shields", "Traps", "Two Hand Axes", "Two Hand Maces",
  "Two Hand Swords", "Wands",
  "Stackable Currency", "Omen", "Map Fragments", "Pinnacle Keys", "Vault Keys", "Incubators", "Waystones", "Tablet",
  "Expedition Logbook", "Skill Gems", "Support Gems", "Uncut Skill Gems", "Uncut Support Gems", "Uncut Spirit Gems",
  "Jewels", "Charms", "Augment", "Life Flasks", "Mana Flasks",
]);
/** Gear classes hidden by the strict filter (normal and magic items in maps). */
const GEAR_CLASSES = [
  "Amulets", "Belts", "Body Armours", "Boots", "Bows", "Bucklers", "Claws", "Crest Shields", "Crossbows", "Daggers", "Flails",
  "Foci", "Gloves", "Helmets", "One Hand Axes", "One Hand Maces", "One Hand Swords", "Quarterstaves", "Quivers", "Rings",
  "Sceptres", "Spears", "Staves", "Talismans", "Targes", "Tower Shields", "Traps", "Two Hand Axes", "Two Hand Maces",
  "Two Hand Swords", "Wands",
];
/** Currency the generic rules name: each one exists in game (checked against RePoE base items, 1.0). */
export const TOP_CURRENCY = ["Divine Orb", "Mirror of Kalandra", "Perfect Exalted Orb", "Perfect Chaos Orb", "Fracturing Orb", "Hinekora's Lock", "Orb of Annulment"];

const quote = (xs: Iterable<string>) => [...new Set(xs)].sort().map((x) => `"${x}"`).join(" ");
const rgb = (hex: string) => {
  const n = parseInt(hex.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

function styleLines(s: FilterStyle): string[] {
  return [
    `\tSetFontSize ${Math.round(Math.min(45, Math.max(18, s.size)))}`,
    `\tSetTextColor ${rgb(s.text)} 255`,
    `\tSetBorderColor ${rgb(s.border)} 255`,
    `\tSetBackgroundColor ${rgb(s.background)} 255`,
    ...(s.sound > 0 ? [`\tPlayAlertSound ${Math.round(Math.min(16, s.sound))} 300`] : []),
    ...(s.beam ? [`\tPlayEffect ${s.beam}${s.beamTemp ? " Temp" : ""}`] : []),
    ...(s.icon ? [`\tMinimapIcon ${s.icon.size} ${s.icon.color} ${s.icon.shape}`] : []),
  ];
}

/** The build's own rules, in the order they must appear. */
export function buildRules(t: FilterTargets, settings: FilterSettings): string {
  const r = settings.rules;
  const out: string[] = [`# ===== Exile Codex: ${t.title} =====`, `# ${t.url}`, ""];
  const rule = (comment: string, conditions: string[], style: FilterStyle) =>
    out.push(comment, "Show", ...conditions.map((c) => `\t${c}`), ...styleLines(style), "");
  if (r.unique.enabled && t.uniqueBases.length)
    rule(`# Uniques of the build: ${t.uniques.join(", ")}`, ["Rarity Unique", `BaseType == ${quote(t.uniqueBases)}`], r.unique);
  if (r.rare.enabled && t.bases.length) rule("# Rare items on the build's bases", ["Rarity Rare", `BaseType == ${quote(t.bases)}`], r.rare);
  if (r.craft.enabled && t.bases.length)
    rule(
      `# Crafting bases (normal and magic, item level ${settings.craftItemLevel}+)`,
      ["Rarity Normal Magic", `ItemLevel >= ${Math.round(settings.craftItemLevel)}`, `BaseType == ${quote(t.bases)}`],
      r.craft,
    );
  if (r.weapon.enabled && t.weaponClasses.length)
    rule("# Rare weapons of the build's weapon type", ["Rarity Rare", `Class == ${quote(t.weaponClasses)}`], r.weapon);
  return out.join("\n");
}

/** One entry per generic rule of the standalone filter: its look (for the legend) and its conditions. */
export const GENERIC_RULES: {
  key: "topCurrency" | "currency" | "waystones" | "uniques" | "gems" | "flasks" | "rares" | "rest";
  conditions: string[];
  style: Partial<Omit<FilterStyle, "enabled">> & { size: number };
}[] = [
  {
    key: "topCurrency",
    conditions: ['Class == "Stackable Currency"', `BaseType == ${quote(TOP_CURRENCY)}`],
    style: { size: 45, text: "#ff0000", border: "#ff0000", background: "#ffffff", sound: 6, beam: "Red", icon: { size: 0, color: "Red", shape: "Star" } },
  },
  {
    key: "currency",
    conditions: ['Class == "Stackable Currency" "Omen" "Map Fragments" "Pinnacle Keys" "Vault Keys" "Incubators"'],
    style: { size: 40, text: "#aa9e82", icon: { size: 2, color: "White", shape: "Circle" } },
  },
  {
    key: "waystones",
    conditions: ['Class == "Waystones" "Tablet" "Expedition Logbook"'],
    style: { size: 40, border: "#ffffff", icon: { size: 1, color: "White", shape: "Square" } },
  },
  {
    key: "uniques",
    conditions: ["Rarity Unique"],
    style: { size: 40, text: "#af6025", border: "#af6025", beam: "Brown", icon: { size: 1, color: "Brown", shape: "Star" } },
  },
  {
    key: "gems",
    conditions: ['Class == "Skill Gems" "Support Gems" "Uncut Skill Gems" "Uncut Support Gems" "Uncut Spirit Gems" "Jewels" "Charms" "Augment"'],
    style: { size: 38, border: "#1ec8c8" },
  },
  { key: "flasks", conditions: ['Class == "Life Flasks" "Mana Flasks"'], style: { size: 34 } },
  { key: "rares", conditions: ["Rarity Rare"], style: { size: 36, text: "#ffff77" } },
];

function genericRules(strict: boolean): string {
  const blocks = GENERIC_RULES.map(({ conditions, style: s }) =>
    [
      "Show",
      ...conditions.map((c) => `\t${c}`),
      `\tSetFontSize ${s.size}`,
      ...(s.text ? [`\tSetTextColor ${rgb(s.text)} 255`] : []),
      ...(s.border ? [`\tSetBorderColor ${rgb(s.border)} 255`] : []),
      ...(s.background ? [`\tSetBackgroundColor ${rgb(s.background)} 255`] : []),
      ...(s.sound ? [`\tPlayAlertSound ${s.sound} 300`] : []),
      ...(s.beam ? [`\tPlayEffect ${s.beam}`] : []),
      ...(s.icon ? [`\tMinimapIcon ${s.icon.size} ${s.icon.color} ${s.icon.shape}`] : []),
    ].join("\n"),
  );
  if (strict)
    blocks.push(["Hide", "\tAreaLevel >= 65", "\tRarity Normal Magic", `\tClass == ${quote(GEAR_CLASSES)}`, "\tSetFontSize 18", "\tDisableDropSound True"].join("\n"));
  blocks.push(["Show", "\tSetFontSize 32"].join("\n"));
  return "# ===== Generic rules =====\n" + blocks.join("\n\n") + "\n";
}

/** The standalone filter: the build's rules first, then the generic ones. */
export function standaloneFilter(t: FilterTargets, settings: FilterSettings): string {
  const head = `# Exile Codex loot filter for ${t.title}\n# Generated from the guide: ${t.url}\n\n`;
  return head + buildRules(t, settings) + "\n" + genericRules(settings.strict);
}

/** Every Class and BaseType value a filter names, to check them against the game's lists. */
export function filterValues(text: string): { classes: string[]; baseTypes: string[] } {
  const classes: string[] = [];
  const baseTypes: string[] = [];
  for (const line of text.split("\n")) {
    const m = line.trim().match(/^(Class|BaseType)\s*(?:==)?\s*(.+)$/);
    if (!m) continue;
    const values = [...m[2].matchAll(/"([^"]+)"/g)].map((v) => v[1]);
    (m[1] === "Class" ? classes : baseTypes).push(...values);
  }
  return { classes, baseTypes };
}

/** Settings read back from storage: anything missing or malformed falls back to the defaults. */
export function sanitizeSettings(raw: unknown): FilterSettings {
  const d = DEFAULT_SETTINGS;
  if (!raw || typeof raw !== "object") return structuredClone(d);
  const r = raw as Partial<FilterSettings>;
  const hex = (v: unknown, f: string) => (typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? v : f);
  const color = (v: unknown, f: GameColor | null) => (GAME_COLORS.includes(v as GameColor) ? (v as GameColor) : f);
  const rules = {} as Record<FilterRuleKind, FilterStyle>;
  for (const k of RULE_KINDS) {
    const def = d.rules[k];
    const s = (r.rules?.[k] ?? {}) as Partial<FilterStyle>;
    const icon = s.icon === null ? null : s.icon && typeof s.icon === "object" ? s.icon : def.icon;
    rules[k] = {
      enabled: typeof s.enabled === "boolean" ? s.enabled : def.enabled,
      size: typeof s.size === "number" ? Math.min(45, Math.max(18, s.size)) : def.size,
      text: hex(s.text, def.text),
      border: hex(s.border, def.border),
      background: hex(s.background, def.background),
      beam: s.beam === null ? null : color(s.beam, def.beam),
      beamTemp: typeof s.beamTemp === "boolean" ? s.beamTemp : def.beamTemp,
      icon: icon && {
        size: ([0, 1, 2] as const).includes(icon.size) ? icon.size : 1,
        color: color(icon.color, "White")!,
        shape: ICON_SHAPES.includes(icon.shape) ? icon.shape : "Circle",
      },
      sound: typeof s.sound === "number" && s.sound >= 0 && s.sound <= 16 ? Math.round(s.sound) : def.sound,
    };
  }
  return {
    rules,
    craftItemLevel: typeof r.craftItemLevel === "number" ? Math.min(86, Math.max(1, Math.round(r.craftItemLevel))) : d.craftItemLevel,
    strict: typeof r.strict === "boolean" ? r.strict : d.strict,
  };
}
