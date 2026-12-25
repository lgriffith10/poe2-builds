import Link from "next/link";
import { BeginnerPicks } from "@/components/beginner-picks";
import { ClassWheel } from "@/components/class-wheel";
import { GAME, JsonLd, PUBLISHER } from "@/components/json-ld";
import { ResumeBuild } from "@/components/resume-build";
import { pageI18n } from "@/i18n/server";
import { summarize } from "@/lib/build-summary";
import { getBuilds, tierRank } from "@/lib/builds";
import { classes, tree } from "@/lib/data";
import { getGuides } from "@/lib/guides";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import { TREE_VIEWBOX, treeDots, treeLines } from "@/lib/tree-lines";

/** Half the angle between two classes sharing a start on the tree, in degrees. */
const SHARED_START = 15;

/** Two jobs, in this order: find a build (the class wheel), or go back to the one being played (the resume bar). */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang, t, path } = await pageI18n(params);
  const ranked = getBuilds(lang)
    .filter((b) => !b.legacy)
    .sort(
      (a, b) =>
        tierRank(a, "starter") - tierRank(b, "starter") ||
        Number(b.difficulty === "easy") - Number(a.difficulty === "easy") ||
        a.title.localeCompare(b.title),
    );
  const builds = ranked.map(summarize);
  const routes = Object.fromEntries(
    ranked.map((b) => {
      const nodes = new Set(b.planner.nodes);
      return [b.slug, { lines: treeLines(nodes), dots: treeDots(true, nodes) }];
    }),
  );
  // Clockwise around the passive tree, from the classes starting at its top.
  const turn = (c: (typeof classes)[number]) => (Math.round((Math.atan2(tree.nodes[c.start].x, -tree.nodes[c.start].y) * 180) / Math.PI) + 370) % 360;
  const sorted = [...classes].sort((a, b) => turn(a) - turn(b));
  const wheel = sorted.map((c) => {
    const same = sorted.filter((o) => o.start === c.start);
    const shift = (same.indexOf(c) * 2 - (same.length - 1)) * SHARED_START;
    return { name: c.name, angle: ((turn(c) - 10 + shift) * Math.PI) / 180 };
  });
  const guides = getGuides(lang);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: absoluteUrl(path("/")),
            description: t.meta.siteDescription,
            inLanguage: lang,
            about: GAME,
            publisher: PUBLISHER,
          },
          { "@context": "https://schema.org", ...PUBLISHER },
        ]}
      />
      <ResumeBuild />
      <ClassWheel classes={wheel} builds={builds} routes={routes} viewBox={TREE_VIEWBOX} />

      {/* Latest patch: remove a few weeks after the release. */}
      <section className="relative bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-3 px-4 py-5">
          <div className="min-w-0 flex-1 basis-80">
            <h2 className="font-display text-xl font-bold">{t.release.homeTitle}</h2>
            <p className="mt-1 text-muted">{t.release.homeText}</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-accent">
            <Link href={path("/release")} className="underline-offset-4 hover:underline">
              {t.home.patchLink}
            </Link>
            <Link href={path("/league-start")} className="underline-offset-4 hover:underline">
              {t.home.checklist}
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 pt-14">
        <BeginnerPicks lang={lang} />

        <section>
          <h2 className="font-display text-2xl font-bold">{t.home.guidesTitle}</h2>
          <ul className="mt-4 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={path(`/guides/${g.slug}`)} className="group block">
                  <span className="text-lg font-semibold group-hover:text-accent">{g.title}</span>
                  <span className="mt-0.5 line-clamp-3 block max-w-[65ch] text-sm text-muted">{g.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
