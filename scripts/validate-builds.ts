// Validates every guide in content/builds against the game data.
// Usage: npm run builds:check [-- slug...]   (slugs: only those guides, without the site-wide checks)
import fs from "node:fs";
import path from "node:path";
import { DEFAULT_LOCALE, LOCALES } from "@/i18n/config";
import { getBuilds } from "@/lib/builds";
import { getGuides } from "@/lib/guides";
import { MECHANICS } from "@/lib/farming";
import { getMechanics } from "@/lib/mechanics";
import { bases, tree } from "@/lib/data";
import { filterTargets } from "@/lib/loot-filter";
import { DEFAULT_SETTINGS, FILTER_CLASSES, filterValues, standaloneFilter, TOP_CURRENCY } from "@/lib/loot-filter-core";
import { MAX_ASCENDANCY_POINTS, MAX_PASSIVE_POINTS, MAX_WEAPON_SET_POINTS } from "@/lib/tree";

const only = process.argv.slice(2);
if (only.length) process.env.BUILDS_ONLY = only.join(","); // read when the guides are loaded, below

let warnings = 0;
const KNOWN_BASE_TYPES = new Set([...bases.map((x) => x.name), ...TOP_CURRENCY]);
for (const b of getBuilds(DEFAULT_LOCALE, true)) {
  const asc = b.planner.nodes.filter((id) => tree.nodes[id].a && tree.nodes[id].t !== "ascStart" && !tree.nodes[id].free).length;
  const sets = Object.values(b.planner.weaponSets ?? {});
  const set1 = sets.filter((s) => s === 1).length;
  const set2 = sets.filter((s) => s === 2).length;
  const setInfo = sets.length ? `, weapon sets ${set1}/${set2} of ${MAX_WEAPON_SET_POINTS}` : "";
  console.log(`✓ ${b.slug}: ${b.pointsUsed}/${MAX_PASSIVE_POINTS} passive, ${asc}/${MAX_ASCENDANCY_POINTS} ascendancy${setInfo}${b.treeVariants.length ? `, ${b.treeVariants.length} source trees` : ""}`);
  if (b.pointsUsed > MAX_PASSIVE_POINTS || asc > MAX_ASCENDANCY_POINTS || set1 > MAX_WEAPON_SET_POINTS || set2 > MAX_WEAPON_SET_POINTS) {
    console.warn(`  ⚠ ${b.slug} exceeds the point budget`);
    warnings++;
  }
  // The game refuses to load a filter with one Class or BaseType value that matches no item.
  const filter = standaloneFilter(filterTargets(b, "https://example.invalid"), { ...DEFAULT_SETTINGS, strict: true });
  const { classes, baseTypes } = filterValues(filter);
  const badValues = [...classes.filter((c) => !FILTER_CLASSES.has(c)), ...baseTypes.filter((n) => !KNOWN_BASE_TYPES.has(n))];
  if (badValues.length) {
    console.warn(`  ⚠ ${b.slug}: item filter names values the game does not know: ${[...new Set(badValues)].join(", ")}`);
    warnings++;
  }
  if (!b.farming) {
    console.warn(`  ⚠ ${b.slug} has no farming profile: its endgame mechanics are not ranked (see src/lib/farming.ts)`);
    warnings++;
  }
}
if (only.length) {
  for (const lang of LOCALES.filter((l) => l !== DEFAULT_LOCALE)) {
    getBuilds(lang, true); // the translation must parse
    for (const slug of only)
      if (!fs.existsSync(path.join("content", "builds", lang, `${slug}.md`))) {
        console.warn(`  ⚠ missing translation content/builds/${lang}/${slug}.md`);
        warnings++;
      }
  }
  console.log(warnings ? `${warnings} warning(s)` : "All good.");
  process.exit(0);
}
// The build pages link each mechanic to its page (/farming/<id>): every page must parse in every locale.
for (const lang of LOCALES) {
  const pages = getMechanics(lang);
  const untranslated =
    lang === DEFAULT_LOCALE ? [] : MECHANICS.filter((id) => !fs.existsSync(path.join("content", "farming", lang, `${id}.md`)));
  console.log(`✓ mechanic pages (${lang}): ${pages.length - untranslated.length}/${MECHANICS.length}`);
  for (const id of untranslated) {
    console.warn(`  ⚠ missing translation content/farming/${lang}/${id}.md (falls back to English)`);
    warnings++;
  }
}
// Translations: each locale must parse, and every guide should have one.
for (const lang of LOCALES.filter((l) => l !== DEFAULT_LOCALE)) {
  const builds = getBuilds(lang, true);
  const missing = fs
    .readdirSync(path.join("content", "builds"))
    .filter((f) => f.endsWith(".md") && !fs.existsSync(path.join("content", "builds", lang, f)));
  console.log(`✓ ${lang}: ${builds.length - missing.length}/${builds.length} guides translated`);
  for (const f of missing) {
    console.warn(`  ⚠ missing translation content/builds/${lang}/${f} (falls back to English)`);
    warnings++;
  }
}
// Beginner guides (content/guides): every locale must parse; internal #anchors must exist.
for (const lang of LOCALES) {
  const guides = getGuides(lang);
  for (const g of guides) {
    for (const [, slug, anchor] of g.html.matchAll(/href="\/(?:[a-z]{2}\/)?guides\/([a-z0-9-]+)#([a-z0-9-]+)"/g)) {
      const target = guides.find((x) => x.slug === slug);
      if (!target?.html.includes(`id="${anchor}"`)) {
        console.warn(`  ⚠ ${lang}/guides/${g.slug}: broken link to /guides/${slug}#${anchor}`);
        warnings++;
      }
    }
  }
  const missing = lang === DEFAULT_LOCALE ? [] : guides.filter((g) => !fs.existsSync(path.join("content", "guides", lang, `${g.slug}.md`)));
  console.log(`✓ guides (${lang}): ${guides.length - missing.length}/${guides.length}`);
  for (const g of missing) {
    console.warn(`  ⚠ missing translation content/guides/${lang}/${g.slug}.md`);
    warnings++;
  }
}
if (warnings) process.exitCode = 1;
