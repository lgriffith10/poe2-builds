"use client";

import Link from "next/link";
import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { atlasPlan, GOAL_MECHANICS, goalMaster, GOALS, nodeStage, STAGES } from "@/lib/atlas-strategies";
import { useAtlasSaved, type AtlasSaved } from "@/lib/atlas-saved";
import type { AtlasTree } from "@/lib/atlas-svg";
import { FARMING_STYLES, FARMING_TRAITS, MECHANIC_INFO, rankMechanics, type FarmingProfile, type FarmingTrait, type MechanicId } from "@/lib/farming";
import { AtlasBoard } from "./atlas-board";
import { Portrait } from "./ui";

export interface PlannerBuild {
  slug: string;
  title: string;
  ascendancy: string;
  className: string;
  profile: FarmingProfile;
  notes: Partial<Record<MechanicId, string>>;
}

export interface PlannerMechanic {
  id: MechanicId;
  title: string;
  summary: string;
  href: string;
  loot: { name: string; icon: string | null; price: { amount: string; unit: "divine" | "exalted" }; href: string | null }[];
  /** The sub-tree's recommended order (its page's ```atlas block); null for the trials. */
  atlas: { name: string; steps: { id: number; choice?: string; note?: string }[]; taken: number[] } | null;
}

const CUSTOM = "__custom";
const MAIN = "Main";
const GUIDE = "https://gamerblurb.com/articles/poe-2-10-best-atlas-tree-guide";
const LINK = "text-accent underline-offset-4 hover:underline";

/** One question: its options are radio buttons drawn as tree nodes. */
function Question<T extends string>({ name, label, options, value, onPick }: { name: string; label: string; options: [T, string][]; value: T; onPick: (v: T) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-display text-lg font-bold">{label}</legend>
      {options.map(([id, text]) => (
        <label key={id} className={`flex cursor-pointer items-center gap-3 py-1.5 ${id === value ? "font-semibold text-ink" : "text-muted hover:text-ink"}`}>
          <input
            type="radio"
            name={name}
            checked={id === value}
            onChange={() => onPick(id)}
            className="h-4 w-4 shrink-0 appearance-none rounded-full border-2 border-faint bg-transparent checked:border-accent checked:bg-accent checked:shadow-[inset_0_0_0_2px_var(--color-bg)]"
          />
          {text}
        </label>
      ))}
    </fieldset>
  );
}

