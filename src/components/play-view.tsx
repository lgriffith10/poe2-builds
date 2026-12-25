"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { pickWithArrows, useModalFocus } from "@/lib/a11y";
import { useI18n } from "@/i18n/client";
import { stepFr } from "@/lib/step-labels";
import type { StatPriorityStage } from "@/lib/stat-priority";
import type { PassiveStep, PlannerState, TreeVariant, WeaponSet } from "@/lib/types";
import { BuildTreeViewer } from "./build-tree-viewer";
import { CampaignTimer } from "./campaign-timer";
import { supportKey } from "@/lib/gem-checklist";
import {
  CAMPAIGN_CHOICES,
  CAMPAIGN_REWARDS,
  CAMPAIGN_REWARDS_SOURCE,
  stepParts,
  type CampaignChoices,
  type CampaignPart,
} from "@/lib/campaign-rewards";
import { Check, useObtained, type TimelinePath } from "./leveling-timeline";
import { TipScope } from "./ref-tooltips";
import type { RotationGem, RotationView } from "./rotation-strip";
import { NewTab, GemIcon } from "./ui";
import type { SkillSourceKind } from "./skill-source-chip";
import { WEAPON_SET_COLORS } from "@/lib/weapon-sets";
import { AffixMark } from "./affix-mark";
import type { AffixSide } from "@/lib/affix";
import { Price, tradeUrl } from "./gear-inventory";
import type { PriceTag } from "@/lib/price-tag";
import type { TradeSearch } from "@/lib/trade";
import { useTradeLevel } from "@/lib/trade-level";
import { rememberBuild } from "@/lib/last-build";

export interface PlayGearItem {
  slot: string;
  slotLabel: string;
  title: string;
  kind: "unique" | "rare";
  icon: string | null;
  /** Rares: modifiers to look for (by priority when `ranked`); uniques: the item's modifiers. */
  mods: string[];
  /** Prefix or suffix, for each of `mods` (empty for uniques). */
  affixes: (AffixSide | null)[];
  /** Page of the base with every modifier it can roll (rares). */
  baseHref: string | null;
  ranked: boolean;
  /** Skills the build takes from this rare's base ("Grants Skill: Level # …"). */
  grantsUsed: string[];
  runes: { count: number; name: string | null; effect: string; icon: string | null }[];
  note: string | null;
  trade: TradeSearch | null;
  price: PriceTag | null;
}

export interface PlayGearStage {
  id: string;
  label: string;
  items: PlayGearItem[];
  stats: StatPriorityStage | null;
}

/** A skill of the final setup, with what the guide's skill section says about it. */
export interface PlaySkill {
  gem: RotationGem;
  supports: RotationGem[];
  source: { kind: SkillSourceKind; label: string };
  weaponSet: WeaponSet | null;
  /** Gem level to keep the skill at (not higher). */
  level: number | null;
  note: string | null;
}

export interface PlayViewProps {
  slug: string;
  title: string;
  ascendancyName: string;
  /** Class colour: the panel is drawn outside the page that sets it. */
  accent: string;
  leveling: TimelinePath[];
  skills: PlaySkill[];
  rotations: RotationView[];
  /** Gear stages after the campaign (maps, endgame, min-max); the campaign one is shown with the leveling steps. */
  gear: PlayGearStage[];
  campaign: PlayGearStage | null;
  /** Option the guide takes at each campaign reward that offers a choice. */
  choices: CampaignChoices | null;
  ascendancy: { name: string; stats: string[] }[];
  links: { id: string; text: string }[];
  plannerHref: string;
  tree: { planner: PlannerState; code: string; steps: PassiveStep[]; variants: TreeVariant[]; variantsSource: string | null };
}

type Stop = { kind: "step" | "gear"; index: number; label: string };
/** `tree` is a tab on narrow screens only: on wide ones the tree is always beside the panel. */
type Tab = "tree" | "gems" | "gear" | "more";

const HASH = "#play";

/** "Leveling: Act 2" and "ACT 2" name the same thing. */
const bare = (name: string) => name.replace(/^.*:\s*/, "").trim().toLowerCase();
const numberIn = (name: string, re: RegExp) => Number(name.match(re)?.[1] ?? NaN);
const ACT = /\bact\s*(\d)/i;

/**
 * Source tree matching where the player is. Campaign steps: the leveling tree of the same name, else the last one
 * reached at the step's level or act, else the first (steps in maps: the mapping tree, else the last leveling one).
 * Later stages: the tree of the same stage. -1 (the guide tree) when the source has none.
 */
