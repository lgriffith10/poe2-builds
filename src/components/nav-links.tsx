"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { LOCALE_COOKIE, LOCALE_NAMES, LOCALES, localePath, stripLocale, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { LogoMark } from "./logo-mark";
import { useLastBuild } from "@/lib/last-build";
import { NAV_MAIN, navGroups } from "@/lib/nav";

function Logo({ href }: { href: string }) {
  return (
    <Link href={href} className="flex shrink-0 items-center gap-2 font-display text-xl font-bold leading-none">
      <LogoMark size={32} className="shrink-0" />
      {/* Very narrow screens, or a page zoomed in to 400%: the mark alone, so the menu button stays on screen. */}
      <span className="max-[359px]:sr-only">Exile Codex</span>
    </Link>
  );
}

/** Links to the current page in the other languages; remembers the choice in a cookie. */
function LanguageSwitch({ current, page }: { current: Locale; page: string }) {
  const { t } = useI18n();
  return (
    <div role="group" className="flex items-center gap-1 text-xs" aria-label={t.nav.language}>
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={localePath(l, page)}
          hrefLang={l}
          lang={l}
          aria-current={l === current ? "true" : undefined}
          title={LOCALE_NAMES[l]}
          onClick={(e) => {
            document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
            // Keep state stored in the hash (planner builds, shared characters) when switching language.
            if (window.location.hash) {
              e.preventDefault();
              window.location.assign(localePath(l, page) + window.location.hash);
            }
          }}
          className={`flex h-8 min-w-8 items-center justify-center rounded px-1.5 uppercase ${l === current ? "bg-surface-2 text-accent" : "text-muted hover:text-ink"}`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}

/** Navigation with the active link highlighted (reads the URL, so it renders inside Suspense). */
export function NavLinks({ slot }: { slot?: ReactNode }) {
  return <NavBar pathname={stripLocale(usePathname())} slot={slot} />;
}

/** Back to the last build opened in the in-game view, from any page. */
function Resume({ onClick }: { onClick?: () => void }) {
  const { t, fmt, path } = useI18n();
  const last = useLastBuild();
  if (!last) return null;
  return (
    // A plain link: the view opens from the #play hash, also when the build's page is already open.
    <a
      href={path(`/builds/${last.slug}`) + "#play"}
      onClick={onClick}
      title={fmt(t.nav.resume, { title: last.title })}
      className="flex min-w-0 max-w-64 items-center gap-2 rounded-lg bg-surface-2 px-3 py-2 text-sm font-semibold text-accent hover:bg-line"
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" aria-hidden>
        <path d="M2.5 1v10l8-5z" fill="currentColor" />
      </svg>
      <span className="truncate">{last.title}</span>
    </a>
  );
}

/** `slot`: extra controls shown before the language switch (the search field). */
export function NavBar({ pathname, slot }: { pathname: string | null; slot?: ReactNode }) {
  const { t, lang, path } = useI18n();
  const groups = navGroups(t);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  // The button that opened the menu (wide or narrow screens): Escape gives it the focus back.
  const opener = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    opener.current = e.currentTarget;
    setOpen((o) => !o);
  };
  const active = (href: string) => pathname !== null && (pathname === href || pathname.startsWith(href + "/"));
  // "/farming/planner" also starts with "/farming": the longest match is the current page.
  const current = groups
    .flatMap((g) => g.links)
    .filter((l) => active(l.href))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
  const close = () => setOpen(false);

  // Escape and clicks outside close the menu.
  useEffect(() => {
    if (!open) return;
    // The menu comes after the other header controls in the page: start in it, not on them.
    menu.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      opener.current?.focus();
    };
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const main = (className: string) =>
    NAV_MAIN.map((n) => (
      <Link
        key={n.href}
        href={path(n.href)}
        onClick={close}
        aria-current={active(n.href) ? "page" : undefined}
        className={`${className} ${active(n.href) ? "text-accent" : "text-ink hover:text-accent"}`}
      >
        {t.nav[n.key]}
      </Link>
    ));

  return (
    <div
      ref={root}
      className="flex min-w-0 flex-1 items-center gap-2 sm:gap-5"
      // Tabbing out of the header closes the menu, so it never covers the element that has the focus.
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Logo href={path("/")} />
      <nav className="flex min-w-0 items-center" aria-label={t.nav.main}>
        <div className="hidden items-center md:flex">{main("whitespace-nowrap px-3 py-2 text-[0.95rem] font-medium")}</div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={toggle}
          className={`hidden items-center gap-1.5 whitespace-nowrap px-3 py-2 text-[0.95rem] font-medium md:flex ${
            open || current ? "text-accent" : "text-ink hover:text-accent"
          }`}
        >
          {t.nav.more}
          <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden>
            <path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
      <div className="ml-auto flex min-w-0 items-center gap-2">
        <div className="hidden min-w-0 lg:block">
          <Resume />
        </div>
        {slot}
        <LanguageSwitch current={lang} page={pathname ?? "/"} />
        <button
          type="button"
          className="-mr-2 p-2.5 text-ink md:hidden"
          aria-label={t.nav.toggleMenu}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={toggle}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav
          id="site-menu"
          ref={menu}
          tabIndex={-1}
          aria-label={t.nav.more}
          className="outline-none absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line-strong bg-surface shadow-2xl shadow-black/40"
        >
          <div className="mx-auto max-w-7xl px-4 py-6">
            <div className="mb-6 space-y-4 lg:hidden">
              <div className="flex">
                <Resume onClick={close} />
              </div>
              <div className="grid md:hidden">{main("py-2 text-lg font-semibold")}</div>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-4">
              {groups.map((g) => (
                <div key={g.key}>
                  <p id={`menu-${g.key}`} className="mb-1 font-display text-xl font-bold">{g.label}</p>
                  <ul aria-labelledby={`menu-${g.key}`}>
                  {g.links.map((l) => (
                    <li key={l.href}>
                    <Link
                      href={path(l.href)}
                      onClick={close}
                      aria-current={current === l.href ? "page" : undefined}
                      className={`block py-1.5 text-[0.95rem] ${current === l.href ? "text-accent" : "text-muted hover:text-accent"}`}
                    >
                      {l.label}
                    </Link>
                    </li>
                  ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
