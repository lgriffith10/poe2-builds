"use client";

import { pickWithArrows } from "@/lib/a11y";
import { useEffect, useMemo, useState } from "react";
import {
  buildRules,
  DEFAULT_SETTINGS,
  GAME_COLORS,
  GENERIC_RULES,
  ICON_SHAPES,
  RULE_KINDS,
  sanitizeSettings,
  standaloneFilter,
  type FilterRuleKind,
  type FilterSettings,
  type FilterStyle,
  type FilterTargets,
  type GameColor,
} from "@/lib/loot-filter-core";

/** CSS colours for the in-game beam / minimap icon colour names. */
const CSS_COLORS: Record<GameColor, string> = {
  Red: "#ff3b3b", Green: "#4cdc5a", Blue: "#4a7dff", Brown: "#b5763a", White: "#ffffff", Yellow: "#ffe14a",
  Cyan: "#3fdcff", Grey: "#a0a0a0", Orange: "#ff9a2e", Pink: "#ff7ad9", Purple: "#b06bff",
};
const SHAPE_GLYPHS: Record<string, string> = {
  Star: "★", Diamond: "◆", Circle: "●", Triangle: "▲", Square: "■", Hexagon: "⬢", Cross: "✚", Moon: "☾", Kite: "⬥", Pentagon: "⬟",
};
/** The reader's settings are shared by every guide. */
const STORAGE_KEY = "exile-codex:loot-filter";

type LookStyle = Partial<Omit<FilterStyle, "enabled">> & { size: number };

/** Rough look of a drop label in game: solid label, beam above it, minimap icon beside it. */
function DropLabel({ sample, style }: { sample: string; style: LookStyle }) {
  const beam = style.beam ? CSS_COLORS[style.beam] : null;
  return (
    <div className="flex items-end gap-3">
      <div className="flex flex-col items-center">
        <span
          aria-hidden
          className={`h-7 w-1.5 rounded-full ${style.beamTemp ? "opacity-50" : ""}`}
          style={beam ? { background: `linear-gradient(to top, ${beam}, transparent)`, boxShadow: `0 0 10px ${beam}` } : { visibility: "hidden" }}
        />
        <span
          className="whitespace-nowrap border-2 px-2 py-0.5 font-semibold"
          style={{
            color: style.text ?? "#c8c8c8",
            borderColor: style.border ?? "transparent",
            background: style.background ?? "rgba(0,0,0,0.7)",
            fontSize: `${Math.round(style.size / 3.2)}px`,
          }}
        >
          {sample}
        </span>
      </div>
      {style.icon && (
        <span aria-hidden className="mb-1" style={{ color: CSS_COLORS[style.icon.color], fontSize: `${18 - style.icon.size * 4}px` }}>
          {SHAPE_GLYPHS[style.icon.shape] ?? "●"}
        </span>
      )}
    </div>
  );
}

export interface LootFilterLabels {
  intro: string;
  legendTitle: string;
  legendIntro: string;
  genericTitle: string;
  genericIntro: string;
  kinds: Record<FilterRuleKind, string>;
  matches: Record<FilterRuleKind, string>;
  generic: Record<(typeof GENERIC_RULES)[number]["key"], string>;
  genericSamples: Record<(typeof GENERIC_RULES)[number]["key"], string>;
  strictRule: string;
  off: string;
  beam: string;
  beamTemp: string;
  beamOn: string;
  icon: string;
  iconSizes: string[];
  sound: string;
  noSound: string;
  none: string;
  customize: string;
  customizeHint: string;
  enabled: string;
  textColor: string;
  borderColor: string;
  backgroundColor: string;
  fontSize: string;
  craftLevel: string;
  reset: string;
  colors: Record<GameColor, string>;
  shapes: Record<string, string>;
  soft: string;
  strictness: string;
  strict: string;
  strictHint: string;
  download: string;
  copy: string;
  copied: string;
  snippetHint: string;
  install: string;
  noTargets: string;
}

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

/** One line describing a rule's beam, minimap icon and sound in words. */
function effects(style: LookStyle, l: LootFilterLabels): string {
  const parts: string[] = [];
  if (style.beam) parts.push(`${l.beam} ${l.colors[style.beam].toLowerCase()} ${style.beamTemp ? l.beamTemp : l.beamOn}`);
  if (style.icon) parts.push(`${l.icon} ${l.shapes[style.icon.shape].toLowerCase()} ${l.colors[style.icon.color].toLowerCase()} (${l.iconSizes[style.icon.size]})`);
  parts.push(style.sound ? `${l.sound} ${style.sound}` : l.noSound);
  return parts.join(" · ");
}

const field = "rounded-md border border-line bg-surface-2 px-2 py-1 text-xs text-ink";

