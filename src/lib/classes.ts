// Visual identity per class (no game art is used for class emblems).
export const CLASS_STYLE: Record<string, { color: string; glyph: string; attrs: string }> = {
  Warrior: { color: "#ee7a66", glyph: "W", attrs: "Strength" },
  Mercenary: { color: "#e8a057", glyph: "Me", attrs: "Strength / Dexterity" },
  Ranger: { color: "#78c869", glyph: "R", attrs: "Dexterity" },
  Huntress: { color: "#aace62", glyph: "H", attrs: "Dexterity" },
  Monk: { color: "#5fc9bc", glyph: "Mo", attrs: "Dexterity / Intelligence" },
  Sorceress: { color: "#7aa9f5", glyph: "S", attrs: "Intelligence" },
  Witch: { color: "#b893f3", glyph: "Wi", attrs: "Intelligence" },
  Druid: { color: "#e08cbe", glyph: "D", attrs: "Strength / Intelligence" },
  Duelist: { color: "#dfc05a", glyph: "Du", attrs: "Strength / Dexterity" },
  Shadow: { color: "#9fb0dc", glyph: "Sh", attrs: "Dexterity / Intelligence" },
};

export const classStyle = (name: string) => CLASS_STYLE[name] ?? { color: "#a9b3ba", glyph: name[0], attrs: "" };
export const classSlug = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");

/** Game illustrations, by class or ascendancy name (made by scripts/tree-art.mjs): the whole scene, or a small portrait. */
export const artUrl = (name: string) => `/data/tree-art/classes/${classSlug(name)}.webp`;
export const portraitUrl = (name: string) => `/data/tree-art/portraits/${classSlug(name)}.webp`;
