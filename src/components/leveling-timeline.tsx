"use client";

import { pickWithArrows, scrollBehavior } from "@/lib/a11y";
import { supportKey } from "@/lib/gem-checklist";
import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore, useId } from "react";
import { useI18n } from "@/i18n/client";
import type { Gem } from "@/lib/types";
import { stepFr } from "@/lib/step-labels";
import { ChecklistBar } from "./gem-checklist";
import { RotationStrip, type RotationView } from "./rotation-strip";
import { GemIcon } from "./ui";

/** `tip` is the hover-card data (lib/tips.ts), shown by the enclosing TipScope. */
export type TimelineGem = Pick<Gem, "id" | "name" | "icon" | "color" | "type"> & { tip: string; isNew: boolean };
export interface TimelinePath {
  name?: string;
  steps: { name: string; skills: { gem: TimelineGem; supports: TimelineGem[] }[]; rotations: RotationView[] }[];
  /** Campaign rotations that are not tied to one act (e.g. "Clear", "Bossing (Lvl 1-13)"). */
  rotations: RotationView[];
}

/**
 * Campaign progression: one card per step, gems added since the previous step are highlighted.
 * With several paths, the last one is the continuation of the others (alternative starts such as "Crossbow" or
 * "Twister" that both lead into "Minions"); it is also the one that ends with the early maps step.
 */
// Gems ticked as obtained, per build, kept in this browser only (localStorage, shared between tabs).
const listeners = new Set<() => void>();
const readStore = (key: string) => {
  try {
    return localStorage.getItem(key) ?? "[]";
  } catch {
    return "[]"; // Storage unavailable (private mode, blocked site data).
  }
};
const subscribe = (notify: () => void) => {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
};

export function useObtained(storageKey: string) {
  const key = `exile-codex:leveling:${storageKey}`;
  const raw = useSyncExternalStore(subscribe, () => readStore(key), () => "[]");
  const obtained = useMemo(() => {
    try {
      const list = JSON.parse(raw);
      return new Set<string>(Array.isArray(list) ? list.filter((x) => typeof x === "string") : []);
    } catch {
      return new Set<string>();
    }
  }, [raw]);
  const save = (next: Set<string>) => {
    try {
      localStorage.setItem(key, JSON.stringify([...next]));
    } catch {
      // Storage unavailable: nothing is kept, the boxes simply do not stay ticked.
    }
    listeners.forEach((l) => l());
  };
  const toggle = (name: string) => {
    const next = new Set(obtained);
    if (next.has(name)) next.delete(name);
    else next.add(name);
    save(next);
  };
  return { obtained, toggle, reset: () => save(new Set()) };
}

/**
 * A box to tick, drawn as a node of the passive tree: an empty ring that lights up once taken.
 * `cover`: the click area is the whole closest `relative` parent instead of the node alone (a link inside it needs
 * `relative z-10` to stay clickable).
 */
export function Check({ on, label, onClick, size = "md", cover = false }: { on: boolean; label: string; onClick: () => void; size?: "sm" | "md"; cover?: boolean }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      // Without `cover`, the invisible frame brings the target to 24 px.
      className={`group/check flex shrink-0 items-center justify-center rounded-full border-[1.5px] transition-[background-color,border-color,box-shadow] duration-200 before:absolute ${
        size === "sm" ? "h-4 w-4" : "h-5 w-5"
      } ${cover ? "before:inset-0" : `relative ${size === "sm" ? "before:-inset-1.5" : "before:-inset-1"}`} ${
        on ? "border-accent bg-accent text-[#14181c] shadow-[0_0_10px_-1px_var(--accent)]" : "border-field text-accent hover:border-accent"
      }`}
    >
      <CheckMark className={`h-[70%] w-[70%] transition-opacity ${on ? "" : "opacity-0 group-hover/check:opacity-60"}`} />
    </button>
  );
}

export function CheckMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m2.5 6.5 2.5 2.5 4.5-5.5" />
    </svg>
  );
}

