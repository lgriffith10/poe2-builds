"use client";

import { useMemo, useState } from "react";
import type { BuildSummary } from "@/lib/build-summary";
import { useI18n } from "@/i18n/client";
import { TIERS, type Tier } from "@/lib/types";
import { TierBuild, TierSection, TierToggle, TOP_TIERS } from "./tier-section";

export interface MechanicTierItem {
  build: BuildSummary;
  tier: Tier;
  reasons: string[];
}

/**
 * One mechanic's build tier list (lib/mechanics.ts), with a class filter; each build's tooltip gives its reasons.
 * Only S and A show at first; picking a class shows all of its builds.
 */
export function MechanicTierBoard({ entries, noBuilds }: { entries: MechanicTierItem[]; noBuilds: string }) {
  const { t } = useI18n();
  const [cls, setCls] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const classes = useMemo(() => [...new Set(entries.map((e) => e.build.className))].sort(), [entries]);
  const visible = entries.filter((e) => !cls || e.build.className === cls);
  const rest = entries.filter((e) => !TOP_TIERS.includes(e.tier)).length;

  return (
    <div>
      <label className="mb-5 inline-block text-sm text-muted">
        <span className="block">{t.farmingPages.filterClass}</span>
        <select value={cls ?? ""} onChange={(e) => setCls(e.target.value || null)} className="mt-1 rounded-lg bg-surface-2 px-3 py-2.5 text-[0.95rem] text-ink">
          <option value="">{t.farmingPages.allClasses}</option>
          {classes.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      {TIERS.map((tier) => {
        const inTier = visible.filter((e) => e.tier === tier);
        const top = TOP_TIERS.includes(tier);
        // An empty S or A is worth saying; the lower ones just go.
        if (top ? cls && !inTier.length : !inTier.length || !(open || cls)) return null;
        return (
          <TierSection key={tier} tier={tier}>
            {inTier.length === 0 && <li className="self-center text-sm text-faint">{noBuilds}</li>}
            {inTier.map(({ build, reasons }) => (
              <TierBuild key={build.slug} build={build} title={reasons.join(" ")} />
            ))}
          </TierSection>
        );
      })}
      {!cls && rest > 0 && <TierToggle open={open} n={rest} onToggle={() => setOpen(!open)} />}
    </div>
  );
}
