import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TipScope } from "@/components/ref-tooltips";
import { BuildTreeViewer } from "@/components/build-tree-viewer";
import { FavoriteButton } from "@/components/favorite-button";
import { GearInventory } from "@/components/gear-inventory";
import { GearStageProvider } from "@/components/gear-stage";
import { LootFilterPanel } from "@/components/loot-filter-panel";
import { FarmingRanking } from "@/components/farming-ranking";
import { rankMechanics } from "@/lib/farming";
import { StatPriority } from "@/components/stat-priority";
import { statPriority } from "@/lib/stat-priority";
import { filterTargets } from "@/lib/loot-filter";
import { localePath } from "@/i18n/config";
import { absoluteUrl } from "@/lib/site";
import { LevelingTimeline, type TimelinePath } from "@/components/leveling-timeline";
import { PlayView, type PlayGearStage } from "@/components/play-view";
import { BuildTabs } from "@/components/build-tabs";
import { ReleaseBanner } from "@/components/release-banner";
import { isBefore, LATEST_PATCH, RELEASE } from "@/lib/release";
import { buildChanges } from "@/lib/release-builds";
import { artUrl, classStyle } from "@/lib/classes";
import { GemCheck, SkillGroupDone, SkillsChecklist } from "@/components/gem-checklist";
import { supportKey } from "@/lib/gem-checklist";
import { RotationStrip, type RotationGem, type RotationView } from "@/components/rotation-strip";
import { stepFr } from "@/lib/step-labels";
import { GemIcon, Portrait, SectionTitle, TierBadge } from "@/components/ui";
import { gemTip } from "@/lib/tips";
import { getBuild, getBuilds, type GemPriority } from "@/lib/builds";
import { CAMPAIGN_CHOICES, type CampaignChoices } from "@/lib/campaign-rewards";
import { getClass, getGem, tree } from "@/lib/data";
import { inventoryStages } from "@/lib/inventory";
import { skillSources, type SkillSource } from "@/lib/skill-source";
import { ladderPopularity } from "@/lib/ladder";
import { prices } from "@/lib/prices";
import { PriceNote } from "@/components/live-prices";

const pctText = (share: number, lang: string) =>
  new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", { style: "percent", maximumFractionDigits: share >= 0.1 ? 0 : 1 }).format(share);
import { findNodeByName } from "@/lib/tree";
import { createGraph } from "@/lib/tree";
import { TIER_CATEGORIES, type SkillRotation } from "@/lib/types";
import { fmt, getDictionary, type Dictionary } from "@/i18n";
import { alternates, pageI18n, resolveLang } from "@/i18n/server";
import { WEAPON_SET_COLORS } from "@/lib/weapon-sets";
import { SourceChip } from "@/components/skill-source-chip";
import { articleLd, breadcrumbLd, JsonLd } from "@/components/json-ld";
import { SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return getBuilds().map((b) => ({ slug: b.slug }));
}

// Every build page is prerendered (generateStaticParams), so a navigation only waits for its static payload:
// no loading shell is needed, and the dev "instant navigation" check is turned off for this route.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/builds/[slug]">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const { slug } = await params;
  const build = getBuild(slug, lang);
  if (!build) return {};
  const t = getDictionary(lang);
  const title = fmt(t.build.metaTitle, { title: build.title, patch: build.patch || "0.5" });
  const description = fmt(t.meta.buildDescription, { summary: build.summary, patch: build.patch || "0.5" });
  return {
    title,
    description,
    alternates: alternates(`/builds/${slug}`, lang),
    openGraph: {
      title,
      description,
      type: "article",
      modifiedTime: build.updated || undefined,
      siteName: SITE_NAME,
      locale: t.meta.ogLocale,
    },
  };
}

const graph = createGraph(tree);