/** Editor for one build rule. */
function RuleEditor({ kind, style, onChange, l }: { kind: FilterRuleKind; style: FilterStyle; onChange: (s: FilterStyle) => void; l: LootFilterLabels }) {
  const set = <K extends keyof FilterStyle>(k: K, v: FilterStyle[K]) => onChange({ ...style, [k]: v });
  const icon = style.icon ?? { size: 1 as const, color: "White" as GameColor, shape: "Circle" as const };
  return (
    <fieldset className="rounded-lg border border-line p-3">
      <legend className="px-1">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={style.enabled} onChange={(e) => set("enabled", e.target.checked)} className="accent-[var(--color-accent)]" />
          {l.kinds[kind]}
        </label>
      </legend>
      <div className={`grid gap-3 sm:grid-cols-2 ${style.enabled ? "" : "pointer-events-none opacity-40"}`}>
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          {(["text", "border", "background"] as const).map((k) => (
            <label key={k} className="flex items-center gap-1.5">
              <input type="color" value={style[k]} onChange={(e) => set(k, e.target.value)} className="h-7 w-9 cursor-pointer rounded border border-line bg-transparent" />
              {k === "text" ? l.textColor : k === "border" ? l.borderColor : l.backgroundColor}
            </label>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-muted">
          {l.fontSize}
          <input type="range" min={30} max={45} value={style.size} onChange={(e) => set("size", Number(e.target.value))} className="flex-1 accent-[var(--color-accent)]" />
          <span className="w-6 tabular-nums text-ink">{style.size}</span>
        </label>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {l.beam}
          <select className={field} value={style.beam ?? ""} onChange={(e) => set("beam", (e.target.value || null) as GameColor | null)}>
            <option value="">{l.none}</option>
            {GAME_COLORS.map((c) => (
              <option key={c} value={c}>
                {l.colors[c]}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-1">
            <input type="checkbox" checked={style.beamTemp} disabled={!style.beam} onChange={(e) => set("beamTemp", e.target.checked)} className="accent-[var(--color-accent)]" />
            {l.beamTemp}
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {l.icon}
          <select
            className={field}
            value={style.icon ? style.icon.color : ""}
            onChange={(e) => set("icon", e.target.value ? { ...icon, color: e.target.value as GameColor } : null)}
          >
            <option value="">{l.none}</option>
            {GAME_COLORS.map((c) => (
              <option key={c} value={c}>
                {l.colors[c]}
              </option>
            ))}
          </select>
          {style.icon && (
            <>
              <select className={field} value={icon.shape} onChange={(e) => set("icon", { ...icon, shape: e.target.value as typeof icon.shape })}>
                {ICON_SHAPES.map((s) => (
                  <option key={s} value={s}>
                    {SHAPE_GLYPHS[s]} {l.shapes[s]}
                  </option>
                ))}
              </select>
              <select className={field} value={icon.size} onChange={(e) => set("icon", { ...icon, size: Number(e.target.value) as 0 | 1 | 2 })}>
                {l.iconSizes.map((s, i) => (
                  <option key={s} value={i}>
                    {s}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>
        <label className="flex items-center gap-2 text-xs text-muted">
          {l.sound}
          <select className={field} value={style.sound} onChange={(e) => set("sound", Number(e.target.value))}>
            <option value={0}>{l.none}</option>
            {Array.from({ length: 16 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>
    </fieldset>
  );
}

/** The build's item filter: what each colour means, the reader's own colours and sounds, download and copy. */
export function LootFilterPanel({ fileName, targets, labels: l }: { fileName: string; targets: FilterTargets; labels: LootFilterLabels }) {
  const [settings, setSettings] = useState<FilterSettings>(() => structuredClone(DEFAULT_SETTINGS));
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // Reading storage after the first render keeps the server and client markup identical.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setSettings(sanitizeSettings(JSON.parse(raw)));
    } catch {
      /* unreadable settings: keep the defaults */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings, loaded]);

  const rows = useMemo(() => {
    const sample: Record<FilterRuleKind, string | undefined> = {
      unique: targets.uniques[0],
      rare: targets.bases[0],
      craft: targets.bases[0],
      weapon: targets.weaponClasses[0],
    };
    const what: Record<FilterRuleKind, string[]> = {
      unique: targets.uniques,
      rare: targets.bases,
      craft: targets.bases,
      weapon: targets.weaponClasses,
    };
    return RULE_KINDS.filter((k) => sample[k]).map((k) => ({ kind: k, sample: sample[k]!, items: what[k] }));
  }, [targets]);

  const setRule = (k: FilterRuleKind, s: FilterStyle) => setSettings((p) => ({ ...p, rules: { ...p.rules, [k]: s } }));
  const download = () => {
    const blob = new Blob([standaloneFilter(targets, settings)], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${fileName}${settings.strict ? "-strict" : ""}.filter`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const copy = () =>
    navigator.clipboard?.writeText(buildRules(targets, settings)).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => undefined,
    );

  if (!rows.length) return <p className="rounded-xl bg-surface p-4 text-sm text-muted">{l.noTargets}</p>;

  return (
    <div className="rounded-xl bg-surface p-4 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <div role="radiogroup" aria-label={l.strictness} onKeyDown={pickWithArrows} className="inline-flex rounded-md border border-line p-0.5 text-sm">
          {([false, true] as const).map((strict) => (
            <button
              key={String(strict)}
              type="button"
              role="radio"
              tabIndex={settings.strict === strict ? 0 : -1}
              aria-checked={settings.strict === strict}
              onClick={() => setSettings((p) => ({ ...p, strict }))}
              className={`rounded px-2.5 py-1 ${settings.strict === strict ? "bg-surface-2 text-accent" : "text-muted hover:text-ink"}`}
            >
              {strict ? l.strict : l.soft}
            </button>
          ))}
        </div>
        <button type="button" onClick={download} className="rounded-md bg-accent px-3 py-1.5 text-sm font-semibold text-black hover:brightness-110">
          ⬇ {l.download}
        </button>
        <button type="button" onClick={copy} className="rounded-md border border-line px-3 py-1.5 text-sm hover:border-accent-soft">
          {copied ? `✓ ${l.copied}` : l.copy}
        </button>
      </div>
      {settings.strict && <p className="mt-2 text-sm text-faint">{l.strictHint}</p>}
      <p className="mt-3 max-w-[80ch] text-muted">{l.install}</p>
      <p className="mt-1 max-w-[80ch] text-muted">{l.snippetHint}</p>

      {/* What each colour means */}
      <details className="mt-5 rounded-lg border border-line">
      <summary className="cursor-pointer select-none px-3 py-2 font-medium hover:text-accent">{l.legendTitle}</summary>
      <div className="border-t border-line p-3">
      <p className="text-faint">{l.legendIntro}</p>
      <ul className="mt-2 divide-y divide-line overflow-hidden rounded-lg border border-line bg-[#0e1114]">
        {rows.map(({ kind, sample, items }) => {
          const style = settings.rules[kind];
          return (
            <li key={kind} className={`grid gap-3 p-3 sm:grid-cols-[minmax(0,15rem)_1fr] sm:items-center ${style.enabled ? "" : "opacity-40"}`}>
              <div className="min-w-0 overflow-hidden">
                <DropLabel sample={sample} style={style} />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-ink">
                  {l.kinds[kind]}
                  {!style.enabled && <span className="ml-2 text-xs font-normal text-faint">{l.off}</span>}
                </p>
                <p className="mt-0.5 text-xs text-muted">{fill(l.matches[kind], { n: settings.craftItemLevel, items: items.join(", ") })}</p>
                <p className="mt-1 text-xs text-faint">{effects(style, l)}</p>
              </div>
            </li>
          );
        })}
      </ul>
      </div>
      </details>

      {/* The reader's own colours */}
      <details className="mt-2 rounded-lg border border-line">
        <summary className="cursor-pointer select-none px-3 py-2 font-medium hover:text-accent">{l.customize}</summary>
        <div className="space-y-3 border-t border-line p-3">
          <p className="text-xs text-faint">{l.customizeHint}</p>
          {rows.map(({ kind }) => (
            <RuleEditor key={kind} kind={kind} style={settings.rules[kind]} onChange={(s) => setRule(kind, s)} l={l} />
          ))}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-xs text-muted">
              {l.craftLevel}
              <input
                type="number"
                min={1}
                max={86}
                value={settings.craftItemLevel}
                onChange={(e) => setSettings((p) => ({ ...p, craftItemLevel: Math.min(86, Math.max(1, Number(e.target.value) || 1)) }))}
                className={`${field} w-16`}
              />
            </label>
            <button type="button" onClick={() => setSettings(structuredClone(DEFAULT_SETTINGS))} className="text-xs text-muted underline hover:text-ink">
              {l.reset}
            </button>
          </div>
        </div>
      </details>

      {/* Generic rules of the standalone filter */}
      <details className="mt-2 rounded-lg border border-line">
        <summary className="cursor-pointer select-none px-3 py-2 font-medium hover:text-accent">{l.genericTitle}</summary>
        <div className="border-t border-line p-3">
          <p className="text-xs text-faint">{l.genericIntro}</p>
          <ul className="mt-2 grid gap-3 rounded-lg bg-[#0e1114] p-3 sm:grid-cols-2">
            {GENERIC_RULES.map((g) => (
              <li key={g.key} className="min-w-0">
                <p className="mb-1 text-xs text-muted">{l.generic[g.key]}</p>
                <div className="overflow-hidden">
                  <DropLabel sample={l.genericSamples[g.key]} style={g.style} />
                </div>
              </li>
            ))}
            {settings.strict && <li className="text-xs text-muted sm:col-span-2">{l.strictRule}</li>}
          </ul>
        </div>
      </details>
    </div>
  );
}
