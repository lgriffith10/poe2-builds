import type { Dictionary } from "@/i18n/dictionaries/en";

type NavKey = Exclude<keyof Dictionary["nav"], "toggleMenu" | "language" | "groups" | "more" | "resume" | "overview">;
type GroupKey = keyof Dictionary["nav"]["groups"];

/** Label key (`t.nav[key]`). */
export type NavItem = { href: string; key: NavKey };

export type NavGroup = { key: GroupKey; items: NavItem[] };

/** Always visible in the header. */
export const NAV_MAIN: NavItem[] = [
  { href: "/builds", key: "builds" },
  { href: "/tier-list", key: "tierList" },
  { href: "/guides", key: "guides" },
];

/** Everything else, by what the player is doing: the header's single menu and the footer. */
export const NAV_GROUPS: NavGroup[] = [
  {
    key: "choose",
    items: [
      { href: "/quiz", key: "quiz" },
      { href: "/compare", key: "compare" },
      { href: "/meta", key: "meta" },
    ],
  },
  {
    key: "play",
    items: [
      { href: "/league-start", key: "leagueStart" },
      { href: "/season", key: "season" },
      { href: "/release", key: "release" },
      { href: "/farming", key: "farming" },
      { href: "/farming/planner", key: "atlasPlanner" },
      { href: "/glossary", key: "glossary" },
    ],
  },
  {
    key: "tools",
    items: [
      { href: "/planner", key: "planner" },
      { href: "/items", key: "items" },
      { href: "/craft", key: "craft" },
      { href: "/loot-value", key: "lootValue" },
      { href: "/character", key: "character" },
    ],
  },
  { key: "database", items: [{ href: "/database", key: "database" }] },
];

/** Every top-level page, flat (search index, sitemap). */
export const NAV: NavItem[] = [...NAV_MAIN, ...NAV_GROUPS.flatMap((g) => g.items)];

type DatabaseKey = "gems" | "uniques" | "bases" | "ascendancies" | "currency";

/** Database sections; label and blurb keys live in the dictionary's `database` section. */
export const DB_SECTIONS: { href: string; key: DatabaseKey; blurb: `${DatabaseKey}Blurb` }[] = [
  { href: "/database/gems", key: "gems", blurb: "gemsBlurb" },
  { href: "/database/uniques", key: "uniques", blurb: "uniquesBlurb" },
  { href: "/database/bases", key: "bases", blurb: "basesBlurb" },
  { href: "/database/ascendancies", key: "ascendancies", blurb: "ascendanciesBlurb" },
  { href: "/database/currency", key: "currency", blurb: "currencyBlurb" },
];

/** The groups with their labels; the Database group lists its sections. */
export function navGroups(t: Dictionary): { key: GroupKey; label: string; links: { href: string; label: string }[] }[] {
  return NAV_GROUPS.map((g) => ({
    key: g.key,
    label: t.nav.groups[g.key],
    links:
      g.key === "database"
        ? DB_SECTIONS.map((s) => ({ href: s.href, label: t.database[s.key] }))
        : g.items.map((i) => ({ href: i.href, label: t.nav[i.key] })),
  }));
}
