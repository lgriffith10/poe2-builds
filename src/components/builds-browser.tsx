"use client";

import { useEffect, useMemo, useState } from "react";
import type { BuildSummary } from "@/lib/build-summary";
import { useI18n } from "@/i18n/client";
import { DEFAULT_CATEGORY, DIFFICULTIES, TIER_CATEGORIES, TIERS, type Difficulty, type TierCategory } from "@/lib/types";
import { useFavorites } from "@/lib/favorites";
import { BuildRow } from "./build-row";
import { ClassRoster } from "./class-roster";

export function BuildsBrowser({ builds, classes }: { builds: BuildSummary[]; classes: string[] }) {
  const { t, fmt } = useI18n();
  const [cls, setCls] = useState<string | null>(null);
  const [category, setCategory] = useState<TierCategory>(DEFAULT_CATEGORY);
  const [query, setQuery] = useState("");
  // "" = all, "site:Maxroll" = every guide from a site, "author:Maxroll:aer0" = one author.
  const [source, setSource] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const { favorites } = useFavorites();
  const favoriteCount = builds.filter((b) => favorites.has(b.slug)).length;

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const b of builds) if (!b.legacy) m.set(b.className, (m.get(b.className) ?? 0) + 1);
    return m;
  }, [builds]);

  // Links from the home page preselect a class with ?class=Name (read after hydration: the page is static).
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("class");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
    if (wanted && classes.includes(wanted)) setCls(wanted);
  }, [classes]);

  // Guides spell the same author with different casing ("Havoc" / "havoc"): use the most frequent spelling.
  const list = useMemo(() => {
    const spellings = new Map<string, Map<string, number>>();
    for (const b of builds) {
      if (!b.source) continue;
      const key = b.source.author.toLowerCase();
      const m = spellings.get(key) ?? new Map<string, number>();
      m.set(b.source.author, (m.get(b.source.author) ?? 0) + 1);
      spellings.set(key, m);
    }
    const canonical = (author: string) => [...spellings.get(author.toLowerCase())!].sort((a, b) => b[1] - a[1])[0][0];
    return builds.map((b) => (b.source ? { ...b, source: { ...b.source, author: canonical(b.source.author) } } : b));
  }, [builds]);

  const sources = useMemo(() => {
    const bySite = new Map<string, Map<string, number>>();
    for (const b of list) {
      if (!b.source) continue;
      const authors = bySite.get(b.source.site) ?? new Map<string, number>();
      authors.set(b.source.author, (authors.get(b.source.author) ?? 0) + 1);
      bySite.set(b.source.site, authors);
    }
    return [...bySite]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([site, authors]) => ({
        site,
        count: [...authors.values()].reduce((n, c) => n + c, 0),
        authors: [...authors].sort(([a], [b]) => a.localeCompare(b, undefined, { sensitivity: "base" })),
      }));
  }, [list]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const [kind, site, author] = source.split(":");
    const matchesSource = (b: BuildSummary) =>
      !source || (b.source?.site === site && (kind === "site" || b.source.author === author));
    const rank = (b: BuildSummary) => {
      // Sourced tiers before estimated ones of the same letter.
      const r = b.ratings[category];
      return r ? TIERS.indexOf(r.tier) * 2 + (r.estimated ? 1 : 0) : TIERS.length * 2;
    };
    return list
      .filter((b) => !onlyFavorites || favorites.has(b.slug))
      .filter((b) => !cls || b.className === cls)
      .filter(matchesSource)
      .filter((b) => !difficulty || b.difficulty === difficulty)
      .filter(
        (b) =>
          !q ||
          [
            b.title,
            b.ascendancy,
            b.className,
            b.damage,
            ...b.tags,
            ...b.skills.map((s) => s.name),
            b.source?.site ?? "",
            b.source?.author ?? "",
          ]
            .join(" ")
            .toLowerCase()
            .includes(q),
      )
      .sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title));
  }, [list, cls, category, query, source, difficulty, onlyFavorites, favorites]);

  const current = visible.filter((b) => !b.legacy);
  const legacy = visible.filter((b) => b.legacy);
  const field = "h-11 w-full min-w-0 rounded-lg bg-surface-2 px-3 text-[0.95rem] text-ink placeholder:text-faint";

  return (
    <div>
      <ClassRoster classes={classes} counts={counts} picked={cls} onPick={setCls} />

      <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-[minmax(0,1fr)_auto_12rem_12rem]">
        <div className="relative col-span-2 lg:col-span-1">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-faint" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            type="search"
            aria-label={t.home.find}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.home.searchPlaceholder}
            className={`${field} pl-10`}
          />
        </div>
        <label className="col-span-2 flex items-center gap-2 text-[0.95rem] text-muted lg:col-span-1 lg:pl-3">
          <span className="shrink-0">{t.home.sort}</span>
          <select value={category} onChange={(e) => setCategory(e.target.value as TierCategory)} className={field}>
            {TIER_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {t.categories[c]}
              </option>
            ))}
          </select>
        </label>
        <select aria-label={t.home.filterDifficulty} value={difficulty ?? ""} onChange={(e) => setDifficulty((e.target.value || null) as Difficulty | null)} className={field}>
          <option value="">{t.home.allDifficulties}</option>
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {capitalize(t.levels[d])}
            </option>
          ))}
        </select>
        <select aria-label={t.home.filterSource} value={source} onChange={(e) => setSource(e.target.value)} className={field}>
          <option value="">{t.home.allSources}</option>
          {sources.map((s) => (
            <optgroup key={s.site} label={s.site}>
              <option value={`site:${s.site}`}>
                {fmt(t.home.allFromSite, { site: s.site })} ({s.count})
              </option>
              {s.authors.map(([author, n]) => (
                <option key={author} value={`author:${s.site}:${author}`}>
                  {author} ({n})
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 text-sm text-muted">
        <div className="flex flex-wrap items-baseline gap-x-4">
          <p aria-live="polite">{fmt(t.home.results, { n: current.length })}</p>
          {cls && (
            <button type="button" onClick={() => setCls(null)} className="font-semibold text-accent underline-offset-4 hover:underline">
              {t.common.allClasses}
            </button>
          )}
        </div>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={onlyFavorites} onChange={(e) => setOnlyFavorites(e.target.checked)} className="h-4 w-4 accent-accent" />
          {fmt(t.favorites.filter, { n: favoriteCount })}
        </label>
      </div>

      {current.length > 0 && (
        <ul className="mt-1">
          {current.map((b) => (
            <BuildRow key={b.slug} build={b} category={category} />
          ))}
        </ul>
      )}
      {visible.length === 0 && <p className="mt-10 text-muted">{onlyFavorites && !favoriteCount ? t.favorites.empty : t.home.noMatch}</p>}
      {legacy.length > 0 && (
        // Open when it is all that matches, so a search never looks empty.
        <details className="mt-10" open={current.length === 0} key={String(current.length === 0)}>
          <summary className="cursor-pointer py-2 font-semibold text-muted hover:text-ink">{fmt(t.home.old, { n: legacy.length })}</summary>
          <ul className="mt-2 opacity-80">
            {legacy.map((b) => (
              <BuildRow key={b.slug} build={b} category={category} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
