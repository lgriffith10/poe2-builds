"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Crafter } from "@/lib/craft";
import {
  buildWeight,
  compareItems,
  defaultWeights,
  groupWeight,
  GROUPS,
  wantedFor,
  wantedValue,
  type PackedTargets,
  unpackTargets,
  type CompareRow,
  type Weights,
} from "@/lib/item-compare";
import { readItem, StatIndex, type PricedItem, type StatList } from "@/lib/price-check";
import { DEFAULT_SETTINGS, type DamageType, type DpsSettings } from "@/lib/weapon-dps";

// Item comparator: two pasted items of the same family, a verdict with each item's share of the points, the score by
// stat group, the player's priorities per group, and every stat side by side.

type Tools = { c: Crafter; stats: StatIndex };
let tools: Promise<Tools> | null = null;
/** Item bases, mods and trade stats are large: loaded the first time an item is pasted. */
const loadTools = () =>
  (tools ??= Promise.all([
    fetch("/data/craft.json").then((r) => r.json()),
    import("@/data/generated/trade-stats.json").then((m) => new StatIndex(m.default as StatList)),
  ]).then(([data, stats]) => ({ c: new Crafter(data), stats })));

const RARITY_COLOR = { normal: "#c8c8c8", magic: "#8888ff", rare: "#e8d77a", unique: "#d27b3f" } as const;
const SIDE = ["#6fb6f0", "#e8a85a"] as const;
const fmtNum = (n: number) => (Math.abs(n) >= 100 ? Math.round(n).toLocaleString() : Number.isInteger(n) ? String(n) : n.toFixed(1));
const pct = (x: number) => `${Math.round(x * 100)} %`;

type Read = PricedItem | { error: "empty" | "base" } | null;

