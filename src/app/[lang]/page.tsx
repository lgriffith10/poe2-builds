import Link from "next/link";
import type { ReactNode } from "react";
import { BeginnerPicks } from "@/components/beginner-picks";
import { ReleaseCountdown } from "@/components/release-countdown";
import { RELEASE, releaseMoment } from "@/lib/release";
import { BuildCard } from "@/components/build-card";
import { GAME, JsonLd, PUBLISHER } from "@/components/json-ld";
import { ClassEmblem, GemIcon, TierBadge } from "@/components/ui";
import { fmt } from "@/i18n";
import { pageI18n } from "@/i18n/server";
import { summarize, type BuildSummary } from "@/lib/build-summary";
import { getBuilds, tierRank } from "@/lib/builds";
import { classStyle } from "@/lib/classes";
import { classes, gems, getGem, meta } from "@/lib/data";
import { getGuides } from "@/lib/guides";
import { ladder } from "@/lib/ladder";
import { NAV } from "@/lib/nav";
import { NavIcon } from "@/components/nav-icons";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import { TIER_CATEGORIES } from "@/lib/types";

/** Line icons for the tool tiles, drawn in the same style as the logo. */

/** Section heading: ornamented title, subtitle and an optional "see all" link. */
function Section({ title, sub, more, children }: { title: string; sub?: string; more?: { href: string; label: string }; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="poe-heading font-display text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
          {sub && <p className="mt-1.5 text-sm text-muted">{sub}</p>}
        </div>
        {more && (
          <Link href={more.href} className="text-sm font-medium text-gold hover:text-[#e2b964]">
            {more.label} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Divider() {
  return (
    <div className="poe-divider mx-auto max-w-7xl px-4" aria-hidden>
      <span />
    </div>
  );
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang, t, path } = await pageI18n(params);
  const locale = lang === "fr" ? "fr-FR" : "en-US";
  const num = (n: number) => n.toLocaleString(locale);

  const all = getBuilds(lang);
  const builds = all.map(summarize);
  const bySlug = new Map(builds.map((b) => [b.slug, b]));
  const guides = getGuides(lang);

  const featured = bySlug.get((all.find((b) => b.tiers.starter && !b.sample) ?? all[0]).slug)!;
  const best = TIER_CATEGORIES.map((category) => ({
    category,
    builds: all
      .filter((b) => b.tiers[category])
      .sort((a, b) => tierRank(a, category) - tierRank(b, category) || a.title.localeCompare(b.title))
      .slice(0, 5)
      .map((b) => bySlug.get(b.slug)!),
  }));
  const recent = [...builds].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 3);

  const classOf = (asc: string) => classes.find((c) => c.ascendancies.some((a) => a.name === asc))?.name ?? asc;
  const topAsc = [...ladder.ascendancies].sort((a, b) => b.count - a.count).slice(0, 6);
  const topSkills = ladder.skills.slice(0, 10).flatMap((s) => {
    const g = getGem(s.name);
    return g ? [{ ...s, gem: g }] : [];
  });

  const stats = [
    { value: num(builds.length), label: t.home.stats.builds },
    { value: num(guides.length), label: t.home.stats.guides },
    { value: num(ladder.total), label: t.home.stats.ladder },
    { value: num(gems.length), label: t.home.stats.gems },
  ];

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

      {/* Hero */}
      <section className="poe-hero relative overflow-hidden border-b border-line">
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:py-16 lg:grid-cols-[1fr_26rem] lg:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold sm:text-sm">
              {fmt(t.home.kicker, { league: ladder.league, v: meta.treeVersion })}
            </p>
            <h1 className="poe-title mt-3 font-display text-4xl font-bold leading-tight tracking-wide sm:text-6xl">
              {t.home.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">{t.home.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={path("/builds")} className="poe-button">
                {t.home.browseBuilds}
              </Link>
              <Link
                href={path("/tier-list")}
                className="rounded-md border border-line-strong bg-surface/60 px-5 py-2.5 text-sm font-semibold hover:border-gold-soft hover:text-gold"
              >
                {t.home.viewTierList}
              </Link>
              <Link
                href={path("/planner")}
                className="rounded-md border border-line-strong bg-surface/60 px-5 py-2.5 text-sm font-semibold hover:border-gold-soft hover:text-gold"
              >
                {t.home.openPlanner}
              </Link>
            </div>
            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="border-l border-gold-soft/50 pl-3">
                  <dd className="font-display text-2xl font-bold text-gold">{s.value}</dd>
                  <dt className="text-xs text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <FeaturedBuild
            build={featured}
            label={t.home.featured}
            cta={t.home.readGuide}
            href={path(`/builds/${featured.slug}`)}
            tierLabels={t.categories}
          />
        </div>
      </section>

      {/* 1.0 launch (the countdown turns into "Out now" on the day): remove a few weeks after the release. */}
      {(
        <section className="mx-auto max-w-7xl px-4 pt-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-gold-soft/60 bg-gold/5 px-5 py-4">
            <ReleaseCountdown at={releaseMoment().toISOString()} exact={!!RELEASE.launchAt} className="font-display text-2xl font-bold text-gold" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{t.release.homeTitle}</p>
              <p className="text-sm text-muted">{t.release.homeText}</p>
            </div>
            <div className="flex flex-wrap gap-2 text-sm">
              <Link href={path("/league-start")} className="poe-button">
                {t.leagueStart.title}
              </Link>
              <Link href={path("/release")} className="rounded-md border border-line-strong px-4 py-2 font-semibold hover:border-gold-soft hover:text-gold">
                {t.release.bannerLink}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Builds for new players, right under the hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:pt-12">
        <BeginnerPicks lang={lang} />
      </section>

      {/* Tools */}
      <Section title={t.home.toolsTitle} sub={t.home.toolsSub}>
        <Link
          href={path("/items")}
          className="group mb-4 grid items-center gap-5 rounded-2xl border border-gold-soft/60 bg-gradient-to-br from-gold/10 via-surface to-surface p-5 transition hover:border-gold sm:grid-cols-[1fr_minmax(0,18rem)] sm:p-6"
        >
          <span className="min-w-0">
            <span className="inline-block rounded-full bg-gold/15 px-2 py-0.5 text-xs font-semibold text-gold">{t.home.itemsFeature.tag}</span>
            <span className="mt-2 block font-display text-2xl font-semibold group-hover:text-gold">{t.home.itemsFeature.title}</span>
            <span className="mt-1 block text-sm text-muted">{t.home.itemsFeature.text}</span>
            <span className="mt-3 inline-block rounded-lg border border-gold-soft px-3 py-1.5 text-sm text-gold group-hover:bg-gold/10">
              {t.home.itemsFeature.cta} →
            </span>
          </span>
          <span aria-hidden className="block rounded-xl border border-line bg-surface-2/60 p-4">
            <span className="flex justify-between text-xs">
              <span className="text-[#6fb6f0]">A</span>
              <span className="text-[#e8a85a]">B</span>
            </span>
            <span className="mt-1 flex h-6 overflow-hidden rounded-md text-[11px] font-semibold text-bg">
              <span className="flex w-[42%] items-center justify-center bg-[#6fb6f0]">42 %</span>
              <span className="flex w-[58%] items-center justify-center bg-[#e8a85a]">58 %</span>
            </span>
            {[
              [70, 30],
              [35, 65],
              [55, 45],
            ].map(([a, b], i) => (
              <span key={i} className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-line">
                <span className="bg-[#6fb6f0]" style={{ width: `${a}%` }} />
                <span className="bg-[#e8a85a]" style={{ width: `${b}%` }} />
              </span>
            ))}
          </span>
        </Link>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={path(n.href)}
              className="group flex items-start gap-4 rounded-lg border border-line bg-surface p-4 transition hover:border-gold-soft hover:bg-surface-2"
            >
              <span className="poe-icon-frame">
                <NavIcon name={n.key} className="h-6 w-6" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-semibold group-hover:text-gold">{t.nav[n.key]}</span>
                <span className="mt-0.5 block text-sm text-muted">{t.home.tools[n.key]}</span>
              </span>
            </Link>
          ))}
        </div>
        <Link
          href={path("/guides/leveling-and-gearing")}
          className="mt-4 flex items-center gap-3 rounded-lg border border-gold-soft/60 bg-gold/5 px-4 py-3 text-sm hover:bg-gold/10"
        >
          <span className="font-display text-lg text-gold">?</span>
          <span>
            <span className="font-semibold text-ink">{t.home.beginnerTitle}</span>{" "}
            <span className="text-muted">{t.home.beginnerText}</span>
          </span>
        </Link>
      </Section>

      <Divider />

      {/* Best builds per tier list category */}
      <Section title={t.home.bestTitle} sub={t.home.bestSub} more={{ href: path("/tier-list"), label: t.home.seeTierList }}>
        <div className="grid gap-4 lg:grid-cols-3">
          {best.map(({ category, builds: list }) => (
            <div key={category} className="poe-panel">
              <Link
                href={path(category === "starter" ? "/tier-list" : `/tier-list/${category}`)}
                className="flex items-center justify-between border-b border-line px-4 py-3 font-display text-lg font-semibold text-gold hover:text-[#e2b964]"
              >
                {t.categories[category]}
                <span className="text-sm text-muted">→</span>
              </Link>
              <ol>
                {list.map((b, i) => (
                  <li key={b.slug} className="border-b border-line/60 last:border-0">
                    <Link href={path(`/builds/${b.slug}`)} className="group flex items-center gap-3 px-4 py-2.5 hover:bg-surface-2">
                      <span className="w-4 text-right font-display text-sm text-faint">{i + 1}</span>
                      <ClassEmblem name={b.className} size={34} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold group-hover:text-gold">{b.title}</span>
                        <span className="block truncate text-xs text-muted">{b.ascendancy}</span>
                      </span>
                      <TierBadge tier={b.tiers[category]!} size="sm" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      <Divider />

      {/* Ladder meta */}
      <Section
        title={t.home.metaTitle}
        sub={fmt(t.home.metaSub, { n: num(ladder.total), league: ladder.league, date: ladder.fetchedAt })}
        more={{ href: path("/meta"), label: t.home.seeMeta }}
      >
        <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
          <div className="poe-panel p-5">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{t.home.topAscendancies}</h3>
            <ul className="space-y-3">
              {topAsc.map((a) => {
                const cls = classOf(a.name);
                const share = a.count / ladder.total;
                const { color } = classStyle(cls);
                return (
                  <li key={a.name} className="flex items-center gap-3">
                    <ClassEmblem name={cls} size={30} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2 text-sm">
                        <span className="truncate font-medium">{a.name}</span>
                        <span className="shrink-0 tabular-nums text-muted">{(share * 100).toFixed(1)} %</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${(share / (topAsc[0].count / ladder.total)) * 100}%`, background: `linear-gradient(90deg, ${color}aa, ${color})` }}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="poe-panel p-5">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{t.home.topSkills}</h3>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {topSkills.map((s) => (
                <li key={s.name} className="flex items-center gap-2.5">
                  <GemIcon gem={s.gem} size={32} />
                  <span className="min-w-0 flex-1 truncate text-sm">{s.gem.name}</span>
                  <span className="shrink-0 text-xs tabular-nums text-muted">{((s.count / ladder.total) * 100).toFixed(0)} %</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Divider />

      {/* Classes */}
      <Section title={t.home.classesTitle} sub={t.home.classesSub} more={{ href: path("/builds"), label: t.home.seeAll }}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {classes.map((c) => {
            const { color } = classStyle(c.name);
            const n = builds.filter((b) => b.className === c.name).length;
            return (
              <Link
                key={c.name}
                href={`${path("/builds")}?class=${encodeURIComponent(c.name)}`}
                className="group relative overflow-hidden rounded-lg border border-line bg-surface p-4 text-center transition hover:border-line-strong"
                style={{ backgroundImage: `radial-gradient(120% 80% at 50% 0%, ${color}22, transparent 70%)` }}
              >
                <span className="flex justify-center">
                  <ClassEmblem name={c.name} size={56} />
                </span>
                <span className="mt-3 block font-display text-lg font-semibold group-hover:text-gold">{c.name}</span>
                <span className="mt-0.5 block truncate text-xs text-muted">
                  {c.ascendancies.map((a) => a.name).join(" · ")}
                </span>
                <span className="mt-2 block text-xs font-medium" style={{ color }}>
                  {fmt(t.home.buildCount, { n })}
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      <Divider />

      {/* Guides */}
      <Section title={t.home.guidesTitle} sub={t.home.guidesSub} more={{ href: path("/guides"), label: t.home.seeGuides }}>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => (
            <Link
              key={g.slug}
              href={path(`/guides/${g.slug}`)}
              className={`group rounded-lg border bg-surface p-5 transition hover:bg-surface-2 ${
                i === 0 ? "border-gold-soft/70 lg:row-span-2" : "border-line hover:border-line-strong"
              }`}
            >
              <span className="font-display text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className={`mt-1 font-display font-semibold group-hover:text-gold ${i === 0 ? "text-2xl" : "text-lg"}`}>{g.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted">{g.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Divider />

      {/* Recently updated */}
      <Section title={t.home.recentTitle} more={{ href: path("/builds"), label: t.home.seeAll }}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((b) => (
            <BuildCard key={b.slug} build={b} />
          ))}
        </div>
      </Section>
    </>
  );
}

/** Large card in the hero: the best league starter, framed like an in-game panel. */
function FeaturedBuild({
  build,
  label,
  cta,
  href,
  tierLabels,
}: {
  build: BuildSummary;
  label: string;
  cta: string;
  href: string;
  tierLabels: Record<(typeof TIER_CATEGORIES)[number], string>;
}) {
  const { color } = classStyle(build.className);
  return (
    <Link href={href} className="poe-frame group block p-6">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gold">{label}</p>
      <div className="mt-5 flex flex-col items-center text-center">
        <span className="rounded-full p-1" style={{ boxShadow: `0 0 40px ${color}55` }}>
          <ClassEmblem name={build.className} size={84} />
        </span>
        <h2 className="mt-4 font-display text-2xl font-bold group-hover:text-gold">{build.title}</h2>
        <p className="text-sm text-muted">
          {build.ascendancy} · {build.className}
        </p>
      </div>
      <div className="mt-5 flex justify-center gap-4">
        {TIER_CATEGORIES.map((c) =>
          build.ratings[c] ? (
            <div key={c} className="flex flex-col items-center gap-1">
              <TierBadge tier={build.ratings[c].tier} estimated={build.ratings[c].estimated} />
              <span className="text-[11px] text-muted">{tierLabels[c]}</span>
            </div>
          ) : null,
        )}
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-1.5">
        {build.skills.slice(0, 6).map((s) => (
          <GemIcon key={s.name} gem={s} size={36} />
        ))}
      </div>
      <p className="mt-4 line-clamp-3 text-center text-sm text-muted">{build.summary}</p>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <span className="truncate text-xs text-muted">
          {build.damage} · {build.playstyle}
        </span>
        <span className="text-sm font-semibold text-gold">{cta} →</span>
      </div>
    </Link>
  );
}
