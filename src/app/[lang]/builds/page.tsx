import type { Metadata } from "next";
import { BuildsBrowser } from "@/components/builds-browser";
import { getDictionary } from "@/i18n";
import { alternates, pageI18n, resolveLang } from "@/i18n/server";
import { summarize } from "@/lib/build-summary";
import { getBuilds } from "@/lib/builds";
import { classes } from "@/lib/data";

export async function generateMetadata({ params }: PageProps<"/[lang]/builds">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang);
  return { title: t.buildsPage.title, description: t.buildsPage.intro, alternates: alternates("/builds", lang) };
}

export default async function BuildsPage({ params }: PageProps<"/[lang]/builds">) {
  const { lang, t } = await pageI18n(params);
  const builds = getBuilds(lang).map(summarize);
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-8 sm:pt-10">
        <div className="mb-6 gap-x-12 lg:flex lg:items-end lg:justify-between">
          <h1 className="shrink-0 font-display text-3xl font-bold leading-none sm:text-5xl">{t.buildsPage.title}</h1>
          <p className="mt-3 max-w-[72ch] text-pretty text-muted lg:mt-0">{t.buildsPage.intro}</p>
        </div>
        <BuildsBrowser builds={builds} classes={classes.map((c) => c.name)} />
      </div>
    </>
  );
}