export function ItemCompare({ targets }: { targets: PackedTargets }) {
  const builds = useMemo(() => unpackTargets(targets), [targets]);
  const { t, fmt } = useI18n();
  const ti = t.items;
  const tw = t.weapons;
  const tp = t.craft.priceCheck;
  const [texts, setTexts] = useState(["", ""]);
  const [loaded, setLoaded] = useState<Tools | null>(null);
  const [weights, setWeights] = useState<Weights | null>(null);
  const [dps, setDps] = useState<DpsSettings>(DEFAULT_SETTINGS);
  const [detail, setDetail] = useState(false);
  const params = useSearchParams();
  const [buildSlug, setBuildSlug] = useState(() => {
    const q = params.get("build");
    return q && builds.some((b) => b.slug === q) ? q : "";
  });
  const build = builds.find((b) => b.slug === buildSlug) ?? null;
  const [stageId, setStageId] = useState<string | null>(null);
  const stage = build ? (build.stages.find((s) => s.id === stageId) ?? build.stages.find((s) => s.id === "endgame") ?? build.stages.at(-1)!) : null;

  const pasted = texts.some((x) => x.trim());
  useEffect(() => {
    if (!pasted || loaded) return;
    let live = true;
    loadTools().then((x) => live && setLoaded(x));
    return () => {
      live = false;
    };
  }, [pasted, loaded]);

  const items: Read[] = useMemo(
    () => texts.map((x) => (x.trim() && loaded ? readItem(loaded.c, x, loaded.stats) : null)),
    [texts, loaded],
  );
  const ok = items.map((i) => (i && !("error" in i) ? i : null));
  const family = ok[0]?.category ?? ok[1]?.category ?? null;
  const sameFamily = ok[0] && ok[1] && ok[0].category === ok[1].category;
  const w = weights ?? defaultWeights(family);
  const wanted = stage ? wantedFor(stage, family) : null;
  const byBuild = !!wanted?.mods.length;
  const result = sameFamily ? compareItems(ok[0]!, texts[0], ok[1]!, texts[1], byBuild ? buildWeight(wanted!, family) : groupWeight(w), dps) : null;
  const familyName = (f: string | null) => (f ? (ti.families[f] ?? f) : ti.unknownFamily);
  const isWeapon = !!family?.startsWith("weapon.");

  const rowLabel = (r: CompareRow) =>
    r.kind === "prop"
      ? (tp.props as Record<string, string>)[r.label] ?? r.label
      : r.kind === "pseudo"
        ? (tp.pseudo as Record<string, string>)[r.label] ?? r.label
        : r.kind === "dps"
          ? ti.dps[r.label as keyof typeof ti.dps]
          : r.label;

  const groupsShown = result ? GROUPS.filter((g) => result.rows.some((r) => r.group === g && r.scored)) : [];
  const total = result ? result.a + result.b : 0;
  const winner = result && Math.abs(result.a - result.b) > 1e-6 ? (result.b > result.a ? 1 : 0) : null;
  const gain = result && winner !== null ? (winner ? result.b / Math.max(result.a, 1e-6) : result.a / Math.max(result.b, 1e-6)) - 1 : 0;

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-line bg-surface p-4">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <label className="min-w-0 flex-1 basis-64">
            <span className="block text-[11px] uppercase tracking-wider text-faint">{ti.forBuild}</span>
            <select
              value={buildSlug}
              onChange={(e) => {
                setBuildSlug(e.target.value);
                setStageId(null);
              }}
              className="mt-1 w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-gold-soft focus:outline-none"
            >
              <option value="">{ti.noBuild}</option>
              {builds.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.title} · {b.className}
                </option>
              ))}
            </select>
          </label>
          {build && build.stages.length > 1 && (
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-faint">{ti.stage}</span>
              <div className="mt-1 flex flex-wrap overflow-hidden rounded-lg border border-line">
                {build.stages.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    aria-pressed={stage?.id === st.id}
                    onClick={() => setStageId(st.id)}
                    className={`px-3 py-2 text-sm ${stage?.id === st.id ? "bg-gold/20 text-gold" : "text-muted hover:text-ink"}`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <p className="mt-2 text-xs text-faint">{build ? ti.forBuildOn : ti.forBuildHint}</p>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1].map((k) => {
          const it = items[k];
          return (
            <div key={k} className="min-w-0 rounded-xl border bg-surface p-4" style={{ borderColor: `${SIDE[k]}55` }}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg" style={{ color: SIDE[k] }}>
                  {k === 0 ? ti.itemA : ti.itemB}
                </h2>
                {texts[k] && (
                  <button type="button" onClick={() => setTexts((xs) => xs.map((x, j) => (j === k ? "" : x)))} className="text-xs text-faint hover:text-red-300">
                    {ti.clear}
                  </button>
                )}
              </div>
              <textarea
                value={texts[k]}
                onChange={(e) => setTexts((xs) => xs.map((x, j) => (j === k ? e.target.value : x)))}
                rows={7}
                aria-label={k === 0 ? ti.itemA : ti.itemB}
                placeholder={ti.placeholder}
                className="mt-2 w-full rounded-lg border border-line bg-surface-2 px-3 py-2 font-mono text-xs placeholder:text-faint focus:border-gold-soft focus:outline-none"
              />
              {texts[k].trim() && !loaded && <p className="mt-2 text-xs text-faint">{ti.loading}</p>}
              {it && "error" in it && <p className="mt-2 text-xs text-red-300">{tp.errors[it.error]}</p>}
              {ok[k] && <ItemSummary item={ok[k]!} family={familyName(ok[k]!.category)} />}
            </div>
          );
        })}
      </div>
      {(texts[0] || texts[1]) && (
        <div className="-mt-3 flex justify-center">
          <button
            type="button"
            onClick={() => setTexts(([a, b]) => [b, a])}
            className="rounded-full border border-line px-3 py-1 text-xs text-muted hover:border-gold-soft hover:text-gold"
          >
            ⇄ {ti.swap}
          </button>
        </div>
      )}

      {ok[0] && ok[1] && !sameFamily && (
        <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {fmt(ti.differentFamilies, { a: familyName(ok[0].category), b: familyName(ok[1].category) })}
        </p>
      )}
      {(ok[0] ? 1 : 0) + (ok[1] ? 1 : 0) === 1 && <p className="text-sm text-muted">{ti.waiting}</p>}

      {result && (
        <>
          <section className="rounded-2xl border border-gold-soft/50 bg-gradient-to-br from-gold/10 to-transparent p-5">
            <p className="font-display text-2xl" style={{ color: winner === null ? undefined : SIDE[winner] }}>
              {winner === null ? (byBuild ? ti.tieBuild : ti.tie) : fmt(ti.better, { w: winner ? ti.itemB : ti.itemA })}
            </p>
            {winner !== null && <p className="mt-1 text-sm text-muted">{fmt(byBuild ? ti.betterByBuild : ti.betterBy, { p: `+${pct(gain)}`, build: build?.title ?? "" })}</p>}
            <p className="mt-4 text-[11px] uppercase tracking-wider text-faint">{ti.share}</p>
            <div className="mt-1 flex h-7 overflow-hidden rounded-lg text-xs font-semibold text-bg">
              {[result.a, result.b].map((v, k) => (
                <div
                  key={k}
                  className="flex items-center justify-center whitespace-nowrap transition-all"
                  style={{ width: `${total ? (100 * v) / total : 50}%`, background: SIDE[k] }}
                >
                  {total && v / total > 0.12 ? `${k ? "B" : "A"} ${pct(v / total)}` : ""}
                </div>
              ))}
            </div>
            <h3 className="mt-5 text-[11px] uppercase tracking-wider text-faint">{ti.byGroup}</h3>
            <ul className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {result.groups.map((g) => {
                const sum = g.a + g.b;
                const off = w[g.group] === 0;
                return (
                  <li key={g.group} className={off ? "opacity-40" : ""}>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted">{ti.groups[g.group]}</span>
                      <span className="tabular-nums text-faint">
                        {sum ? `${pct(g.a / sum)} · ${pct(g.b / sum)}` : "—"}
                      </span>
                    </div>
                    <div className="mt-1 flex h-1.5 overflow-hidden rounded-full bg-line">
                      <span style={{ width: `${sum ? (100 * g.a) / sum : 50}%`, background: SIDE[0] }} />
                      <span style={{ width: `${sum ? (100 * g.b) / sum : 50}%`, background: SIDE[1] }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {build && stage && wanted && (
            <section className="rounded-xl border border-gold-soft/40 bg-surface p-4">
              <h2 className="font-display text-lg text-gold">{fmt(ti.wantedTitle, { build: build.title, stage: stage.label })}</h2>
              {wanted.uniques.length > 0 && (
                <p className="mt-1 text-sm text-unique">{fmt(ti.wantedUnique, { u: wanted.uniques.join(", ") })}</p>
              )}
              {byBuild ? (
                <>
                  <p className="mt-1 text-xs text-faint">{ti.wantedHint}</p>
                  <WantedList mods={wanted.mods} family={family} rows={result.rows} />
                </>
              ) : (
                <p className="mt-1 text-sm text-muted">{ti.wantedNone}</p>
              )}
              {isWeapon && <DpsSettingsPanel settings={dps} set={setDps} title={ti.dpsSettings} tw={tw} />}
            </section>
          )}

          {!byBuild && (
          <section className="rounded-xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg text-gold">{ti.priorities}</h2>
              {weights && (
                <button type="button" onClick={() => setWeights(null)} className="text-xs text-faint hover:text-gold">
                  {ti.reset}
                </button>
              )}
            </div>
            <p className="mt-1 text-xs text-faint">{ti.prioritiesHint}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {groupsShown.map((g) => (
                <div key={g} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-muted">{ti.groups[g]}</span>
                  <div className="flex overflow-hidden rounded-lg border border-line">
                    {ti.levels.map((label, v) => (
                      <button
                        key={v}
                        type="button"
                        aria-pressed={w[g] === v}
                        onClick={() => setWeights({ ...w, [g]: v })}
                        className={`px-2 py-1 text-xs ${w[g] === v ? "bg-gold/20 text-gold" : "text-faint hover:text-ink"}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {isWeapon && !build && <DpsSettingsPanel settings={dps} set={setDps} title={ti.dpsSettings} tw={tw} />}
          </section>
          )}

          <div className="overflow-x-auto rounded-xl border border-line bg-surface">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-[11px] uppercase tracking-wider text-faint">
                  <th className="px-3 py-2 font-normal">{ti.stat}</th>
                  <th className="px-3 py-2 text-right font-normal" style={{ color: SIDE[0] }}>A</th>
                  <th className="px-3 py-2 text-right font-normal" style={{ color: SIDE[1] }}>B</th>
                  <th className="px-3 py-2 text-right font-normal">{ti.gap}</th>
                </tr>
              </thead>
              <tbody>
                {result.rows
                  .filter((r) => r.scored || detail || r.kind === "dps")
                  .map((r) => {
                    const a = r.a ?? 0;
                    const b = r.b ?? 0;
                    const best = a === b ? null : b > a ? 1 : 0;
                    const muted = !r.scored || w[r.group] === 0;
                    return (
                      <tr key={r.key} className={`border-b border-line/60 last:border-0 ${muted ? "text-faint" : ""} ${r.key === "dps-total" ? "bg-gold/5 font-semibold" : ""}`}>
                        <td className="px-3 py-1.5">
                          <span className={r.scored ? "" : "pl-3"}>{rowLabel(r)}</span>
                          <span className="ml-2 text-[10px] uppercase tracking-wider text-faint">{ti.groups[r.group]}</span>
                        </td>
                        {[r.a, r.b].map((v, k) => (
                          <td key={k} className="px-3 py-1.5 text-right tabular-nums" style={best === k && !muted ? { color: SIDE[k] } : undefined}>
                            {v === null ? "—" : fmtNum(v)}
                            {(k ? r.tierB : r.tierA) && <span className="ml-1 text-[10px] text-faint">{k ? r.tierB : r.tierA}</span>}
                          </td>
                        ))}
                        <td className={`px-3 py-1.5 text-right text-xs tabular-nums ${b > a ? "text-emerald-300" : b < a ? "text-red-300" : "text-faint"}`}>
                          {r.a === null ? ti.onlyB : r.b === null ? ti.onlyA : a === b ? "=" : `${b > a ? "+" : "−"}${fmtNum(Math.abs(b - a))}`}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
          {result.rows.some((r) => !r.scored && r.kind === "line") && (
            <label className="flex items-center gap-2 text-xs text-muted">
              <input type="checkbox" checked={detail} onChange={(e) => setDetail(e.target.checked)} className="accent-[#d4a64f]" />
              {ti.showDetail}
            </label>
          )}
          <p className="text-xs leading-relaxed text-faint">{ti.disclaimer}</p>
        </>
      )}
    </div>
  );
}

/** The build's wanted stats for the slot, with each item's value. */
function WantedList({ mods, family, rows }: { mods: string[]; family: string | null; rows: CompareRow[] }) {
  const { t, fmt } = useI18n();
  const ti = t.items;
  const lines = mods.map((m) => ({ m, a: wantedValue(m, family, rows, "a"), b: wantedValue(m, family, rows, "b") }));
  const has = (k: 0 | 1) => lines.filter((l) => (k ? l.b : l.a) !== null).length;
  return (
    <>
      <p className="mt-3 flex flex-wrap gap-x-4 text-sm">
        {([0, 1] as const).map((k) => (
          <span key={k} style={{ color: SIDE[k] }}>
            {fmt(ti.coverage, { side: k ? "B" : "A", n: has(k), total: mods.length })}
          </span>
        ))}
      </p>
      <ol className="mt-2 space-y-1 text-sm">
        {lines.map(({ m, a, b }, i) => {
          return (
            <li key={m} className="flex items-center gap-2 rounded px-2 py-1 odd:bg-surface-2/40">
              <span className="w-5 shrink-0 text-right text-xs tabular-nums text-faint">{i + 1}</span>
              <span className="min-w-0 flex-1 text-muted">{m}</span>
              {[a, b].map((v, k) => (
                <span
                  key={k}
                  className="w-14 shrink-0 text-right tabular-nums"
                  style={v !== null && v === Math.max(a ?? -Infinity, b ?? -Infinity) && a !== b ? { color: SIDE[k] } : undefined}
                >
                  {v === null ? <span className="text-red-300/70">✗</span> : fmtNum(v)}
                </span>
              ))}
            </li>
          );
        })}
      </ol>
    </>
  );
}

function ItemSummary({ item, family }: { item: PricedItem; family: string }) {
  const { t, fmt } = useI18n();
  const ti = t.items;
  return (
    <div className="mt-3 rounded-lg border border-line bg-surface-2/40 p-3 text-sm">
      {item.name && <p className="font-semibold" style={{ color: RARITY_COLOR[item.rarity] }}>{item.name}</p>}
      {item.base && <p className="text-xs text-muted">{item.base}</p>}
      <p className="mt-1 flex flex-wrap gap-x-3 text-xs text-faint">
        <span>{fmt(ti.family, { f: family })}</span>
        {item.ilvl && <span>{fmt(ti.itemLevel, { n: item.ilvl })}</span>}
        {item.corrupted && <span className="text-red-300">{ti.corrupted}</span>}
      </p>
    </div>
  );
}

const TYPE_COLOR: Record<DamageType, string> = { physical: "#c8c8c8", fire: "#e8794a", cold: "#6fb6f0", lightning: "#e8d45a", chaos: "#c06ae8" };

function DpsSettingsPanel({
  settings,
  set,
  title,
  tw,
}: {
  settings: DpsSettings;
  set: (s: DpsSettings) => void;
  title: string;
  tw: ReturnType<typeof useI18n>["t"]["weapons"];
}) {
  return (
    <details className="mt-4 border-t border-line pt-3">
      <summary className="cursor-pointer text-sm text-muted hover:text-ink">{title}</summary>
      <p className="mt-2 text-xs text-faint">{tw.settingsHint}</p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3 text-sm">
        <fieldset className="flex min-w-0 flex-wrap items-center gap-3">
          <legend className="sr-only">{tw.counted}</legend>
          {(Object.keys(settings.types) as DamageType[]).map((type) => (
            <label key={type} className="flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={settings.types[type]}
                onChange={(e) => set({ ...settings, types: { ...settings.types, [type]: e.target.checked } })}
                className="accent-[#d4a64f]"
              />
              <span style={{ color: TYPE_COLOR[type] }}>{tw.types[type]}</span>
            </label>
          ))}
        </fieldset>
        {(
          [
            ["critBonus", tw.critBonus],
            ["incPhysical", tw.incPhysical],
            ["incElemental", tw.incElemental],
            ["incChaos", tw.incChaos],
          ] as [keyof DpsSettings, string][]
        ).map(([key, label]) => (
          <label key={key} className="flex items-center gap-2">
            <span className="text-muted">{label}</span>
            <input
              type="number"
              min={0}
              max={2000}
              value={settings[key] as number}
              onChange={(e) => set({ ...settings, [key]: Math.max(0, Number(e.target.value) || 0) })}
              className="w-20 rounded-md border border-line bg-surface-2 px-2 py-1 text-right tabular-nums"
            />
            <span className="text-faint">%</span>
          </label>
        ))}
      </div>
    </details>
  );
}
