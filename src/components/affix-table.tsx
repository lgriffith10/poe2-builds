"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { localFamilies, modFamilies, wantedFamilies, widest, type ModFamily } from "@/lib/affix";
import { type Crafter, LORDS } from "@/lib/craft";
import { loadCrafter } from "@/lib/load-crafter";
import { AFFIX_COLOR } from "./affix-mark";

const MAX_LEVEL = 86;
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** The prefixes and suffixes a base can roll, side by side; each one opens on its tiers. */
export function AffixTable({
  families,
  english,
  wanted,
  level: headingLevel = 2,
}: {
  families: ModFamily[];
  /** English texts of the same modifiers, searched too when the page shows them in French. */
  english?: string[];
  /** Positions in `families` of the modifiers the build looks for. */
  wanted?: Set<number>;
  level?: 2 | 3;
}) {
  const { t, fmt } = useI18n();
  const ta = t.affixes;
  const uid = useId();
  const [query, setQuery] = useState("");
  const [ilvl, setIlvl] = useState(String(MAX_LEVEL));
  const lvl = Number(ilvl) || MAX_LEVEL;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const Sub = headingLevel === 2 ? "h3" : "h4";

  const shown = useMemo(() => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    return families
      .map((f, i) => ({ f, i, hay: fold(`${f.tiers[0][2]} ${english?.[i] ?? ""} ${f.tiers.map((x) => x[1]).join(" ")}`) }))
      .filter(({ hay }) => words.every((w) => hay.includes(w)));
  }, [families, english, query]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={ta.search}
          placeholder={ta.search}
          className="w-full rounded-lg bg-surface px-3 py-2 text-sm placeholder:text-faint sm:w-72"
        />
        <label className="flex items-center gap-2 text-sm text-muted">
          {ta.itemLevel}
          <input
            type="number"
            min={1}
            max={MAX_LEVEL}
            inputMode="numeric"
            value={ilvl}
            onChange={(e) => setIlvl(e.target.value)}
            className="w-16 rounded-lg bg-surface px-2 py-2 text-center text-ink"
          />
        </label>
        <span role="status" className="text-sm text-faint">
          {query && fmt(t.common.results, { n: shown.length })}
        </span>
      </div>
      <div className="mt-5 grid gap-x-8 gap-y-8 md:grid-cols-2">
        {(["P", "S"] as const).map((side) => {
          const list = shown.filter(({ f }) => f.affix === side);
          const regular = list.filter(({ f }) => !f.desecrated);
          const desecrated = list.filter(({ f }) => f.desecrated);
          return (
            <section key={side} aria-labelledby={`${uid}-${side}`} className="min-w-0">
              <Heading id={`${uid}-${side}`} className={`flex items-baseline gap-2 font-display text-xl font-semibold ${AFFIX_COLOR[side]}`}>
                {side === "P" ? ta.prefixes : ta.suffixes}
                <span className="text-sm font-normal tabular-nums text-faint">{regular.length}</span>
              </Heading>
              {list.length === 0 && <p className="mt-2 text-sm text-muted">{ta.none}</p>}
              <Families list={regular} lvl={lvl} wanted={wanted} />
              {desecrated.length > 0 && (
                <>
                  <Sub className="mt-6 flex items-baseline gap-2 text-sm font-semibold text-[#e08f88]">
                    {ta.desecrated}
                    <span className="font-normal tabular-nums text-faint">{desecrated.length}</span>
                  </Sub>
                  <Families list={desecrated} lvl={lvl} wanted={wanted} />
                </>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function Families({ list, lvl, wanted }: { list: { f: ModFamily; i: number }[]; lvl: number; wanted?: Set<number> }) {
  return (
    <ul className="mt-2 divide-y divide-line/60">
      {list.map(({ f, i }) => (
        <Family key={i} family={f} lvl={lvl} wanted={wanted?.has(i) ?? false} />
      ))}
    </ul>
  );
}

function Family({ family: f, lvl, wanted }: { family: ModFamily; lvl: number; wanted: boolean }) {
  const { t, fmt } = useI18n();
  const ta = t.affixes;
  const [open, setOpen] = useState(false);
  const usable = f.tiers.filter(([level]) => level <= lvl);
  const lord = f.lord && LORDS.find((l) => l.lord === f.lord)?.name;
  return (
    <li>
      <details onToggle={(e) => setOpen(e.currentTarget.open)} className="group">
        <summary className="flex cursor-pointer list-none items-baseline gap-3 rounded px-1.5 py-1.5 text-sm hover:bg-surface-2 [&::-webkit-details-marker]:hidden">
          <span aria-hidden className="shrink-0 text-faint transition-transform group-open:rotate-90">
            ›
          </span>
          <span className="min-w-0 flex-1">
            <span className={`whitespace-pre-line ${usable.length ? "text-mod" : "text-faint"}`}>
              {widest((usable.length ? usable : f.tiers).map((x) => x[2]))}
            </span>
            {wanted && <span className="ml-2 whitespace-nowrap text-xs font-semibold text-accent">{ta.wanted}</span>}
            {lord && <span className="ml-2 whitespace-nowrap text-xs text-faint">{lord}</span>}
          </span>
          <span className="shrink-0 text-xs tabular-nums text-faint">
            {usable.length ? fmt(usable.length > 1 ? ta.tiers : ta.oneTier, { n: usable.length }) : fmt(ta.fromLevel, { n: f.tiers.at(-1)![0] })}
          </span>
        </summary>
        {open && (
          <table className="mb-3 ml-5 mt-1 w-[calc(100%-1.25rem)] text-left text-xs">
            <thead className="text-faint">
              <tr>
                <th scope="col" className="w-14 py-1 pr-3 font-normal">{ta.tier}</th>
                <th scope="col" className="w-28 py-1 pr-3 font-normal">{ta.level}</th>
                <th scope="col" className="py-1 pr-3 font-normal">{ta.values}</th>
                <th scope="col" className="py-1 text-right font-normal">{ta.name}</th>
              </tr>
            </thead>
            <tbody>
              {f.tiers.map(([level, name, text], k) => (
                <tr key={k} className={`align-top ${level <= lvl ? "text-ink" : "text-faint line-through"}`}>
                  <td className="py-1 pr-3 font-semibold tabular-nums">T{k + 1}</td>
                  <td className="py-1 pr-3 tabular-nums">{level}</td>
                  <td className="whitespace-pre-line py-1 pr-3">{text}</td>
                  <td lang="en" className="py-1 text-right text-muted">{name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </details>
    </li>
  );
}

/** The same table for a base named on a build page: data is only downloaded once the reader opens it. */
export function BaseAffixes({ base, mods }: { base: string; mods: string[] }) {
  const { t, lang } = useI18n();
  const ta = t.affixes;
  const [open, setOpen] = useState(false);
  const [crafter, setCrafter] = useState<Crafter | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!open || crafter) return;
    let live = true;
    loadCrafter().then(
      (c) => live && setCrafter(c),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [open, crafter]);
  const data = useMemo(() => {
    if (!crafter) return null;
    const english = modFamilies(crafter, [...crafter.pool(base), ...crafter.desecratedPool(base)]);
    return { ...localFamilies(crafter, english, lang), wanted: wantedFamilies(english, mods) };
  }, [crafter, base, mods, lang]);
  return (
    <details
      className="group/base border-t border-line text-left"
      onToggle={(e) => {
        if (e.target !== e.currentTarget) return;
        setOpen(e.currentTarget.open);
        setFailed(false);
      }}
    >
      <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-accent hover:bg-surface-2">{ta.showFor.replace("{base}", base)}</summary>
      <div className="px-4 pb-5 pt-1">
        {data ? (
          <AffixTable families={data.families} english={data.english} wanted={data.wanted} level={3} />
        ) : (
          <p role="status" className="text-sm text-muted">{failed ? ta.failed : ta.loading}</p>
        )}
      </div>
    </details>
  );
}
