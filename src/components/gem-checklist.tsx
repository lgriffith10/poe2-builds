"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { supportKey } from "@/lib/gem-checklist";
import { Check, useObtained } from "./leveling-timeline";

// Ticks for the build page's skill section. Same per-build store as the leveling checklist, so a gem ticked in one
// place is ticked everywhere on the page. Supports are keyed per skill: ticking one under a skill leaves it unticked
// under the others.

/** Whether the boxes of the enclosing SkillsChecklist are shown. */
const Ticking = createContext(true);

/** One gem's "obtained" box; nothing while the checklist is off. */
export function GemCheck({ slug, gem, skill, size = "md", className = "" }: { slug: string; gem: string; skill?: string; size?: "sm" | "md"; className?: string }) {
  const ticking = useContext(Ticking);
  const { t, fmt } = useI18n();
  const { obtained, toggle } = useObtained(slug);
  // A support is ticked under its skill only (see supportKey).
  const key = skill ? supportKey(skill, gem) : gem;
  if (!ticking) return null;
  return (
    <span className={`flex shrink-0 ${className}`}>
      <Check on={obtained.has(key)} label={fmt(t.build.checklistToggle, { gem })} onClick={() => toggle(key)} size={size} />
    </span>
  );
}

/** "Complete" badge of a skill group, once the skill and all its supports are ticked. */
export function SkillGroupDone({ slug, gems }: { slug: string; gems: string[] }) {
  const { t } = useI18n();
  const { obtained } = useObtained(slug);
  if (!gems.every((g) => obtained.has(g))) return null;
  return (
    <span className="whitespace-nowrap rounded-md border border-accent-soft bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">
      ✓ {t.build.skillGroupDone}
    </span>
  );
}

/**
 * The skill list with its optional checklist. Boxes stay hidden until the reader asks for them, so the list reads as a
 * list; they show from the start for someone who has already ticked a gem.
 */
export function SkillsChecklist({ slug, gems, children }: { slug: string; gems: string[]; children: ReactNode }) {
  const { obtained, reset } = useObtained(slug);
  const all = [...new Set(gems)];
  const done = all.filter((g) => obtained.has(g)).length;
  const [asked, setAsked] = useState<boolean | null>(null);
  const ticking = asked ?? done > 0;
  return (
    <Ticking.Provider value={ticking}>
      <ChecklistBar ticking={ticking} onToggle={() => setAsked(!ticking)} done={done} total={all.length} reset={reset} />
      {children}
    </Ticking.Provider>
  );
}

/** Turns a gem checklist on and off; while on, how many gems are obtained. */
export function ChecklistBar({ ticking, onToggle, done, total, reset }: { ticking: boolean; onToggle: () => void; done: number; total: number; reset: () => void }) {
  const { t, fmt } = useI18n();
  return (
    <div className="mb-4 flex min-h-9 flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      <button type="button" onClick={onToggle} aria-pressed={ticking} className="rounded-lg border border-line-strong px-3 py-1.5 text-muted hover:border-accent-soft hover:text-ink">
        {ticking ? t.build.checklistHide : t.build.checklistShow}
      </button>
      {ticking && (
        <>
          <span aria-hidden className="h-1.5 w-32 overflow-hidden rounded-full bg-line">
            <span className="block h-full rounded-full bg-accent transition-all" style={{ width: `${(100 * done) / Math.max(1, total)}%` }} />
          </span>
          <span className="tabular-nums text-muted">{fmt(t.build.checklistCount, { n: done, total })}</span>
          {done > 0 && (
            <button type="button" onClick={reset} className="text-faint hover:text-accent">
              {t.build.checklistReset}
            </button>
          )}
          <span className="basis-full text-faint">{t.build.checklistSaved}</span>
        </>
      )}
    </div>
  );
}
