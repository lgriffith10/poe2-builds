import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { BuildTabs } from "@/components/build-tabs";
import { MechanicMaster } from "@/components/mechanic-master";
import { MechanicTierBoard } from "@/components/mechanic-tier-board";
import { LootPrice, LootTierBoard } from "@/components/loot-tier-board";
import { TabletCombos } from "@/components/tablet-combos";
import { TipScope } from "@/components/ref-tooltips";
import { DemandMeters } from "@/components/demand-meters";
import { articleLd, breadcrumbLd, JsonLd } from "@/components/json-ld";
import { fmt, getDictionary } from "@/i18n";
import { alternates, pageI18n, resolveLang } from "@/i18n/server";
import { atlasShape } from "@/lib/atlas-tree";
import { MECHANICS, MECHANIC_INFO, mechanicHref } from "@/lib/farming";
import { getMechanics, isMechanic, mechanicLoot, mechanicTierList } from "@/lib/mechanics";
import { SITE_NAME } from "@/lib/site";
import { hasTablets } from "@/lib/tablets";

export function generateStaticParams() {
  return MECHANICS.map((id) => ({ mechanic: MECHANIC_INFO[id].slug }));
}

// Every mechanic page is prerendered (generateStaticParams), so a navigation only waits for its static payload:
// no loading shell is needed, and the dev "instant navigation" check is turned off for this route.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/farming/[mechanic]">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const { mechanic } = await params;
  if (!isMechanic(mechanic)) return {};
  const m = getMechanics(lang).find((x) => x.id === mechanic)!;
  const t = getDictionary(lang);
  return {
    title: `${m.title} · ${t.farmingPages.title}`,
    description: m.summary,
    alternates: alternates(mechanicHref(mechanic), lang),
    openGraph: { title: m.title, description: m.summary, type: "article", siteName: SITE_NAME, locale: t.meta.ogLocale },
  };
}

