"use client";

import { useRouter } from "next/navigation";
import { startNavProgress } from "./nav-progress";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import type { Gem } from "@/lib/types";
import { GemIcon } from "./ui";

/** Site entries known at build time (builds, guides, pages); gems and items are loaded with the catalog on open. */
export interface SearchEntry {
  kind: "build" | "guide" | "page";
  title: string;
  sub?: string;
  href: string;
  /** Extra words that should match (class, tags, skills…). */
  keywords?: string;
  /** Picture shown beside the title (a build's ascendancy). */
  icon?: string;
}
interface Result {
  kind: SearchEntry["kind"] | "gem" | "unique" | "base";
  title: string;
  sub?: string;
  href: string;
  keywords?: string;
  icon?: string | null;
  gem?: Pick<Gem, "name" | "icon" | "color">;
}

const KIND_ORDER: Result["kind"][] = ["page", "build", "guide", "gem", "unique", "base"];
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** 3: title starts with the query, 2: a word of the title does, 1: title contains it, 0.5: keywords do. */
function score(r: Result, q: string) {
  const title = fold(r.title);
  if (title.startsWith(q)) return 3;
  if (title.split(/[\s'-]+/).some((w) => w.startsWith(q))) return 2;
  if (title.includes(q)) return 1;
  if (r.keywords && fold(r.keywords).includes(q)) return 0.5;
  return 0;
}

export function SearchDialog({ entries }: { entries: SearchEntry[] }) {
  const { t, fmt, path } = useI18n();
  const ts = t.search;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [catalog, setCatalog] = useState<Result[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  // Ctrl/Cmd+K anywhere. No single-key shortcut: speech input and slips of the hand would trigger it (WCAG 2.1.4).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Not over a full-screen panel (the in-game view), which makes the header inert.
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey) && !dialog.current?.closest("[inert]")) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // A native modal: it keeps the focus inside, closes on Escape and gives the focus back.
  useEffect(() => {
    if (!open) return dialog.current?.close();
    if (!dialog.current?.open) dialog.current?.showModal();
    input.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open || catalog) return;
    fetch("/data/catalog.json")
      .then((r) => r.json())
      .then((c: { gems: [string, string | null, Gem["color"], string, string][]; items: [string, string, string | null, number, string][] }) =>
        {
          const bases = new Set(c.items.filter((x) => !x[3]).map((x) => x[4]));
          const plain = (id: string) => (bases.has(id.replace(/^rune(forged|mastered)-/, "")) ? id.replace(/^rune(forged|mastered)-/, "") : id);
          setCatalog([
          ...c.gems.map(([name, icon, color, type, id]) => ({
            kind: "gem" as const,
            title: name,
            sub: ts.gemTypes[type as keyof typeof ts.gemTypes] ?? type,
            href: path(`/database/gems#${id}`),
            gem: { name, icon, color },
          })),
          ...c.items.map(([name, cls, icon, unique, id]) => ({
            kind: unique ? ("unique" as const) : ("base" as const),
            title: name,
            sub: cls,
            href: path(unique ? `/database/uniques#${id}` : `/database/bases/${plain(id)}`),
            icon,
          })),
        ]);
        },
      )
      .catch(() => setCatalog([]));
  }, [open, catalog, path, ts]);

  const results = useMemo(() => {
    const q = fold(query.trim());
    const pool: Result[] = [...entries, ...(catalog ?? [])];
    if (!q) return pool.filter((r) => r.kind === "page" || r.kind === "guide").slice(0, 12);
    const scored = pool.map((r) => ({ r, s: score(r, q) })).filter((x) => x.s > 0);
    scored.sort((a, b) => b.s - a.s || KIND_ORDER.indexOf(a.r.kind) - KIND_ORDER.indexOf(b.r.kind) || a.r.title.length - b.r.title.length);
    // At most 6 per kind so one kind (1,000 gems) cannot crowd out the others.
    const perKind = new Map<string, number>();
    return scored
      .filter(({ r }) => {
        const n = perKind.get(r.kind) ?? 0;
        perKind.set(r.kind, n + 1);
        return n < 6;
      })
      .map((x) => x.r)
      .sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind))
      .slice(0, 30);
  }, [query, entries, catalog]);

  const go = (r: Result | undefined) => {
    if (!r) return;
    setOpen(false);
    setQuery("");
    if (new URL(r.href, location.href).pathname !== location.pathname) startNavProgress();
    router.push(r.href);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") go(results[active]);
  };
  useEffect(() => {
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        className="flex items-center gap-2 rounded-lg bg-surface-2 p-2.5 text-sm text-muted hover:text-ink lg:w-56 lg:px-3 lg:py-2"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="sr-only text-left lg:not-sr-only lg:flex-1">{ts.open}</span>
        <kbd aria-hidden className="hidden font-sans text-xs text-faint xl:inline">Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label={ts.open}
        onClose={() => setOpen(false)}
        onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        className="mx-auto mt-[12vh] w-[min(100%-2rem,36rem)] overflow-hidden rounded-xl border border-line-strong bg-surface p-0 text-ink shadow-2xl shadow-black/70 backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        {open && (
          <>
            <div className="flex items-center gap-3 border-b border-line px-4 focus-within:border-accent">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-faint" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={input}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                placeholder={ts.placeholder}
                role="combobox"
                aria-label={ts.open}
                aria-autocomplete="list"
                aria-expanded={results.length > 0}
                aria-controls="search-results"
                aria-activedescendant={results[active] ? `search-${active}` : undefined}
                className="bare h-14 min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-faint"
              />
              <button type="button" onClick={() => setOpen(false)} className="rounded border border-line px-2 py-1 text-xs text-muted hover:text-ink">
                {t.build.play.close}
              </button>
            </div>
            <ul id="search-results" ref={list} tabIndex={-1} role="listbox" aria-label={ts.open} className="max-h-[60vh] overflow-y-auto p-2">
              {query && !catalog && <li role="presentation" className="px-3 py-2 text-xs text-faint">{ts.loading}</li>}
              {results.length === 0 && query && catalog && <li role="presentation" className="px-3 py-6 text-center text-sm text-faint">{ts.none}</li>}
              {results.map((r, i) => {
                const header = i === 0 || results[i - 1].kind !== r.kind;
                return (
                  <li key={`${r.kind}-${r.href}-${r.title}`} role="presentation">
                    {header && <p aria-hidden className="px-3 pb-1 pt-2 text-xs font-semibold text-faint">{ts.kinds[r.kind]}</p>}
                    <button
                      type="button"
                      id={`search-${i}`}
                      data-index={i}
                      role="option"
                      tabIndex={-1}
                      aria-selected={i === active}
                      onMouseMove={() => setActive(i)}
                      onClick={() => go(r)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left ${i === active ? "bg-surface-2" : ""}`}
                    >
                      {r.gem ? (
                        <GemIcon gem={r.gem} size={28} />
                      ) : r.icon ? (
                        <img src={r.icon} alt="" width={28} height={28} loading="lazy" className="h-7 w-7 rounded-full object-contain" />
                      ) : (
                        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-xs text-accent">
                          {r.kind === "guide" ? "§" : "›"}
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className={`block truncate text-sm ${r.kind === "unique" ? "text-unique" : i === active ? "text-accent" : "text-ink"}`}>
                          {r.title}
                          <span className="sr-only">, {ts.kinds[r.kind]}, </span>
                        </span>
                        {r.sub && <span className="block truncate text-xs text-faint">{r.sub}</span>}
                      </span>
                      {i === active && <span aria-hidden className="text-xs text-faint">↵</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
            <p role="status" className="sr-only">
              {query && catalog ? (results.length ? fmt(t.common.results, { n: results.length }) : ts.none) : ""}
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