function variantFor(stop: Stop | undefined, stepName: string | undefined, gearId: string | undefined, variants: TreeVariant[]): number {
  if (!stop) return -1;
  const indexed = variants.map((v, i) => ({ v, i }));
  if (stop.kind === "gear") return indexed.find(({ v }) => v.stage === gearId)?.i ?? -1;
  const leveling = indexed.filter(({ v }) => v.stage === "leveling");
  if (!leveling.length) return -1;
  const name = stepName ?? "";
  const same = leveling.find(({ v }) => bare(v.name) === bare(name));
  if (same) return same.i;
  const level = numberIn(name, /\b(?:level|lvl)\s*(\d+)/i);
  const act = numberIn(name, ACT);
  if (Number.isNaN(level) && Number.isNaN(act) && /\bmaps?\b|\bendgame\b/i.test(name))
    return (indexed.find(({ v }) => v.stage === "mapping" || (/map/i.test(name) && /\bmap(s|ping)\b/i.test(v.name))) ?? leveling.at(-1)!).i;
  const reached = Number.isNaN(level) ? leveling.filter(({ v }) => numberIn(v.name, ACT) <= act) : leveling.filter(({ v }) => (v.level ?? 1) <= level);
  return (reached.at(-1) ?? leveling[0]).i;
}

/** Opens with the #play hash (bookmarkable), as a one-screen panel over the guide; a floating button opens it. */
export function PlayView(props: PlayViewProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const sync = () => setOpen(window.location.hash === HASH);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const { slug, title, ascendancyName } = props;
  // The page header has its own button: this one takes over once it has scrolled away.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (open) rememberBuild({ slug, title, ascendancy: ascendancyName });
  }, [open, slug, title, ascendancyName]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  const close = useCallback((anchor?: string) => {
    history.replaceState(null, "", window.location.pathname + window.location.search + (anchor ? `#${anchor}` : ""));
    setOpen(false);
    // Lets the guide's tabs open the section holding the anchor before scrolling to it.
    if (anchor) window.dispatchEvent(new HashChangeEvent("hashchange"));
  }, []);

  if (!open)
    return scrolled ? (
      <a
        href={HASH}
        title={t.build.play.openHint}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-[#14181c] shadow-lg shadow-black/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:bottom-6 sm:right-6"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="6" width="18" height="12" rx="3" />
          <path d="M8 10v4m-2-2h4m6-1h.01M18 13h.01" strokeLinecap="round" />
        </svg>
        {t.build.play.open}
      </a>
    ) : null;
  // Portaled to <body> so no ancestor stacking context or transform can show the guide through the panel.
  return createPortal(
    <TipScope>
      <Panel {...props} close={close} />
    </TipScope>,
    document.body,
  );
}

/** Width of the side panel next to the tree (wide screens), set by dragging the divider; kept in this browser. */
const SIDE = { min: 300, default: 400, key: "exile-codex:play:side" };
const maxSide = () => Math.max(SIDE.min, Math.round(window.innerWidth * 0.7));
function useSideWidth() {
  const [width, setWidth] = useState(() => {
    try {
      const v = Number(localStorage.getItem(SIDE.key));
      if (v >= SIDE.min) return Math.min(v, maxSide());
    } catch {
      // Storage unavailable: default width.
    }
    return SIDE.default;
  });
  const save = useCallback((w: number) => {
    const next = Math.round(Math.min(maxSide(), Math.max(SIDE.min, w)));
    setWidth(next);
    try {
      localStorage.setItem(SIDE.key, String(next));
    } catch {
      // Not kept: the width holds for this visit.
    }
  }, []);
  return [width, save] as const;
}

/** Draggable divider on the side panel's left edge (pointer, arrow keys, double-click to reset). */
function SideResizer({ width, setWidth, label }: { width: number; setWidth: (w: number) => void; label: string }) {
  const [dragging, setDragging] = useState(false);
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      title={label}
      aria-valuenow={width}
      aria-valuemin={SIDE.min}
      tabIndex={0}
      onPointerDown={(e) => {
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
      }}
      onPointerMove={(e) => {
        if (dragging) setWidth(window.innerWidth - e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onDoubleClick={() => setWidth(SIDE.default)}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 80 : 20;
        if (e.key === "ArrowLeft") setWidth(width + step);
        else if (e.key === "ArrowRight") setWidth(width - step);
        else return;
        // The arrows resize here; they must not also change the step (document listener of the view).
        e.preventDefault();
        e.stopPropagation();
      }}
      className={`group absolute inset-y-0 -left-1.5 z-10 hidden w-3 cursor-col-resize touch-none lg:block focus-visible:outline-none ${dragging ? "select-none" : ""}`}
    >
      <span
        className={`absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 transition-colors ${dragging ? "bg-accent" : "bg-transparent group-hover:bg-accent-soft group-focus-visible:bg-accent"}`}
      />
    </div>
  );
}