export default async function MechanicPage({ params }: PageProps<"/[lang]/farming/[mechanic]">) {
  const { lang, t, path } = await pageI18n(params);
  const { mechanic } = await params;
  if (!isMechanic(mechanic)) notFound();
  const all = getMechanics(lang);
  const m = all.find((x) => x.id === mechanic)!;
  const tr = t.farmingPages;
  const { color, atlas } = MECHANIC_INFO[mechanic];
  const entries = mechanicTierList(mechanic, lang).map(({ build, tier, reasons }) => ({ build, tier, reasons }));
  const loot = mechanicLoot(mechanic, lang);
  const flagship = loot?.entries.filter((e) => e.liquid).slice(0, 3) ?? [];
  const tabs = [
    { id: "how", text: tr.tabs.how },
    { id: "loot", text: tr.tabs.loot },
    { id: "strategy", text: atlas ? tr.tabs.strategyAtlas : tr.tabs.strategy },
    ...(hasTablets(mechanic) ? [{ id: "tablets", text: tr.tabs.tablets }, { id: "master", text: tr.tabs.master }] : []),
    { id: "builds", text: tr.tabs.builds },
  ];
  const facts = [
    [tr.hub, m.hub],
    [tr.pinnacle, m.pinnacle],
    [tr.rewards, m.rewards.join(", ")],
  ];

  return (
    <article style={{ "--accent": color } as CSSProperties} className="mx-auto max-w-7xl px-4 pt-6">
      <JsonLd
        data={[
          articleLd({ url: path(mechanicHref(m.id)), title: m.title, description: m.summary, lang, updated: m.updated }),
          breadcrumbLd([
            [tr.title, path("/farming")],
            [m.title, path(mechanicHref(m.id))],
          ]),
        ]}
      />
      <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm" aria-label={tr.title}>
        <Link href={path("/farming")} className="py-1 text-muted hover:text-ink">
          {tr.all}
        </Link>
        {all.map((x) => (
          <Link
            key={x.id}
            href={path(mechanicHref(x.id))}
            style={{ "--accent": MECHANIC_INFO[x.id].color } as CSSProperties}
            aria-current={x.id === m.id ? "page" : undefined}
            className={`py-1 ${x.id === m.id ? "font-semibold text-accent" : "text-muted hover:text-accent"}`}
          >
            {x.title}
          </Link>
        ))}
      </nav>

      <header className="grid gap-x-12 gap-y-8 py-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:py-10">
        <div>
          <h1 className="max-w-[16ch] font-display text-4xl font-bold leading-none text-accent sm:text-6xl">{m.title}</h1>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed">{m.summary}</p>
        </div>
        {flagship.length > 0 && (
          <div className="flex items-center gap-10">
            <div className="lg:w-64">
              <h2 className="text-sm text-muted">{tr.flagship}</h2>
              <ul className="mt-3 space-y-2">
                {flagship.map((e) => (
                  <li key={e.name} className="flex items-center gap-4">
                    {e.icon && <img src={e.icon} alt="" width={60} height={60} className="h-[60px] w-[60px] shrink-0 object-contain" />}
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug">
                        {e.href ? (
                          <Link href={path(e.href)} className="underline-offset-4 hover:text-accent hover:underline">
                            {e.name}
                          </Link>
                        ) : (
                          e.name
                        )}
                      </span>
                      <span className="flex items-center gap-1 text-lg text-accent">
                        <LootPrice price={e.price} />
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <a href="#loot-prices" className="mt-3 inline-block text-sm text-accent underline-offset-4 hover:underline">
                {tr.allPrices}
              </a>
            </div>
            {atlas && <AtlasShape tree={atlas} />}
          </div>
        )}
      </header>

      <TipScope>
        <BuildTabs tabs={tabs} label={m.title}>
          <Panel id="how">
            <div className="gap-x-16 lg:grid lg:grid-cols-[minmax(0,1fr)_17rem]">
              <Prose html={quietHeading(m.sections.how)} />
              <dl className="mt-10 space-y-5 lg:mt-0">
                {facts.map(([label, text]) => (
                  <div key={label} className="border-t border-line pt-3">
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="mt-1 leading-snug">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Panel>

          <Panel id="loot">
            {loot && (
              <section className="mb-14">
                <h2 id="loot-prices" className="scroll-mt-36 font-display text-2xl font-bold">
                  {fmt(tr.lootTitle, { name: m.title })}
                </h2>
                <p className="mt-2 mb-6 max-w-[70ch] text-muted">{fmt(tr.lootSub, { league: loot.league, date: loot.fetchedAt })}</p>
                <LootTierBoard entries={loot.entries} />
                <p className="mt-3 max-w-[80ch] text-sm text-faint">{tr.lootMethod}</p>
              </section>
            )}
            <Prose html={m.sections.rewards + m.sections.currency} />
          </Panel>

          <Panel id="strategy">
            <Prose html={quietHeading(m.sections.strategy)} />
            {atlas && (
              <Link href={path("/farming/planner")} className="button mt-8">
                {t.atlasPlanner.title}
              </Link>
            )}
          </Panel>

          {hasTablets(mechanic) && (
            <>
              <Panel id="tablets">
                <TabletCombos id={mechanic} lang={lang} />
              </Panel>
              <Panel id="master">
                <MechanicMaster id={mechanic} lang={lang} />
              </Panel>
            </>
          )}

          <Panel id="builds">
            <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
              <Prose html={quietHeading(m.sections.builds)} />
              <div>
                <h2 className="font-semibold">{tr.demands}</h2>
                <DemandMeters demands={m.demands} labels={tr.demand} levels={tr.demandLevel} />
              </div>
            </div>
            <section className="mt-12">
              <h2 id="tier-list" className="scroll-mt-36 font-display text-2xl font-bold">
                {fmt(tr.tierTitle, { name: m.title })}
              </h2>
              <p className="mt-2 mb-6 max-w-[70ch] text-muted">{fmt(tr.tierSub, { name: m.title })}</p>
              <MechanicTierBoard entries={entries} noBuilds={tr.noBuilds} />
              <p className="mt-3 max-w-[80ch] text-sm text-faint">{tr.tierMethod}</p>
            </section>
          </Panel>
        </BuildTabs>
      </TipScope>

      <footer className="mt-16 border-t border-line py-8 text-sm text-muted">
        <p>
          {tr.general}{" "}
          <Link href={path("/guides/farming-and-currency")} className="text-accent underline-offset-4 hover:underline">
            {tr.generalLink}
          </Link>
        </p>
        {m.sources.length > 0 && (
          <>
            <p className="mt-6">
              <span className="font-semibold text-ink">{tr.sources}</span> {tr.sourcesNote}
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
              {m.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener" className="text-accent underline-offset-4 hover:underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-4 text-faint">{fmt(tr.updated, { date: m.updated })}</p>
      </footer>
    </article>
  );
}

function Panel({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} role="tabpanel" aria-labelledby={`tab-${id}`} data-panel={id} className="scroll-mt-32">
      {children}
    </section>
  );
}

const Prose = ({ html }: { html: string }) => <div className="prose-guide build-guide min-w-0" dangerouslySetInnerHTML={{ __html: html }} />;

/** A tab already names its only section: the heading stays for screen readers and links. */
const quietHeading = (html: string) => html.replace("<h2 ", '<h2 class="sr-only" ');

/** The mechanic's own Atlas sub-tree, drawn beside its loot. */
function AtlasShape({ tree }: { tree: string }) {
  const { viewBox, lines, nodes, stroke } = atlasShape(tree);
  return (
    <svg aria-hidden viewBox={viewBox} className="hidden h-72 w-72 shrink-0 text-accent-soft xl:block">
      <path d={lines} fill="none" stroke="currentColor" strokeWidth={stroke} />
      {nodes.map((n) => (
        <circle key={`${n.x} ${n.y}`} cx={n.x} cy={n.y} r={n.r} fill="var(--color-bg)" stroke="currentColor" strokeWidth={stroke} />
      ))}
    </svg>
  );
}
