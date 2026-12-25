"use client";

import { useMemo, useState } from "react";
import type { BuildSummary } from "@/lib/build-summary";
import { useI18n } from "@/i18n/client";
import { TIERS, type TierCategory, type TierChange } from "@/lib/types";
import { TierBuild, TierSection } from "./tier-section";

/** Damage types of a build, e.g. "Cold / Physical" → ["Cold", "Physical"]. */
const damageTypes = (d: string) => d.split("/").map((x) => x.trim()).filter(Boolean);

const CHANGE_STYLE: Record<TierChange, string> = { new: "text-gem-b", up: "text-gem-g", down: "text-gem-r" };

/** "New" as text; a move up or down the list as an arrow, named for screen readers and on hover. */
function ChangeBadge({ change, label }: { change: TierChange; label: string }) {
  if (change === "new") return <span className={`font-semibold ${CHANGE_STYLE.new}`}>{label}</span>;
  return (
    <span role="img" aria-label={label} title={label} className={`inline-flex items-center ${CHANGE_STYLE[change]}`}>
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d={change === "up" ? "M12 20V4M5 11l7-7 7 7" : "M12 4v16M5 13l7 7 7-7"} />
      </svg>
    </span>
  );
}

export function TierBoard({ builds, category }: { builds: BuildSummary[]; category: TierCategory }) {
  const { t, fmt } = useI18n();
  const [cls, setCls] = useState<string | null>(null);
  const [damage, setDamage] = useState<string | null>(null);
  const [beginner, setBeginner] = useState(false);

  const ranked = builds.filter((b) => b.ratings[category]);
  const classes = useMemo(() => [...new Set(ranked.map((b) => b.className))].sort(), [ranked]);
  const damages = useMemo(() => [...new Set(ranked.flatMap((b) => damageTypes(b.damage)))].sort(), [ranked]);
  const visible = ranked
    .filter((b) => !cls || b.className === cls)
    .filter((b) => !damage || damageTypes(b.damage).includes(damage))
    .filter((b) => !beginner || b.beginner);

  const field = "rounded-lg bg-surface-2 px-3 py-2.5 text-[0.95rem] text-ink";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8">
      <div className="mb-8 flex flex-wrap items-end gap-3">
        <label className="text-sm text-muted">
          <span className="block">{t.tierList.filterClass}</span>
          <select value={cls ?? ""} onChange={(e) => setCls(e.target.value || null)} className={`mt-1 ${field}`}>
            <option value="">{t.common.allClasses}</option>
            {classes.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="text-sm text-muted">
          <span className="block">{t.tierList.filterDamage}</span>
          <select value={damage ?? ""} onChange={(e) => setDamage(e.target.value || null)} className={`mt-1 ${field}`}>
            <option value="">{t.tierList.allDamage}</option>
            {damages.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 py-2.5 text-[0.95rem]">
          <input type="checkbox" checked={beginner} onChange={(e) => setBeginner(e.target.checked)} className="h-4 w-4 accent-accent" />
          {t.beginner.filter}
        </label>
      </div>

      {TIERS.map((tier) => {
        // Sourced tiers first, then estimated ones.
        const inTier = visible
          .filter((b) => b.ratings[category]?.tier === tier)
          .sort((a, b) => Number(a.ratings[category]!.estimated) - Number(b.ratings[category]!.estimated));
        if (!inTier.length) return null;
        return (
          <TierSection key={tier} tier={tier} level="h2">
            {inTier.map((b) => {
              const change = b.tierChanges[category];
              const estimated = b.ratings[category]!.estimated;
              return (
                <TierBuild key={b.slug} build={b} title={estimated ? fmt(t.common.estimatedTier, { tier }) : undefined}>
                  {change && <ChangeBadge change={change} label={t.tierList.changes[change]} />}
                  {estimated && <span className="text-faint">{t.common.estimated}</span>}
                  {b.beginner && (
                    <span title={t.beginner.badgeTitle} className="text-gem-g">
                      {t.beginner.badge}
                    </span>
                  )}
                </TierBuild>
              );
            })}
          </TierSection>
        );
      })}
      {visible.length === 0 && <p className="text-muted">{t.home.noMatch}</p>}
      <div className="mt-6 max-w-[80ch] space-y-1 text-sm text-faint">
        <p>{t.tierList.method[category]}</p>
        <p>{t.tierList.estimatedNote}</p>
      </div>
    </div>
  );
}