/** Where the player is in this build (route and stop), kept in this browser. */
function usePosition(slug: string) {
  const key = `exile-codex:play:${slug}`;
  const [pos, setPos] = useState<{ path: number; stop: number }>(() => {
    try {
      const v = JSON.parse(localStorage.getItem(key) ?? "null");
      if (v && Number.isInteger(v.path) && Number.isInteger(v.stop)) return v;
    } catch {
      // Storage unavailable or corrupt: start at the beginning.
    }
    return { path: -1, stop: 0 };
  });
  const save = useCallback(
    (next: { path: number; stop: number }) => {
      setPos(next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Not kept: the view still works for this visit.
      }
    },
    [key],
  );
  return [pos, save] as const;
}

const WIDE = "(width >= 64rem)";
const onWide = (cb: () => void) => {
  const m = window.matchMedia(WIDE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useWide = () => useSyncExternalStore(onWide, () => window.matchMedia(WIDE).matches, () => true);

function Panel({
  slug,
  title,
  accent,
  leveling,
  skills,
  rotations,
  gear,
  campaign,
  choices,
  ascendancy,
  links,
  plannerHref,
  tree,
  close,
}: PlayViewProps & { close: (anchor?: string) => void }) {
  const { t, lang, fmt } = useI18n();
  const tp = t.build.play;
  const panel = useRef<HTMLDivElement>(null);
  useModalFocus(panel, 'a[href="#play"]');
  const [sideWidth, setSideWidth] = useSideWidth();
  // Some translated step names start lower case ("début des maps"): they are shown as labels here.
  const label = useCallback((s: string) => {
    const l = lang === "fr" ? stepFr(s) : s;
    return l.charAt(0).toUpperCase() + l.slice(1);
  }, [lang]);
  const { obtained, toggle } = useObtained(slug);
  const [pos, setPos] = usePosition(slug);
  const wide = useWide();
  const [picked, setTab] = useState<Tab>("gems");
  const tab = wide && picked === "tree" ? "gems" : picked;
  // The last route is the one that continues into maps (see LevelingTimeline).
  const pathIndex = pos.path >= 0 && pos.path < leveling.length ? pos.path : Math.max(0, leveling.length - 1);
  const route = leveling[pathIndex];

  const stops = useMemo<Stop[]>(
    () => [
      ...(route?.steps ?? []).map((s, i) => ({ kind: "step" as const, index: i, label: label(s.name) })),
      ...gear.map((g, i) => ({ kind: "gear" as const, index: i, label: g.label })),
    ],
    [route, gear, label],
  );
  const at = Math.min(Math.max(0, pos.stop), stops.length - 1);
  const stop = stops[at];
  const go = useCallback(
    (i: number) => setPos({ path: pathIndex, stop: Math.min(Math.max(0, i), stops.length - 1) }),
    [pathIndex, stops.length, setPos],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.target instanceof HTMLElement && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") go(at + 1);
      else if (e.key === "ArrowLeft") go(at - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [at, go, close]);

  const step = stop?.kind === "step" ? route?.steps[stop.index] : undefined;
  const parts = useMemo(() => stepParts((route?.steps ?? []).map((s) => s.name)), [route]);
  const gearStage = stop?.kind === "gear" ? gear[stop.index] : campaign;
  const treeVariant = variantFor(stop, step?.name, stop?.kind === "gear" ? gear[stop.index]?.id : undefined, tree.variants);
  const stepRotations = step ? [...step.rotations, ...(stop!.index === 0 ? route!.rotations : [])] : rotations;

  // Each stop starts at the top of its list.
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    body.current?.scrollTo(0, 0);
  }, [at, pathIndex, tab]);

  const tabs: { id: Tab; text: string }[] = [
    { id: "gems", text: tp.tabGems },
    ...(wide ? [] : [{ id: "tree" as const, text: tp.tabTree }]),
    { id: "gear", text: tp.gearList },
    { id: "more", text: tp.tabMore },
  ];
  const next = stops[at + 1];

  return (
    <div
      ref={panel}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`${tp.title} : ${title}`}
      className="fixed inset-0 z-50 flex h-dvh flex-col bg-bg outline-none"
      style={{ "--accent": accent } as CSSProperties}
    >
      <div className="flex shrink-0 items-center gap-x-4 px-4 pt-3">
        <p className="min-w-0 flex-1 truncate font-display text-lg font-bold">{title}</p>
        <CampaignTimer key={pathIndex} storageKey={`${slug}:${pathIndex}`} at={at} labels={stops.map((s) => s.label)} />
        <button type="button" onClick={() => close()} className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm text-muted hover:bg-surface-2 hover:text-ink">
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
            <path d="m2 2 8 8m0-8-8 8" />
          </svg>
          {tp.close}
        </button>
      </div>

      <div className="flex shrink-0 flex-col gap-x-6 gap-y-2 border-b border-line px-4 pb-2 pt-1 md:flex-row md:items-center">
        {leveling.length > 1 && (
          <select
            value={pathIndex}
            onChange={(e) => setPos({ path: Number(e.target.value), stop: 0 })}
            aria-label={t.build.levelingPath}
            title={t.build.levelingPath}
            className="h-9 shrink-0 rounded-lg bg-surface px-2 text-sm md:w-48"
          >
            {leveling.map((p, i) => (
              <option key={i} value={i}>
                {label(p.name ?? `${t.build.levelingPath} ${i + 1}`)}
              </option>
            ))}
          </select>
        )}
        <StopPath stops={stops} at={at} go={go} />
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:grid" style={{ gridTemplateColumns: `minmax(0,1fr) ${sideWidth}px` }}>
        {/* The tree follows the stop, and turns to the ascendancy along with its tab. */}
        {(wide || tab === "tree" || tab === "more") && (
          <section aria-label={t.common.passiveTree} className={`order-2 min-h-0 lg:order-none ${tab === "more" ? "h-[42dvh] shrink-0 lg:h-auto" : "flex-1"}`}>
            {/* Leveling trees have no ascendancy points: that side shows the guide's. */}
            {tab === "more" ? (
              <BuildTreeViewer key="ascendancy" {...tree} compact="ascendancy" />
            ) : (
              <BuildTreeViewer key={`${pathIndex}-${at}`} {...tree} initialVariant={treeVariant} compact="main" />
            )}
          </section>
        )}

        {/* Narrow screens: tabs, one screen at a time, then the step buttons. */}
        <aside className="contents lg:relative lg:flex lg:min-h-0 lg:flex-col lg:border-l lg:border-line">
          <SideResizer width={sideWidth} setWidth={setSideWidth} label={tp.resize} />
          <div role="tablist" aria-label={tp.title} onKeyDown={pickWithArrows} className="order-1 flex shrink-0 border-b border-line lg:order-none">
            {tabs.map((x) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                id={`play-tab-${x.id}`}
                aria-controls="play-panel"
                tabIndex={tab === x.id ? 0 : -1}
                aria-selected={tab === x.id}
                onClick={() => setTab(x.id)}
                className={`min-w-0 flex-1 border-b-2 px-1 py-3 text-sm font-semibold transition-colors focus-visible:-outline-offset-4 ${
                  tab === x.id ? "border-accent text-accent" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {x.text}
              </button>
            ))}
          </div>
          {tab !== "tree" && (
            <div
              ref={body}
              id="play-panel"
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`play-tab-${tab}`}
              className="order-3 min-h-0 flex-1 space-y-8 overflow-y-auto px-4 py-5 focus-visible:-outline-offset-2 lg:order-none"
            >
              {tab === "gems" && (
                <>
                  {step ? <StepGems step={step} obtained={obtained} toggle={toggle} finals={skills} /> : <FinalGems skills={skills} obtained={obtained} toggle={toggle} />}
                  {stepRotations.length > 0 && (
                    <section className="space-y-4">
                      {stepRotations.map((r) => (
                        <MiniRotation key={r.name} rotation={r} label={label} />
                      ))}
                    </section>
                  )}
                  {step && <CampaignRewards slug={slug} parts={parts[stop!.index] ?? []} choices={choices} />}
                  {step && <ComingGems next={route!.steps[stop!.index + 1]} />}
                </>
              )}
              {tab === "gear" && <GearTab slug={slug} stage={gearStage ?? null} />}
              {tab === "more" && <More ascendancy={ascendancy} links={links} plannerHref={plannerHref} close={close} />}
            </div>
          )}
          <div className="order-4 flex shrink-0 gap-2 border-t border-line p-3 lg:order-none">
            <button
              type="button"
              onClick={() => go(at - 1)}
              disabled={at === 0}
              className={`h-12 rounded-lg px-4 text-sm font-semibold text-muted hover:bg-surface-2 hover:text-ink disabled:hidden ${next ? "" : "flex-1"}`}
            >
              {tp.back}
            </button>
            {next && (
              <button type="button" onClick={() => go(at + 1)} className="button h-12 min-w-0 flex-1 justify-center">
                <span className="truncate">{fmt(tp.goNext, { name: next.label })}</span>
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

/** The player's route as a path of nodes: the campaign steps, then the stages after it. The current one is kept in sight. */
function StopPath({ stops, at, go }: { stops: Stop[]; at: number; go: (i: number) => void }) {
  const { t } = useI18n();
  const rail = useRef<HTMLElement>(null);
  useEffect(() => {
    rail.current?.querySelector<HTMLElement>('[aria-current="step"]')?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [at]);
  const all = stops.map((s, i) => ({ ...s, i }));
  const groups = [
    { name: t.build.leveling, list: all.filter((s) => s.kind === "step") },
    { name: t.build.play.afterCampaign, list: all.filter((s) => s.kind === "gear") },
  ].filter((g) => g.list.length > 0);
  return (
    <nav ref={rail} aria-label={t.build.play.where} className="flex min-w-0 flex-1 gap-6 overflow-x-auto [scrollbar-width:none]">
      {groups.map((g) => (
        <div key={g.name} className="min-w-max" style={{ flexGrow: g.list.length }}>
          <p className="text-xs text-faint">{g.name}</p>
          <ol className="flex">
            {g.list.map((s, k) => {
              const current = s.i === at;
              const line = k < g.list.length - 1;
              return (
                <li key={s.i} className="relative flex-1 pr-4">
                  {line && <span aria-hidden className={`absolute left-6 right-1 top-[15px] h-0.5 ${s.i < at ? "bg-accent" : "bg-line-strong"}`} />}
                  <button type="button" onClick={() => go(s.i)} aria-current={current ? "step" : undefined} className="group block min-w-20 py-2 text-left">
                    <span
                      aria-hidden
                      className={`block h-4 w-4 rounded-full border-2 transition-colors ${
                        current ? "border-accent bg-accent ring-4 ring-accent/25" : s.i < at ? "border-accent bg-accent" : "border-field group-hover:border-accent"
                      }`}
                    />
                    <span className={`mt-1.5 block whitespace-nowrap text-sm leading-tight ${current ? "font-semibold text-accent" : "text-muted group-hover:text-ink"}`}>{s.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </nav>
  );
}

function Heading({ children, count }: { children: ReactNode; count?: string }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h2 className="font-display text-base font-bold">{children}</h2>
      {count && <span className="shrink-0 text-sm tabular-nums text-muted">{count}</span>}
    </div>
  );
}

/** Row of a list to tick: the whole row is the target, its node stands at the end. */
const tickRow = "relative -mx-2 flex items-center gap-3 rounded-lg px-2 hover:bg-surface";

/** The icon shows the gem's card; it opens the gem in another tab, so the view stays where it is. */
function GemLink({ gem, size }: { gem: RotationGem; size: number }) {
  const { t, path } = useI18n();
  return (
    <a
      href={path(`/database/gems#${gem.id}`)}
      target="_blank"
      rel="noopener"
      aria-label={`${gem.name} (${t.common.newTab})`}
      data-tip={gem.tip}
      className="relative z-10 flex shrink-0 rounded-full"
    >
      <GemIcon gem={gem} size={size} />
    </a>
  );
}

interface GemRow {
  gem: RotationGem & { isNew?: boolean };
  supports: RotationGem[];
  /** What the guide says of this skill, in the final build. */
  final?: PlaySkill;
  /** Dropped before the end: not worth investing in. */
  temporary?: boolean;
}

/** Skills with their supports hanging from them like linked sockets, each ticked once obtained. */
function GemList({ rows, obtained, toggle }: { rows: GemRow[]; obtained: Set<string>; toggle: (name: string) => void }) {
  const { t, fmt } = useI18n();
  const tp = t.build.play;
  const groups = [
    { name: tp.skillGems, hint: undefined, list: rows.filter((r) => r.gem.type !== "spirit") },
    { name: tp.spiritGems, hint: tp.spiritHint, list: rows.filter((r) => r.gem.type === "spirit") },
  ].filter((g) => g.list.length > 0);
  return groups.map((g) => {
    const keys = g.list.flatMap((r) => [r.gem.name, ...r.supports.map((s) => supportKey(r.gem.name, s.name))]);
    return (
      <section key={g.name}>
        <Heading count={`${keys.filter((k) => obtained.has(k)).length}/${keys.length}`}>{g.name}</Heading>
        {g.hint && <p className="-mt-1 mb-3 text-sm text-faint">{g.hint}</p>}
        <ul className="space-y-4">
          {g.list.map(({ gem, supports, final, temporary }) => (
            <li key={gem.name}>
              <div className={`${tickRow} py-1`}>
                <GemLink gem={gem} size={40} />
                <div className="min-w-0 flex-1">
                  <p className={`font-semibold leading-snug ${obtained.has(gem.name) ? "text-muted" : ""}`}>
                    {gem.name}
                    {gem.isNew && <span className="ml-2 text-sm text-accent">{t.build.newGem}</span>}
                  </p>
                  <SkillFacts final={final} temporary={temporary} />
                </div>
                <Check on={obtained.has(gem.name)} label={fmt(t.build.checklistToggle, { gem: gem.name })} onClick={() => toggle(gem.name)} cover />
              </div>
              {supports.length > 0 && (
                <ul className="relative pl-[9px]">
                  {/* The link between the sockets, behind the icons. */}
                  <span aria-hidden className="absolute bottom-4 left-[19px] top-0 w-0.5 bg-line-strong" />
                  {supports.map((s) => {
                    const key = supportKey(gem.name, s.name);
                    return (
                      <li key={s.name} className={`${tickRow} ml-0 min-h-8 py-0.5 pl-0`}>
                        <GemLink gem={s} size={22} />
                        <span className={`min-w-0 flex-1 truncate pl-1.5 text-sm ${obtained.has(key) ? "text-faint" : ""}`}>{s.name}</span>
                        <Check on={obtained.has(key)} label={fmt(t.build.checklistToggle, { gem: s.name })} onClick={() => toggle(key)} size="sm" cover />
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>
    );
  });
}

/** Only what changes how the skill is set up: where it comes from when not a gem, its weapon set, its level cap. */
function SkillFacts({ final, temporary }: { final?: PlaySkill; temporary?: boolean }) {
  const { t, fmt } = useI18n();
  const facts = [
    final && final.source.kind !== "gem" && final.source.kind !== "spirit" && <span key="source">{final.source.label}</span>,
    final?.weaponSet && (
      <span key="set" style={{ color: WEAPON_SET_COLORS[final.weaponSet].light }} title={t.build.weaponSetSkillHint}>
        {final.weaponSet === 1 ? t.tree.weaponSet1 : t.tree.weaponSet2}
      </span>
    ),
    final?.level && (
      <span key="level" title={t.build.gemLevelHint}>
        {fmt(t.build.gemLevel, { level: final.level })}
      </span>
    ),
    temporary && <span key="temporary">{t.build.play.notInFinal}</span>,
  ].filter(Boolean);
  return (
    <>
      {facts.length > 0 && <p className="flex flex-wrap gap-x-3 text-sm leading-snug text-muted">{facts}</p>}
      {final?.note && <p className="text-sm leading-snug text-muted">{final.note}</p>}
    </>
  );
}

type Ticks = { obtained: Set<string>; toggle: (name: string) => void };

function StepGems({ step, finals, ...ticks }: Ticks & { step: TimelinePath["steps"][number]; finals: PlaySkill[] }) {
  const rows = step.skills.map(({ gem, supports }) => {
    const final = finals.find((f) => f.gem.name === gem.name);
    return { gem, supports, final, temporary: !final };
  });
  return <GemList rows={rows} {...ticks} />;
}

function FinalGems({ skills, ...ticks }: Ticks & { skills: PlaySkill[] }) {
  return <GemList rows={skills.map((s) => ({ gem: s.gem, supports: s.supports, final: s }))} {...ticks} />;
}

/** The gems the next step adds, to look out for. */
function ComingGems({ next }: { next: TimelinePath["steps"][number] | undefined }) {
  const { t } = useI18n();
  const coming = [...new Map((next?.skills ?? []).flatMap((k) => [k.gem, ...k.supports]).filter((g) => g.isNew).map((g) => [g.name, g])).values()];
  if (!coming.length) return null;
  return (
    <section>
      <Heading>{t.build.play.nextStep}</Heading>
      <ul className="space-y-1.5">
        {coming.map((g) => (
          <li key={g.name} className="flex items-center gap-3 text-sm text-muted">
            <GemLink gem={g} size={22} />
            {g.name}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A rotation as one line of gem icons, in order (the full strip with notes is on the guide). */
function MiniRotation({ rotation, label }: { rotation: RotationView; label: (s: string) => string }) {
  return (
    <div>
      <Heading>{label(rotation.name)}</Heading>
      <ol className="flex flex-wrap items-center gap-y-2">
        {rotation.steps.map((st, i) => (
          <li key={i} title={st.label ? label(st.label) : undefined} className="relative flex items-center">
            {i > 0 && <span aria-hidden className="h-0.5 w-3 bg-line-strong" />}
            <GemLink gem={st.gem} size={36} />
            {st.count && st.count > 1 && <span className="absolute -bottom-1.5 -right-1 z-10 rounded bg-bg px-1 text-xs font-bold text-accent">×{st.count}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function GearTab({ slug, stage }: { slug: string; stage: PlayGearStage | null }) {
  const { t } = useI18n();
  const tp = t.build.play;
  // Own store, so "untick all" on the gem checklist leaves the gear alone.
  const { obtained, toggle } = useObtained(`gear:${slug}`);
  if (!stage) return <p className="text-sm text-muted">{tp.noGear}</p>;
  const stats = stage.stats;
  return (
    <>
      {stage.items.length > 0 && (
        <section>
          <Heading count={`${stage.items.filter((i) => obtained.has(gearKey(i))).length}/${stage.items.length}`}>{stage.label}</Heading>
          <ul>
            {stage.items.map((i, n) => (
              <GearRow key={`${stage.id}-${n}`} item={i} on={obtained.has(gearKey(i))} toggle={() => toggle(gearKey(i))} />
            ))}
          </ul>
        </section>
      )}
      {stats && (stats.weapons.length > 0 || stats.ranked.length > 0) && (
        <section className="space-y-4">
          <Heading>{tp.stats}</Heading>
          {stats.weapons.map((w) => (
            <div key={w.slotLabel + w.title}>
              <p className="text-sm text-muted">
                {w.slotLabel}, {w.title}
              </p>
              <StatList stats={w.mods.slice(0, 5)} affixes={w.affixes} />
            </div>
          ))}
          {stats.ranked.length > 0 && (
            <div>
              <p className="text-sm text-muted">{tp.otherSlots}</p>
              <StatList stats={stats.ranked.slice(0, 8).map((s) => s.stat)} affixes={stats.ranked.map((s) => s.affix)} />
            </div>
          )}
        </section>
      )}
    </>
  );
}

/** Slot and item: an item kept from one stage to the next stays ticked. */
const gearKey = (i: PlayGearItem) => `${i.slot}:${i.title}`;

/** One slot of the gear list: name on one line, and what to look for once opened. */
function GearRow({ item: i, on, toggle }: { item: PlayGearItem; on: boolean; toggle: () => void }) {
  const { t, lang, fmt } = useI18n();
  const check = <Check on={on} label={fmt(t.build.play.gearToggle, { item: i.title })} onClick={toggle} />;
  const [level] = useTradeLevel();
  const hasDetails = i.mods.length > 0 || i.grantsUsed.length > 0 || i.runes.length > 0 || i.note || i.trade;
  const head = (
    <>
      {i.icon ? <img src={i.icon} alt="" width={40} height={40} className="h-10 w-10 shrink-0 object-contain" /> : <span className="h-10 w-10 shrink-0" />}
      <span className={`min-w-0 flex-1 ${on ? "opacity-60" : ""}`}>
        <span className="block text-sm leading-tight text-muted">{i.slotLabel}</span>
        <span className={`block truncate font-semibold ${i.kind === "unique" ? "text-unique" : "text-[#e8d47a]"}`}>{i.title}</span>
      </span>
      {i.price && <Price tag={i.price} />}
    </>
  );
  if (!hasDetails)
    return (
      <li className="flex items-center gap-3 py-1.5">
        {head}
        {/* Under the arrow of the rows that open. */}
        <span className="w-3 shrink-0" />
        {check}
      </li>
    );
  return (
    <li className="flex items-start gap-3">
      <details className="group min-w-0 flex-1">
        <summary className="-ml-2 flex cursor-pointer list-none items-center gap-3 rounded-lg py-1.5 pl-2 hover:bg-surface [&::-webkit-details-marker]:hidden">
          {head}
          <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0 text-faint transition-transform group-open:rotate-90" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="m4 2 4 4-4 4" />
          </svg>
        </summary>
        <div className="space-y-3 pb-4 pl-[3.25rem] pt-1 text-sm">
          {i.grantsUsed.length > 0 && (
            <ul lang="en" className="space-y-0.5 text-mod">
              {i.grantsUsed.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          )}
          {i.mods.length > 0 &&
            (i.ranked ? (
              <StatList stats={i.mods} affixes={i.affixes} />
            ) : (
              <ul lang="en" className="space-y-0.5 text-mod">
                {i.mods.map((m, k) => (
                  <li key={m} className="flex gap-2">
                    <span className="min-w-0 flex-1">{m}</span>
                    <AffixMark side={i.affixes[k]} className="pt-0.5" />
                  </li>
                ))}
              </ul>
            ))}
          {i.runes.length > 0 && (
            <ul className="space-y-1">
              {i.runes.map((r, k) => (
                <li key={k} className="flex items-center gap-1.5">
                  {r.icon ? <img src={r.icon} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" /> : <span className="h-[18px] w-[18px]" />}
                  <span className="text-muted">
                    {r.count > 1 && `${r.count}× `}
                    {r.name && <span className="text-ink">{r.name}</span>}
                    {r.name && r.effect && (lang === "fr" ? " : " : ": ")}
                    {r.effect}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {i.note && <p className="text-muted">{i.note}</p>}
          {i.baseHref && (
            <Link href={i.baseHref} className="block text-xs text-accent hover:underline">
              {t.affixes.basePage}
            </Link>
          )}
          {i.trade && (
            <a
              href={tradeUrl(i.trade, level)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 font-semibold text-accent underline-offset-4 hover:underline"
            >
              {t.build.tradeSearch}<NewTab label={t.common.newTab} />
            </a>
          )}
        </div>
      </details>
      {/* Outside the summary, so ticking does not open the details. */}
      <span className="pt-4">{check}</span>
    </li>
  );
}

/** Permanent campaign bonuses of the acts a leveling step covers, each ticked once taken. */
function CampaignRewards({ slug, parts, choices }: { slug: string; parts: CampaignPart[]; choices: CampaignChoices | null }) {
  const { t, fmt, lang } = useI18n();
  const tp = t.build.play;
  const { obtained, toggle } = useObtained(`campaign:${slug}`);
  const rewards = CAMPAIGN_REWARDS.filter((r) => parts.includes(r.part));
  if (!rewards.length) return null;
  const done = rewards.filter((r) => obtained.has(r.id)).length;
  return (
    <section>
      <Heading count={`${done}/${rewards.length}`}>{tp.rewards}</Heading>
      <p className="-mt-1 mb-2 text-sm text-faint">{tp.rewardsHint}</p>
      {parts.map((part) => {
        const list = rewards.filter((r) => r.part === part);
        if (!list.length) return null;
        return (
          <div key={part} className="mb-3">
            {parts.length > 1 && <h3 className="mt-3 text-sm font-semibold text-muted">{fmt(tp.act, { n: part })}</h3>}
            <ul>
              {list.map((r) => {
                const on = obtained.has(r.id);
                return (
                  <li key={r.id} className={`${tickRow} py-2`}>
                    <span className={`min-w-0 flex-1 text-sm leading-snug ${on ? "opacity-60" : ""}`}>
                      <span className="block font-semibold">{r.reward[lang]}</span>
                      {choices && <BuildPick reward={r.id} choices={choices} />}
                      <span className="block text-muted">
                        <span className="text-ink">{r.zone}</span>
                        {lang === "fr" ? " : " : ": "}
                        {r.how[lang]}
                      </span>
                    </span>
                    <Check on={on} label={fmt(tp.rewardToggle, { reward: r.reward[lang] })} onClick={() => toggle(r.id)} cover />
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
      <a href={CAMPAIGN_REWARDS_SOURCE} target="_blank" rel="noopener noreferrer" className="text-sm text-faint hover:text-accent">
        {tp.rewardsSource}
        <NewTab label={t.common.newTab} />
      </a>
    </section>
  );
}

/** The guide's pick at a reward that offers a choice (the three tattoos are one reward). */
function BuildPick({ reward, choices }: { reward: string; choices: CampaignChoices }) {
  const { t, fmt, lang } = useI18n();
  const tp = t.build.play;
  const set = CAMPAIGN_CHOICES.filter((c) => c.reward === reward && choices[c.id]);
  if (!set.length) return null;
  const label = (c: (typeof set)[number], k: string) => c.options[k][lang];
  const later = set.flatMap((c) => (choices.maps?.[c.id] ? [label(c, choices.maps[c.id]!)] : []));
  return (
    <span className="block font-semibold text-accent">
      {fmt(tp.buildPick, { option: set.map((c) => label(c, choices[c.id]!)).join(" · ") })}
      {later.length > 0 && <span className="font-normal text-muted"> ({fmt(tp.buildPickMaps, { option: later.join(" · ") })})</span>}
    </span>
  );
}

/** Stats in order of importance; the order is the information, so they are numbered. */
function StatList({ stats, affixes }: { stats: string[]; affixes: (AffixSide | null)[] }) {
  return (
    <ol className="mt-1 space-y-0.5 text-sm">
      {stats.map((m, i) => (
        <li key={m} className="flex gap-2">
          <span className="w-4 shrink-0 text-right tabular-nums text-faint">{i + 1}</span>
          <span className="min-w-0 flex-1 text-mod">{m}</span>
          <AffixMark side={affixes[i]} className="pt-0.5" />
        </li>
      ))}
    </ol>
  );
}

function More({
  ascendancy,
  links,
  plannerHref,
  close,
}: {
  ascendancy: PlayViewProps["ascendancy"];
  links: PlayViewProps["links"];
  plannerHref: string;
  close: (anchor?: string) => void;
}) {
  const { t } = useI18n();
  const tp = t.build.play;
  return (
    <>
      {ascendancy.length > 0 && (
        <section>
          <Heading>{tp.ascendancy}</Heading>
          <ol className="space-y-3">
            {ascendancy.map((n, i) => (
              <li key={n.name} className="flex gap-2.5">
                <span className="w-4 shrink-0 text-right font-display text-accent">{i + 1}</span>
                <div className="min-w-0">
                  <p className="font-semibold leading-snug">{n.name}</p>
                  <p lang="en" className="text-sm leading-snug text-mod">{n.stats.join(". ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
      <section>
        <Heading>{tp.quick}</Heading>
        <ul>
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  close(l.id);
                }}
                className="-mx-2 block rounded-lg px-2 py-2 text-muted hover:bg-surface-2 hover:text-ink"
              >
                {l.text}
              </a>
            </li>
          ))}
          <li>
            <Link href={plannerHref} className="-mx-2 block rounded-lg px-2 py-2 text-accent hover:bg-surface-2">
              {tp.planner}
            </Link>
          </li>
        </ul>
      </section>
      <p className="hidden text-sm text-faint lg:block">{tp.hint}</p>
    </>
  );
}
