import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/i18n";
import { alternates, pageI18n, resolveLang } from "@/i18n/server";
import { bases, classes, gems, uniques } from "@/lib/data";
import { currencies } from "@/lib/currency";
import { DB_SECTIONS } from "@/lib/nav";
import { DbHeading } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/database">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang);
  return { title: t.database.title, description: t.database.indexMeta, alternates: alternates("/database", lang) };
}

export default async function DatabasePage({ params }: PageProps<"/[lang]/database">) {
  const { t, path } = await pageI18n(params);
  const counts: Record<string, number> = {
    "/database/gems": gems.length,
    "/database/uniques": uniques.length,
    "/database/bases": bases.length,
    "/database/ascendancies": classes.reduce((n, c) => n + c.ascendancies.length, 0),
    "/database/currency": currencies.length,
  };
  return (
    <>
    <div className="mt-6">
      <DbHeading title={t.database.h1.index} sub={t.database.indexMeta} />
    </div>
    <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
      {DB_SECTIONS.map((s) => (
        <Link
          key={s.href}
          href={path(s.href)}
          className="group border-t border-line pt-5"
        >
          <h2 className="font-display text-2xl font-bold group-hover:text-accent">
            {t.database[s.key]} <span className="text-faint">{counts[s.href]}</span>
          </h2>
          <p className="mt-1 text-sm text-muted">{t.database[s.blurb]}</p>
        </Link>
      ))}
    </div>
    </>
  );
}
