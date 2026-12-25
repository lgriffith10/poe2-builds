import Link from "next/link";
import { fmt, getDictionary, localePath, type Locale } from "@/i18n";
import { meta } from "@/lib/data";
import { NAV_MAIN, navGroups } from "@/lib/nav";

export function SiteFooter({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.footer;
  return (
    <footer className="mt-20 bg-surface">
      <nav aria-label={dict.nav.overview} className="mx-auto max-w-7xl px-4 pt-10">
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          {NAV_MAIN.map((n) => (
            <Link key={n.href} href={localePath(lang, n.href)} className="hover:text-accent">
              {dict.nav[n.key]}
            </Link>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 text-sm md:grid-cols-4">
          {navGroups(dict).map((g) => (
            <div key={g.key}>
              <p className="mb-1 font-display text-xl font-bold">{g.label}</p>
              {g.links.map((l) => (
                <Link key={l.href} href={localePath(lang, l.href)} className="block py-1 text-muted hover:text-accent">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </nav>
      <div className="mx-auto max-w-7xl px-4 py-8 text-xs leading-relaxed text-faint">
        <p>{t.disclaimer}</p>
        <p className="mt-2">
          {t.dataFrom}{" "}
          <a className="underline hover:text-muted" href="https://github.com/repoe-fork/repoe-fork">
            RePoE
          </a>{" "}
          {t.and}{" "}
          <a className="underline hover:text-muted" href="https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2">
            Path of Building PoE2
          </a>
          . {fmt(t.treeInfo, { version: meta.treeVersion, date: meta.syncedAt.slice(0, 10) })}
        </p>
      </div>
    </footer>
  );
}
