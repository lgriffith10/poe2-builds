import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { DemandMeters } from "@/components/demand-meters";
import { PageHeader, Portrait } from "@/components/ui";
import { getDictionary } from "@/i18n";
import { alternates, pageI18n, resolveLang } from "@/i18n/server";
import { MECHANIC_INFO, mechanicHref } from "@/lib/farming";
import { getMechanics, mechanicTierList } from "@/lib/mechanics";

export async function generateMetadata({ params }: PageProps<"/[lang]/farming">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang);
  return { title: t.farmingPages.title, description: t.farmingPages.intro, alternates: alternates("/farming", lang) };
}

export default async function FarmingPage({ params }: PageProps<"/[lang]/farming">) {
  const { lang, t, path } = await pageI18n(params);
  const tr = t.farmingPages;
  const mechanics = getMechanics(lang);
  return (
    <>
      <PageHeader title={tr.title} sub={tr.intro}>
        <p className="mt-3 text-sm text-muted">
          {tr.general}{" "}
          <Link href={path("/guides/farming-and-currency")} className="text-accent underline underline-offset-4 hover:no-underline">
            {tr.generalLink}
          </Link>
        </p>
        <Link href={path("/farming/planner")} className="button mt-5">
          {t.atlasPlanner.title}
        </Link>
      </PageHeader>
      <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-10 px-4 py-8 md:grid-cols-2">
        {mechanics.map((m) => {
          const top = mechanicTierList(m.id, lang).filter((e) => e.tier === "S").slice(0, 3);
          return (
            <div key={m.id} style={{ "--accent": MECHANIC_INFO[m.id].color } as CSSProperties} className="group relative border-t border-line pt-5">
              <h2 className="font-display text-2xl font-bold">
                <Link href={path(mechanicHref(m.id))} className="text-accent underline-offset-4 after:absolute after:inset-0 group-hover:underline">
                  {m.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-[60ch] text-muted">{m.summary}</p>
              <DemandMeters demands={m.demands} labels={tr.demand} levels={tr.demandLevel} compact />
              {top.length > 0 && (
                <div className="mt-4 flex items-center gap-3">
                  <span className="flex shrink-0">
                    {top.map((e) => (
                      <Portrait key={e.build.slug} name={e.build.ascendancy} size={44} />
                    ))}
                  </span>
                  <p className="text-sm">
                    <span className="text-muted">{tr.topBuilds}</span> {top.map((e) => e.build.title).join(", ")}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