export default async function BuildPage({ params }: PageProps<"/[lang]/builds/[slug]">) {
  const { lang, t: tr, path } = await pageI18n(params);
  const build = getBuild((await params).slug, lang);
  if (!build) notFound();
  const cls = getClass(build.className)!;

  const ascNotables = build.ascendancyOrder.map((name) => {
    const id = findNodeByName(graph, name, cls, build.ascendancy)!;
    return tree.nodes[id];
  });

  const inventory = inventoryStages(build, tr, lang);
  const sources = skillSources(build);
  const sourceLabel = (src: SkillSource) => fmt(tr.build.skillFrom[src.kind], { from: "from" in src ? src.from : "" });
  const popularity = ladderPopularity(build);
  const changed = [...new Set(buildChanges(build).map((c) => c.name))];
  const farming = build.farming && rankMechanics(build.farming, lang, build.farmingNotes);

  const gemView = (name: string): RotationGem => {
    const { id, icon, color, type, tags } = getGem(name)!;
    // Persistent skills (auras, heralds, buffs) reserve Spirit like the spirit gems, even when typed as active.
    return { id, name, icon, color, type: type === "active" && tags.includes("persistent") ? "spirit" : type, tip: gemTip(name)! };
  };
  const rotationView = (r: SkillRotation): RotationView => ({
    name: r.name,
    steps: r.steps.map((st) => ({ gem: gemView(st.gem), count: st.count, label: st.label })),
  });

  // Resolve leveling gems for the client and flag those absent from the previous step of the same path.
  // Campaign rotations named after an act ("Act 2 Bosses") go under the first step of that act.
  const leveling: TimelinePath[] = build.leveling.map((p) => {
    const stepKeys = p.steps.map((st) => ({ act: actOf(st.name), step: stepOf(st.name) }));
    const placed = new Map<number, RotationView[]>();
    const general: RotationView[] = [];
    for (const r of p.rotations ?? []) {
      const act = actOf(r.name);
      const step = stepOf(r.name);
      // Same act and step number ("Act 1 Step 3"), else the first step of that act.
      let at = act === null ? -1 : stepKeys.findIndex((k) => k.act === act && step !== null && k.step === step);
      if (at < 0 && act !== null) at = stepKeys.findIndex((k) => k.act === act);
      if (at < 0) general.push(rotationView(r));
      else placed.set(at, [...(placed.get(at) ?? []), rotationView(r)]);
    }
    return {
      name: p.name,
      rotations: general,
      steps: p.steps.map((step, i) => {
        const before = new Set(i ? p.steps[i - 1].skills.flatMap((s) => [s.gem, ...s.supports]) : []);
        const info = (name: string) => ({ ...gemView(name), isNew: i > 0 && !before.has(name) });
        return {
          name: step.name,
          skills: step.skills.map((s) => ({ gem: info(s.gem), supports: s.supports.map(info) })),
          rotations: placed.get(i) ?? [],
        };
      }),
    };
  });

  const tabs = [
    { id: "overview", text: tr.build.guideTab },
    { id: "skills", text: tr.common.skills },
    ...(leveling.length ? [{ id: "leveling", text: tr.build.leveling }] : []),
    { id: "gear", text: tr.common.gear },
    { id: "passives", text: tr.common.passiveTree },
    ...(farming ? [{ id: "farming", text: tr.build.farming.title }] : []),
  ];
  const guideToc = build.toc.filter((t) => t.id !== "overview").map((t) => ({ ...t, id: `guide-${t.id}` }));
  const statStages = statPriority(inventory.stages, build.origin === "guide");
  const playStage = (i: number): PlayGearStage => ({
    id: inventory.stages[i].id,
    label: inventory.stages[i].label || tr.common.gear,
    items: inventory.stages[i].items.map((it) => ({
      slot: it.slot,
      slotLabel: it.slotLabel,
      title: it.title,
      kind: it.kind,
      icon: it.icon,
      mods: it.mods,
      affixes: it.affixes,
      baseHref: it.baseHref,
      ranked: it.ranked,
      grantsUsed: it.grantsUsed,
      runes: it.runes.map((r) => ({ count: r.count, name: r.name, effect: r.effect, icon: r.icon })),
      note: it.note,
      trade: it.trade,
      price: it.price,
    })),
    stats: statStages[i] ?? null,
  });
  const campaignIndex = inventory.stages.findIndex((s) => s.id === "campaign");
  const playGear = inventory.stages
    .map((_, i) => i)
    .filter((i) => !(leveling.length && i === campaignIndex))
    .map(playStage);
  const playLinks = [
    ...(leveling.length ? [{ id: "leveling", text: tr.build.leveling }] : []),
    { id: "gear", text: tr.common.gear },
    { id: "loot-filter", text: tr.build.lootFilter.title },
    { id: "stats", text: tr.build.statPriority.title },
    ...(farming ? [{ id: "farming", text: tr.build.farming.title }] : []),
  ];

  // Prefix guide heading ids so they never collide with the fixed sections above.
  const html = foldFaq(build.html.replace(/<h([23]) id="/g, '<h$1 id="guide-'));

  return (
    <article style={{ "--accent": classStyle(build.className).color } as CSSProperties}>
      <JsonLd
        data={[
          articleLd({
            url: path(`/builds/${build.slug}`),
            title: fmt(tr.build.metaTitle, { title: build.title, patch: build.patch || "0.5" }),
            description: build.summary,
            lang,
            updated: build.updated || undefined,
          }),
          breadcrumbLd([
            [tr.nav.builds, path("/builds")],
            [build.title, path(`/builds/${build.slug}`)],
          ]),
        ]}
      />
      <header className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-x-10 px-4 pb-6 pt-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0">
            <Link href={path("/builds")} className="text-sm text-muted hover:text-accent">
              {tr.build.allBuilds}
            </Link>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] text-accent sm:text-6xl">{build.title}</h1>
            <p className="mt-3 flex items-center gap-3 text-lg">
              <Portrait name={build.ascendancy} size={56} className="lg:hidden" />
              {build.ascendancy}, {build.className}
            </p>
            <p className="mt-1 text-muted">
              {capitalize(tr.common.plays[build.difficulty])}, {tr.common.budgets[build.budget]}.{" "}
              {build.patch && `${fmt(tr.build.patch, { v: build.patch })}. `}
              {popularity &&
                `${
                  popularity.skill
                    ? fmt(tr.ladderMeta.popularity, { p: pctText(popularity.skill.share, lang), asc: build.ascendancy, skill: popularity.skill.name })
                    : fmt(tr.ladderMeta.popularityAsc, { p: pctText(popularity.ascendancyShare, lang), asc: build.ascendancy })
                }.`}
            </p>
            {build.source && (
              <p className="mt-1 text-sm text-faint">
                {build.origin === "guide" ? tr.build.basedOn : tr.build.drawnFrom}{" "}
                <a href={build.source.url} className="text-muted underline underline-offset-2 hover:text-accent" rel="noopener">
                  {build.source.title}
                </a>{" "}
                {tr.build.by} {build.source.author}
                {build.source.updated && ` ${fmt(tr.build.updatedParen, { date: build.source.updated })}`}.
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              {/* Opens the in-game view (PlayView listens to the hash). */}
              <a href="#play" className="button text-lg">
                {tr.build.play.start}
              </a>
              <FavoriteButton slug={build.slug} title={build.title} labeled />
              <Link href={path(`/compare?a=${build.slug}`)} className="text-sm font-medium text-muted hover:text-accent">
                {tr.build.compareWith}
              </Link>
            </div>

            {TIER_CATEGORIES.some((c) => build.ratings[c]) && (
              <dl className="mt-7 flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-8">
                {TIER_CATEGORIES.map((c) => {
                  const r = build.ratings[c];
                  return r ? (
                    <div key={c} className="flex items-center gap-2.5">
                      <dd>
                        <TierBadge tier={r.tier} estimated={r.estimated} title={r.estimated ? fmt(tr.common.estimatedTier, { tier: r.tier }) : undefined} />
                      </dd>
                      <dt className="text-sm leading-tight">
                        {tr.categories[c]}
                        {r.estimated && <span className="block text-xs text-faint">{tr.common.estimated}</span>}
                      </dt>
                    </div>
                  ) : null;
                })}
              </dl>
            )}
          </div>
          <img src={artUrl(build.ascendancy)} alt="" width={900} height={900} className="art-fade -my-6 hidden w-full self-center lg:block" />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-4 empty:hidden">
          {/* A 1.0 guide untouched by a later patch is still right: no banner. */}
          {(build.legacy || isBefore(build.patch, RELEASE.version) || changed.length > 0) && (
            <ReleaseBanner
              t={tr}
              href={path(build.legacy ? "/tier-list" : "/release")}
              patch={build.patch}
              latest={LATEST_PATCH}
              legacy={build.legacy}
              changed={changed}
            />
          )}
          {build.sample && (
            <p className="mt-4 rounded-lg border border-amber-700/50 bg-amber-900/15 px-4 py-3 text-sm text-amber-200">
              {tr.build.sampleNotice}
            </p>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-20">
        <TipScope className="min-w-0">
          <PlayView
            slug={build.slug}
            title={build.title}
            ascendancyName={build.ascendancy}
            accent={classStyle(build.className).color}
            leveling={leveling}
            skills={build.skills.map((s) => {
              const src = sources.get(s.gem)!;
              return {
                gem: gemView(s.gem),
                supports: s.supports.map(gemView),
                source: { kind: src.kind, label: sourceLabel(src) },
                weaponSet: s.weaponSet ?? null,
                level: s.level ?? null,
                note: s.note ?? null,
              };
            })}
            rotations={build.rotations.map((r) => rotationView(r))}
            gear={playGear}
            campaign={leveling.length && campaignIndex >= 0 ? playStage(campaignIndex) : null}
            choices={build.campaignChoices}
            ascendancy={ascNotables.map((n) => ({ name: n.n, stats: n.s ?? [] }))}
            links={playLinks}
            plannerHref={path(`/planner#${build.plannerCode}`)}
            tree={{
              planner: build.planner,
              code: build.plannerCode,
              steps: build.passiveSteps,
              variants: build.treeVariants,
              variantsSource: build.treeVariantsSource,
            }}
          />
          <BuildTabs tabs={tabs} label={build.title}>
          <section id="overview" role="tabpanel" aria-labelledby="tab-overview" data-panel="overview" className="scroll-mt-32">
            <p className="max-w-[65ch] text-xl leading-relaxed">{build.summary}</p>
            <div className="mt-8 grid max-w-5xl gap-x-12 gap-y-6 sm:grid-cols-2">
              <ProsCons title={tr.build.strengths} items={build.pros} tone="pro" />
              <ProsCons title={tr.build.weaknesses} items={build.cons} tone="con" />
            </div>
            <div className="mt-12 gap-x-16 lg:grid lg:grid-cols-[minmax(0,1fr)_13rem]">
              {guideToc.length > 0 && (
                <nav aria-label={tr.build.guideContents} className="lg:order-2">
                  <div className="lg:sticky lg:top-36">
                    <p className="font-semibold">{tr.build.guideContents}</p>
                    <ul className="mt-2 flex flex-wrap gap-x-5 lg:block">
                      {guideToc.map((x) => (
                        <li key={x.id}>
                          <a href={`#${x.id}`} className="block py-1.5 text-muted underline-offset-4 hover:text-accent hover:underline">
                            {x.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </nav>
              )}
              <div className="min-w-0">
                <div className="prose-guide build-guide mt-8 lg:mt-0" dangerouslySetInnerHTML={{ __html: html }} />
                {build.source && (
                  <p className="mt-12 max-w-[72ch] border-t border-line pt-4 text-sm leading-relaxed text-faint">
                    {build.origin === "ladder" ? tr.build.ladderNote : build.origin === "creator" ? tr.build.creatorNote : tr.build.sourceNote}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section id="skills" role="tabpanel" aria-labelledby="tab-skills" data-panel="skills" className="scroll-mt-32">
            {build.rotations.length > 0 && (
              <div className="mb-14">
                <SectionTitle sub={tr.build.rotationSub}>{tr.build.rotation}</SectionTitle>
                <div className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
                  {build.rotations.map((r) => (
                    <RotationStrip key={r.name} rotation={localizeRotation(rotationView(r), lang)} gemsHref={path("/database/gems")} />
                  ))}
                </div>
              </div>
            )}
            <SectionTitle sub={tr.build.skillsSub}>{tr.common.skills}</SectionTitle>
            <SkillsChecklist slug={build.slug} gems={build.skills.flatMap((s) => [s.gem, ...s.supports.map((x) => supportKey(s.gem, x))])}>
              <ul className="divide-y divide-line border-y border-line">
                {build.skills.map((s) => {
                  const gem = getGem(s.gem)!;
                  const src = sources.get(s.gem)!;
                  return (
                    <li key={s.gem} className="grid gap-x-10 gap-y-4 py-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                      <div className="flex items-start gap-3.5">
                        <GemCheck slug={build.slug} gem={gem.name} className="mt-3.5" />
                        <GemIcon gem={gem} size={48} />
                        <div className="min-w-0 flex-1">
                          <p className="flex flex-wrap items-baseline gap-x-3">
                            <Link href={path(`/database/gems#${gem.id}`)} data-tip={gemTip(gem.name)} className="text-lg font-semibold hover:text-accent">
                              {gem.name}
                            </Link>
                            {s.weaponSet && (
                              <span className="whitespace-nowrap text-sm" style={{ color: WEAPON_SET_COLORS[s.weaponSet].light }} title={tr.build.weaponSetSkillHint}>
                                {s.weaponSet === 1 ? tr.tree.weaponSet1 : tr.tree.weaponSet2}
                              </span>
                            )}
                            <SkillGroupDone slug={build.slug} gems={[s.gem, ...s.supports.map((x) => supportKey(s.gem, x))]} />
                          </p>
                          {s.note && <p className="mt-0.5 max-w-[60ch] text-muted">{s.note}</p>}
                          {(src.kind !== "gem" || s.level) && (
                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                              {src.kind !== "gem" && <SourceChip kind={src.kind} label={sourceLabel(src)} />}
                              {s.level && (
                                <span className="whitespace-nowrap rounded-md border border-sky-400/60 px-2 py-0.5 text-xs text-sky-300" title={tr.build.gemLevelHint}>
                                  {fmt(tr.build.gemLevel, { level: s.level })}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                      {s.supports.length > 0 && (
                        <ul className="grid content-start gap-x-6 gap-y-2.5 pl-[3.875rem] sm:grid-cols-2 lg:pl-0">
                          {s.supports.map((name) => {
                            const sup = getGem(name)!;
                            return (
                              <li key={name} className="flex items-center gap-2.5">
                                <GemCheck slug={build.slug} gem={sup.name} skill={s.gem} size="sm" />
                                <Link href={path(`/database/gems#${sup.id}`)} data-tip={gemTip(sup.name)} className="flex min-w-0 items-center gap-2.5 text-muted hover:text-ink">
                                  <GemIcon gem={sup} size={28} />
                                  {sup.name}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </SkillsChecklist>
          </section>

          {leveling.length > 0 && (
            <section id="leveling" role="tabpanel" aria-labelledby="tab-leveling" data-panel="leveling" className="scroll-mt-32">
              <SectionTitle
                sub={
                  <>
                    {tr.build.levelingSub}
                    {build.levelingSource && (
                      <>
                        {" "}
                        {tr.build.levelingFrom}{" "}
                        <a href={build.levelingSource.url} rel="noopener" className="text-accent underline underline-offset-4 hover:no-underline">
                          {build.levelingSource.title}
                        </a>
                        .
                      </>
                    )}
                  </>
                }
              >
                {tr.build.leveling}
              </SectionTitle>
              <LevelingTimeline paths={leveling} storageKey={build.slug} />
              {build.gemPriority && (
                <GemPriorityTable
                  priority={build.gemPriority}
                  tr={tr}
                  path={path}
                  label={(l) => (lang === "fr" ? stepFr(l) : l)}
                />
              )}
              {build.campaignChoices && <ChoiceList choices={build.campaignChoices} tr={tr} lang={lang} />}
            </section>
          )}

          <GearStageProvider initial={inventory.initial}>
          <section id="gear" role="tabpanel" aria-labelledby="tab-gear" data-panel="gear" className="scroll-mt-32">
            <SectionTitle sub={tr.build.gearSub}>{tr.common.gear}</SectionTitle>
            <Link href={path(`/items?build=${build.slug}`)} className="-mt-3 mb-4 inline-block text-sm text-accent hover:text-accent">
              {tr.build.compareItemsLink}
            </Link>
            <GearInventory
              stages={inventory.stages}
              slotLabels={tr.slots}
              weaponSetsLabel={tr.tree.weaponSets}
              weaponLabels={{ set1: tr.tree.weaponSet1, set2: tr.tree.weaponSet2 }}
              labels={{ runes: tr.build.socketed, ladder: tr.build.ladderSlot, craft: tr.build.craftThis, trade: tr.build.tradeSearch, tradeLevel: tr.build.tradeLevel, close: tr.build.closeCard, ...tr.build.modPriority }}
              hint={`${tr.build.inventoryHint} ${tr.build.modHint}`}
              priceLabels={{
                stageTotal: tr.build.stageTotal,
                note: <PriceNote text={tr.build.priceNote} league={prices.league} date={prices.fetchedAt} />,
              }}
            />
          </section>

          <section id="stats" role="tabpanel" aria-labelledby="tab-gear" data-panel="gear" className="mt-16 scroll-mt-32">
            <SectionTitle sub={tr.build.statPriority.sub}>{tr.build.statPriority.title}</SectionTitle>
            <StatPriority stages={statStages}
              ordered={build.origin === "guide"}
              labels={tr.build.statPriority}
             />
          </section>
          </GearStageProvider>

          <section id="loot-filter" aria-label={tr.build.lootFilter.title} data-panel="gear" className="mt-16 scroll-mt-32">
            <SectionTitle sub={tr.build.lootFilter.intro}>{tr.build.lootFilter.title}</SectionTitle>
            <div>
              <LootFilterPanel
                fileName={`ExileCodex-${build.slug}`}
                targets={filterTargets(build, absoluteUrl(localePath(lang, `/builds/${build.slug}`)))}
                labels={tr.build.lootFilter}
              />
            </div>
          </section>

          <section id="passives" role="tabpanel" aria-labelledby="tab-passives" data-panel="passives" className="scroll-mt-32">
            <SectionTitle>{tr.build.ascendancyOrder}</SectionTitle>
            <ol className="mb-14 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {ascNotables.map((n, i) => (
                <li key={n.n} className="border-t-2 border-accent-soft pt-3">
                  <p className="font-semibold">
                    <span className="mr-2 text-accent">{i + 1}</span>
                    {n.n}
                  </p>
                  <ul lang="en" className="mt-1 space-y-1 text-sm text-mod">
                    {n.s?.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <SectionTitle sub={fmt(tr.build.pointsAllocated, { n: build.pointsUsed })}>{tr.common.passiveTree}</SectionTitle>
            {build.startFrom && (
              <p className="mb-4 rounded-lg bg-surface px-4 py-3 text-sm text-muted">
                {fmt(tr.build.startFromNote, { cls: build.startFrom })}
              </p>
            )}
            <BuildTreeViewer
              planner={build.planner}
              code={build.plannerCode}
              steps={build.passiveSteps}
              variants={build.treeVariants}
              variantsSource={build.treeVariantsSource}
            />
          </section>

          {farming && (
            <section id="farming" role="tabpanel" aria-labelledby="tab-farming" data-panel="farming" className="scroll-mt-32">
              <SectionTitle sub={tr.build.farming.sub}>{tr.build.farming.title}</SectionTitle>
              <FarmingRanking ranking={farming} labels={tr.build.farming} path={path} />
            </section>
          )}

          </BuildTabs>
        </TipScope>
      </div>
    </article>
  );
}

/** FAQ paragraphs ("<strong>Question</strong> answer") become questions that open on their answer. */
function foldFaq(html: string): string {
  const at = html.indexOf('<h2 id="guide-faq"');
  if (at < 0) return html;
  const next = html.indexOf("<h2 ", at + 1);
  const end = next < 0 ? html.length : next;
  const faq = html
    .slice(at, end)
    .replace(/<p><strong>((?:(?!<\/strong>)[\s\S])+)<\/strong>\s*((?:(?!<\/p>)[\s\S])+)<\/p>/g, "<details><summary>$1</summary><p>$2</p></details>");
  return html.slice(0, at) + faq + html.slice(end);
}

function ProsCons({ title, items, tone }: { title: string; items: string[]; tone: "pro" | "con" }) {
  return (
    <div>
      <h2 className={`font-display text-xl font-bold ${tone === "pro" ? "text-gem-g" : "text-gem-r"}`}>{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex gap-2">
            <span className={tone === "pro" ? "text-gem-g" : "text-gem-r"}>{tone === "pro" ? "+" : "−"}</span>
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const ROMAN: Record<string, number> = { i: 1, ii: 2, iii: 3, iv: 4 };
/** Act number in a step or rotation name ("Act 2", "Act1 Step 3", "ACT I"), or null. */
function actOf(name: string): number | null {
  const m = name.match(/\bact\s*(\d+|iv|i{1,3})\b/i);
  if (!m) return null;
  return /\d/.test(m[1]) ? Number(m[1]) : ROMAN[m[1].toLowerCase()];
}
/** Step number in a name ("Act1 Step 1 & 2" -> 1), or null. */
function stepOf(name: string): number | null {
  const m = name.match(/\bstep\s*(\d+)/i);
  return m ? Number(m[1]) : null;
}
const localizeRotation = (r: RotationView, lang: string): RotationView =>
  lang === "fr" ? { ...r, name: stepFr(r.name), steps: r.steps.map((st) => ({ ...st, label: st.label && stepFr(st.label) })) } : r;

/** The option the guide takes at each campaign reward that offers a choice, act by act. */
function ChoiceList({ choices, tr, lang }: { choices: CampaignChoices; tr: Dictionary; lang: "en" | "fr" }) {
  const rows = CAMPAIGN_CHOICES.filter((c) => choices[c.id]);
  return (
    <div className="mt-14">
      <h3 className="text-xl font-bold">{tr.build.choices}</h3>
      <p className="text-sm text-muted">{tr.build.choicesSub}</p>
      <ol className="mt-4 divide-y divide-line border-y border-line">
        {rows.map((c) => {
          const pick = choices[c.id]!;
          const later = choices.maps?.[c.id];
          const others = Object.keys(c.options).filter((k) => k !== pick && k !== later);
          return (
            <li key={c.id} className="grid gap-x-4 gap-y-1 py-4 sm:grid-cols-[14rem_1fr]">
              <div className="min-w-0">
                <p className="text-sm font-semibold">{c.name[lang]}</p>
                <p className="text-xs text-faint">
                  {fmt(tr.build.play.act, { n: c.part })} · {c.zone}
                </p>
              </div>
              <div className="min-w-0 text-sm">
                <p>
                  <span className="font-semibold">{c.options[pick][lang]}</span>{" "}
                  <span className={`ml-1 text-sm ${c.swappable ? "text-faint" : "text-amber-200"}`}>
                    {c.swappable ? tr.build.choiceSwap : tr.build.choiceFinal}
                  </span>
                </p>
                {later && <p className="text-sky-300">{fmt(tr.build.choiceMaps, { option: c.options[later][lang] })}</p>}
                {others.length > 0 && (
                  <p className="text-xs text-faint">
                    {fmt(others.length > 1 ? tr.build.choiceOthers : tr.build.choiceOther, {
                      options: others.map((k) => c.options[k][lang]).join(" · "),
                    })}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Engraving priority per category: each stage (usually an act) lists its gems in the order to engrave them. */
function GemPriorityTable({
  priority,
  tr,
  path,
  label,
}: {
  priority: GemPriority;
  tr: Dictionary;
  path: (p: string) => string;
  /** Localizes a stage label ("Act I"). */
  label: (s: string) => string;
}) {
  const cats = (["skills", "spirit", "supports"] as const).filter((c) => priority[c]?.length);
  return (
    <div className="mt-14">
      <h3 className="text-xl font-bold">{tr.build.gemPriority}</h3>
      <p className="text-sm text-muted">{tr.build.gemPrioritySub}</p>
      <div className={`mt-3 grid gap-3 ${cats.length > 2 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
        {cats.map((cat) => (
          <div key={cat} className="rounded-xl bg-surface p-3">
            <p className="text-sm font-semibold text-accent">{tr.build.gemPriorityCats[cat]}</p>
            <ol className="mt-2 space-y-3">
              {/* Stage labels are often empty, so the position is part of the key. */}
              {priority[cat]!.map((st, si) => (
                <li key={`${si}-${st.label}`}>
                  <p className="text-xs text-faint">{label(st.label)}</p>
                  <ol className="mt-1 space-y-1">
                    {st.gems.map((name, i) => {
                      const gem = getGem(name)!;
                      return (
                        <li key={name} className="flex items-center gap-2 text-sm">
                          <span className="w-4 text-right text-xs tabular-nums text-faint">{i + 1}</span>
                          <GemIcon gem={gem} size={22} />
                          <Link href={path(`/database/gems#${gem.id}`)} data-tip={gemTip(gem.name)} className="hover:text-accent">
                            {gem.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