export function AtlasPlanner({ trees, builds, mechanics }: { trees: Record<string, AtlasTree>; builds: PlannerBuild[]; mechanics: PlannerMechanic[] }) {
  const { t, lang, fmt } = useI18n();
  const ta = t.atlasPlanner;
  const [saved, save] = useAtlasSaved(trees);
  const { goal, stage, strength, custom } = saved;
  const known = saved.pick === CUSTOM || builds.some((b) => b.slug === saved.pick);
  const pick = known ? saved.pick! : (builds[0]?.slug ?? CUSTOM);
  const [view, setView] = useState(MAIN);
  /** Trees the reader changed by hand, by name; the others show the plan. */
  const edited = saved.edited;

  const fragile = strength === "fragile";
  const build = builds.find((b) => b.slug === pick);
  const profile = build?.profile ?? custom;
  const byId = useMemo(() => new Map(mechanics.map((m) => [m.id, m])), [mechanics]);

  const ranked = useMemo(() => {
    const extra = GOAL_MECHANICS[goal];
    return rankMechanics(profile, lang, build?.notes ?? {})
      .map((m) => (extra[m.id] ? { ...m, score: m.score + 1, reasons: [...m.reasons, extra[m.id]![lang]] } : m))
      .sort((a, b) => b.score - a.score);
  }, [profile, lang, build, goal]);
  const withTree = ranked.filter((m) => byId.get(m.id)!.atlas);
  const good = withTree.filter((m) => m.score >= 2).slice(0, 2);
  const advised = (good.length ? good : withTree.slice(0, 1)).map((m) => m.id);

  const plan = useMemo(() => atlasPlan(trees[MAIN], goal, stage, fragile), [trees, goal, stage, fragile]);
  const mechanic = mechanics.find((m) => m.atlas?.name === view);
  const tree = trees[view];
  const { planned, numbers } = useMemo(() => {
    const steps = mechanic ? mechanic.atlas!.steps : plan;
    return {
      planned: new Set(mechanic ? mechanic.atlas!.taken : [tree.root, ...plan.map((s) => s.id)]),
      numbers: new Map(steps.map((s, i) => [s.id, i + 1])),
    };
  }, [mechanic, plan, tree]);
  const taken = useMemo(() => (edited[view] ? new Set(edited[view]) : planned), [edited, view, planned]);
  // The main tree's five nodes found in special maps are outside its 75 points.
  const counts = (id: number) => id !== tree.root && (view !== MAIN || nodeStage(tree.nodes[id]) !== null);
  const total = Object.keys(tree.nodes).filter((id) => counts(Number(id))).length;
  const points = [...taken].filter(counts).length;

  const without = (name: string) => Object.fromEntries(Object.entries(edited).filter(([k]) => k !== name));
  const edit = (next: Set<number> | null) => save({ edited: next ? { ...without(view), [view]: [...next] } : without(view) });
  /** A new answer changes the main plan: hand edits of the main tree go with the old one. */
  const answer = (change: Partial<AtlasSaved>) => {
    save({ ...change, edited: without(MAIN) });
    setView(MAIN);
  };

  const master = goalMaster(goal, fragile);
  const masterText = master === "doryani" && fragile ? ta.masters.doryaniSafe : ta.masters[master];
  const tabs = [{ id: MAIN, title: ta.mainTree, mechanic: null as MechanicId | null }, ...withTree.map((m) => ({ id: byId.get(m.id)!.atlas!.name, title: byId.get(m.id)!.title, mechanic: m.id }))];

  const step = (n: number, id: number, choice: ReactNode, why: ReactNode) => {
    const node = tree.nodes[id];
    return (
      <li key={id} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3">
        <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-accent text-sm font-bold text-accent">{n}</span>
        <div>
          <p className="font-semibold leading-snug" lang="en">
            {node.name}
          </p>
          {why && <p className="mt-0.5 text-muted">{why}</p>}
          {mechanic && node.requires && (
            <p className="mt-0.5 text-sm text-faint" lang="en">
              Requires {node.requires}
            </p>
          )}
          {choice && <p className="mt-0.5 text-accent">{choice}</p>}
        </div>
      </li>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        <Question name="goal" label={ta.goal} options={GOALS.map((g) => [g, ta.goals[g]])} value={goal} onPick={(v) => answer({ goal: v })} />
        <Question name="stage" label={ta.stage} options={STAGES.map((s) => [s, ta.stages[s]])} value={stage} onPick={(v) => answer({ stage: v })} />
        <Question name="strength" label={ta.strength} options={[["solid", ta.strengths.solid], ["fragile", ta.strengths.fragile]]} value={strength} onPick={(v) => answer({ strength: v })} />
        <div className="min-w-0">
          <label className="mb-2 block font-display text-lg font-bold" htmlFor="planner-build">
            {ta.build}
          </label>
          <select id="planner-build" value={pick} onChange={(e) => save({ pick: e.target.value })} className="w-full rounded-lg bg-surface-2 px-3 py-2.5">
            <option value={CUSTOM}>{ta.custom}</option>
            {builds.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.title}
              </option>
            ))}
          </select>
          {build && (
            <p className="mt-4 flex items-center gap-3 text-muted">
              <Portrait name={build.ascendancy} size={56} />
              {build.ascendancy}
            </p>
          )}
        </div>
      </div>
      {!build && <CustomBuild profile={custom} onChange={(v) => save({ custom: v })} />}

      <section className="mt-10 border-t border-line pt-8" aria-live="polite">
        <h2 className="font-display text-3xl font-bold">{ta.goals[goal]}</h2>
        <p className="mt-2 max-w-[65ch] text-lg">{ta.strategies[goal]}</p>
        <p className="mt-2 max-w-[65ch] text-muted">
          <strong className="font-semibold text-ink">{fmt(ta.masterTitle, { name: master[0].toUpperCase() + master.slice(1) })}.</strong> {masterText}
        </p>
      </section>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-1 border-b border-line">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={view === tab.id}
            onClick={() => setView(tab.id)}
            style={tab.mechanic ? ({ "--accent": MECHANIC_INFO[tab.mechanic].color } as CSSProperties) : undefined}
            className={`-mb-px border-b-2 py-2.5 font-medium ${view === tab.id ? "border-accent text-accent" : "border-transparent text-muted hover:text-ink"}`}
          >
            {tab.title}
            {tab.mechanic && advised.includes(tab.mechanic) && <span className="ml-1.5 text-sm text-accent">({ta.advised})</span>}
          </button>
        ))}
      </div>

      <div
        style={mechanic ? ({ "--accent": MECHANIC_INFO[mechanic.id].color } as CSSProperties) : undefined}
        className="mt-6 grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
      >
        <div className="min-w-0">
          <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <span className="font-display text-xl font-bold tabular-nums">{fmt(ta.points, { n: points, total })}</span>
            {edited[view] ? (
              <button type="button" onClick={() => edit(null)} className={LINK}>
                {ta.backToPlan}
              </button>
            ) : (
              <button type="button" onClick={() => edit(new Set([tree.root]))} className={LINK}>
                {ta.clearTree}
              </button>
            )}
          </p>
          <p className="mb-4 text-sm text-muted">
            {ta.edit} {mechanic && fmt(ta.subPoints, { name: mechanic.title })}
          </p>
          <AtlasBoard key={view} tree={tree} name={view} taken={taken} numbers={numbers} onChange={edit} />
        </div>

        <div className="min-w-0">
          {mechanic ? (
            <>
              <ol className="space-y-4">{mechanic.atlas!.steps.map((s, i) => step(i + 1, s.id, s.choice && fmt(ta.pick, { option: s.choice }), s.note))}</ol>
              <Link href={mechanic.href} className={`mt-6 inline-block ${LINK}`}>
                {fmt(ta.mechanicGuide, { name: mechanic.title })}
              </Link>
            </>
          ) : (
            <>
              {STAGES.filter((s) => plan.some((p) => p.stage === s)).map((s) => (
                <section key={s} className="mb-10">
                  <h3 className="mb-4 font-display text-xl font-bold">{ta.stageTitle[s]}</h3>
                  <ol className="space-y-4">
                    {plan.map((p, i) =>
                      p.stage === s
                        ? step(i + 1, p.id, p.pick ? fmt(ta.pick, { option: p.pick.split("\n")[0] }) : tree.nodes[p.id].kind === "keystone" && ta.pickAny, p.why[lang])
                        : null,
                    )}
                  </ol>
                </section>
              ))}
              <p className="border-t border-line pt-4">{ta.rest}</p>
              <p className="mt-4 text-sm text-faint">
                {ta.strategySource.split("{guide}")[0]}
                <a href={GUIDE} rel="noopener" className={LINK}>
                  {ta.strategyGuide}
                </a>
                {ta.strategySource.split("{guide}")[1]}
              </p>
            </>
          )}
        </div>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-3xl font-bold">{ta.mechanicsTitle}</h2>
        <p className="mt-2 mb-6 max-w-[70ch] text-muted">{ta.method}</p>
        <ol className="grid gap-x-12 md:grid-cols-2">
          {ranked.map((m) => {
            const info = byId.get(m.id)!;
            return (
              <li key={m.id} style={{ "--accent": MECHANIC_INFO[m.id].color } as CSSProperties} className="border-t border-line py-5">
                <h3 className="flex flex-wrap items-baseline gap-x-3 font-display text-xl font-bold">
                  <Link href={info.href} className={LINK}>
                    {info.title}
                  </Link>
                  <span className="font-sans text-base font-normal text-muted">{t.build.farming.fit[m.fit]}</span>
                </h3>
                <ul className="mt-2 space-y-1 text-muted">
                  {m.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                {info.loot.length > 0 && (
                  <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                    {info.loot.map((l) => (
                      <span key={l.name} className="inline-flex items-center gap-1.5">
                        {l.icon && <img src={l.icon} alt="" width={24} height={24} loading="lazy" className="h-6 w-6 object-contain" />}
                        {l.name}
                        <span className="tabular-nums text-accent">
                          {l.price.amount} {l.price.unit === "divine" ? "div" : "ex"}
                        </span>
                      </span>
                    ))}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/** Ratings, style and traits of a build that is not on the site. */
function CustomBuild({ profile, onChange }: { profile: FarmingProfile; onChange: (p: FarmingProfile) => void }) {
  const { t } = useI18n();
  const ta = t.atlasPlanner;
  const toggleTrait = (tr: FarmingTrait) =>
    onChange({ ...profile, traits: profile.traits.includes(tr) ? profile.traits.filter((x) => x !== tr) : [...profile.traits, tr] });
  const option = (on: boolean) => `py-1 ${on ? "font-semibold text-accent underline underline-offset-4" : "text-muted hover:text-ink"}`;
  const row = (label: string, content: ReactNode) => (
    <div key={label}>
      <p className="font-semibold">{label}</p>
      <div className="flex flex-wrap gap-x-5">{content}</div>
    </div>
  );
  return (
    <div className="mt-8 border-t border-line pt-6">
      <p className="mb-4 text-muted">{ta.customHint}</p>
      <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
        {(["clear", "single", "tank", "speed"] as const).map((k) =>
          row(
            t.farmingPages.demand[k],
            ([1, 2, 3] as const).map((v) => (
              <button key={v} type="button" aria-pressed={profile[k] === v} onClick={() => onChange({ ...profile, [k]: v })} className={option(profile[k] === v)}>
                {t.farmingPages.demandLevel[v]}
              </button>
            )),
          ),
        )}
      </div>
      <div className="mt-5 grid gap-x-10 gap-y-5 lg:grid-cols-2">
        {row(
          ta.style,
          FARMING_STYLES.map((s) => (
            <button key={s} type="button" aria-pressed={profile.style === s} onClick={() => onChange({ ...profile, style: s })} className={option(profile.style === s)}>
              {ta.styles[s]}
            </button>
          )),
        )}
        {row(
          ta.traits,
          FARMING_TRAITS.map((tr) => (
            <button key={tr} type="button" aria-pressed={profile.traits.includes(tr)} onClick={() => toggleTrait(tr)} className={option(profile.traits.includes(tr))}>
              {ta.traitNames[tr]}
            </button>
          )),
        )}
      </div>
    </div>
  );
}
