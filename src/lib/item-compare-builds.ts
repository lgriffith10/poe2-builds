import "server-only";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { getBuilds } from "./builds";
import { inventoryStages } from "./inventory";
import { packTargets, type PackedTargets } from "./item-compare";
import { generic, IGNORED } from "./stat-priority";

/**
 * What each build asks of every gear slot, per gear stage (campaign, maps, endgame, min-max): the rare's modifiers
 * in the guide's priority order (English, numbers as #), or the unique it wears there. Read by the item comparator.
 */
export function buildTargets(lang: Locale): PackedTargets {
  const en = getDictionary("en");
  const t = getDictionary(lang);
  const localTitle = new Map(getBuilds(lang).map((b) => [b.slug, b.title]));
  const targets = getBuilds("en")
    .filter((b) => !b.sample)
    .map((b) => ({
      slug: b.slug,
      title: localTitle.get(b.slug) ?? b.title,
      className: b.ascendancy || b.className,
      stages: inventoryStages(b, en, "en").stages.map((s) => ({
        id: s.id,
        label: s.id === "default" ? t.common.gear : t.build.gearStages[s.id],
        slots: Object.fromEntries(
          s.items.map((i) => [
            i.slot,
            i.kind === "unique"
              ? { unique: i.title, mods: [] }
              : { unique: null, mods: [...new Set([...i.grantsUsed, ...i.mods.filter((m) => !IGNORED.test(m)).map(generic)])] },
          ]),
        ),
      })),
    }))
    .sort((a, b) => a.title.localeCompare(b.title));
  return packTargets(targets);
}