export function LevelingTimeline({ paths, storageKey }: { paths: TimelinePath[]; storageKey: string }) {
  const { t, fmt, lang, path } = useI18n();
  const { obtained, toggle, reset } = useObtained(storageKey);
  const root = useRef<HTMLDivElement>(null);
  const uid = useId();
  const [active, setActive] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  // Boxes are optional: hidden until asked for, shown to someone who has already ticked a gem.
  const [asked, setAsked] = useState<boolean | null>(null);
  const ticking = asked ?? obtained.size > 0;
  const current = paths[active] ?? paths[0];
  const label = (s: string) => (lang === "fr" ? stepFr(s) : s);
  const pathName = (i: number) => label(paths[i].name ?? `${t.build.levelingPath} ${i + 1}`);
  const last = paths.length - 1;
  const open = (i: number, scroll = false) => {
    setActive(i);
    setStepIdx(0);
    if (scroll) root.current?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  };

  return (
    <div ref={root} className="scroll-mt-24">
      {paths.length > 1 && (
        <div role="tablist" aria-label={t.build.levelingPath} onKeyDown={pickWithArrows} className="mb-5 flex flex-wrap gap-2">
          {paths.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              id={`${uid}-${i}`}
              aria-controls={`${uid}-panel`}
              tabIndex={i === active ? 0 : -1}
              aria-selected={i === active}
              onClick={() => open(i)}
              className={`rounded-lg border px-3 py-1.5 text-sm ${
                i === active ? "border-accent-soft bg-surface-2 text-accent" : "border-line text-muted hover:text-ink"
              }`}
            >
              {pathName(i)}
            </button>
          ))}
        </div>
      )}
      {last > 0 && active === last && (
        <p className="mb-4 text-sm text-muted">
          {t.build.levelingFollows}{" "}
          {paths.slice(0, last).map((_, i) => (
            <span key={i}>
              {i > 0 && ` ${t.build.levelingOr} `}
              <button type="button" onClick={() => open(i)} className="text-accent underline underline-offset-4 hover:no-underline">
                {pathName(i)}
              </button>
            </span>
          ))}
          .
        </p>
      )}
      {(() => {
        const all = [...new Set(current.steps.flatMap((st) => st.skills.flatMap((k) => [k.gem.name, ...k.supports.map((x) => supportKey(k.gem.name, x.name))])))];
        const done = all.filter((n) => obtained.has(n)).length;
        return <ChecklistBar ticking={ticking} onToggle={() => setAsked(!ticking)} done={done} total={all.length} reset={reset} />;
      })()}
      {(() => {
        const progress = current.steps.map((step) => {
          const names = [...new Set(step.skills.flatMap((k) => [k.gem.name, ...k.supports.map((x) => supportKey(k.gem.name, x.name))]))];
          const got = names.filter((n) => obtained.has(n)).length;
          return { names, got, complete: names.length > 0 && got === names.length };
        });
        const i = Math.min(stepIdx, current.steps.length - 1);
        const step = current.steps[i];
        const { names, got, complete } = progress[i];
        const arrow = "h-9 w-9 shrink-0 rounded-lg border border-line text-muted hover:border-accent-soft hover:text-accent aria-disabled:cursor-default aria-disabled:opacity-30";
        return (
          <>
            {/* The route as a rail: one stop per step, ticked steps in green, the open one in gold. */}
            <div className="mb-4 flex items-center gap-2">
              <button type="button" onClick={() => setStepIdx(Math.max(0, i - 1))} aria-disabled={i === 0} aria-label={t.build.previousStep} className={arrow}>
                ‹
              </button>
              <ol className="flex min-w-0 flex-1 gap-1 overflow-x-auto py-1 [scrollbar-width:none]">
                {current.steps.map((st, k) => (
                  <li key={k} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setStepIdx(k)}
                      aria-current={k === i ? "step" : undefined}
                      className={`flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                        k === i
                          ? "bg-accent font-semibold text-black"
                          : progress[k].complete
                            ? "text-accent hover:bg-surface-2"
                            : "text-muted hover:bg-surface-2 hover:text-ink"
                      }`}
                    >
                      {progress[k].complete && k !== i && <span aria-hidden>✓</span>}
                      {label(st.name)}
                    </button>
                  </li>
                ))}
              </ol>
              <button
                type="button"
                onClick={() => setStepIdx(Math.min(current.steps.length - 1, i + 1))}
                aria-disabled={i === current.steps.length - 1}
                aria-label={t.build.nextStep}
                className={arrow}
              >
                ›
              </button>
            </div>
            <div key={`${active}-${i}`} {...(paths.length > 1 && { id: `${uid}-panel`, role: "tabpanel", "aria-labelledby": `${uid}-${active}` })}>
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold">{label(step.name)}</h3>
                {ticking && <span className={`text-xs tabular-nums ${complete ? "text-accent" : "text-faint"}`}>
                  {complete ? `✓ ${t.build.checklistStepDone}` : `${got}/${names.length}`}
                </span>}
              </div>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {step.skills.map(({ gem, supports }) => (
                  <li key={gem.name} className="flex flex-wrap items-center gap-x-4 gap-y-2.5 py-3.5">
                    {ticking && <Check on={obtained.has(gem.name)} label={fmt(t.build.checklistToggle, { gem: gem.name })} onClick={() => toggle(gem.name)} />}
                    <Link
                      href={path(`/database/gems#${gem.id}`)}
                      data-tip={gem.tip}
                      className={`flex w-full items-center gap-3 font-semibold hover:text-accent sm:w-72 ${obtained.has(gem.name) ? "opacity-60" : ""}`}
                    >
                      <GemIcon gem={gem} size={40} />
                      {gem.name}
                      {gem.isNew && <NewTag text={t.build.newGem} />}
                    </Link>
                    {supports.map((s) => (
                      <span
                        key={s.name}
                        className={`flex items-center gap-2 rounded-md border py-1 pl-1 pr-2.5 text-sm ${
                          ticking && obtained.has(supportKey(gem.name, s.name)) ? "border-transparent text-faint" : s.isNew ? "border-accent-soft text-ink" : "border-transparent text-muted"
                        }`}
                      >
                        {ticking && <Check on={obtained.has(supportKey(gem.name, s.name))} label={fmt(t.build.checklistToggle, { gem: s.name })} onClick={() => toggle(supportKey(gem.name, s.name))} size="sm" />}
                        <Link href={path(`/database/gems#${s.id}`)} data-tip={s.tip} className="flex items-center gap-1.5 hover:text-ink">
                          <GemIcon gem={s} size={26} />
                          {s.name}
                        </Link>
                      </span>
                    ))}
                  </li>
                ))}
              </ul>
              {step.rotations.length > 0 && (
                <div className="mt-8 space-y-6">
                  <p className="text-xl font-bold">{t.build.rotation}</p>
                  {step.rotations.map((r) => (
                    <RotationStrip
                      key={r.name}
                      rotation={{ ...r, name: label(r.name), steps: r.steps.map((st) => ({ ...st, label: st.label && label(st.label) })) }}
                      gemsHref={path("/database/gems")}
                    />
                  ))}
                </div>
              )}
            </div>
            </div>
          </>
        );
      })()}
      {current.rotations.length > 0 && (
        <div className="mt-14">
          <h3 className="mb-5 text-xl font-bold">{t.build.campaignRotations}</h3>
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
            {current.rotations.map((r) => (
              <RotationStrip key={r.name} rotation={{ ...r, name: label(r.name), steps: r.steps.map((st) => ({ ...st, label: st.label && label(st.label) })) }} gemsHref={path("/database/gems")} />
            ))}
          </div>
        </div>
      )}
      {active < last && (
        <button
          type="button"
          onClick={() => open(last, true)}
          className="mt-4 ml-6 rounded-lg border border-accent-soft bg-surface-2 px-4 py-2 text-sm text-accent hover:bg-surface"
        >
          {fmt(t.build.levelingNext, { name: pathName(last) })}
        </button>
      )}
    </div>
  );
}

function NewTag({ text }: { text: string }) {
  return (
    <span className="rounded-md border border-accent-soft px-1.5 py-px text-xs font-medium text-accent">
      {text}
    </span>
  );
}

