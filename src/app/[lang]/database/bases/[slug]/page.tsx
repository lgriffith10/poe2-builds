import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AffixTable } from "@/components/affix-table";
import { breadcrumbLd, JsonLd } from "@/components/json-ld";
import { DbHeading, ItemIcon, Portrait } from "@/components/ui";
import { fmt, getDictionary } from "@/i18n";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { alternates, pageI18n, resolveLang } from "@/i18n/server";
import { localFamilies, modFamilies } from "@/lib/affix";
import { baseProps, baseRequirements } from "@/lib/base-info";
import { getBuilds } from "@/lib/builds";
import { encodeCraft } from "@/lib/craft-share";
import { baseImplicits, basePages, basePath, baseVariants, crafter, getBasePage } from "@/lib/craft-server";
import { getBase } from "@/lib/data";
import { baseGrants } from "@/lib/skill-source";

/** The bases several builds use are built ahead; the others on their first visit, then cached. */
export function generateStaticParams() {
  return basePages.filter((b) => buildsUsing(basePath(b), DEFAULT_LOCALE).length > 2).map((b) => ({ slug: b.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/database/bases/[slug]">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const b = getBasePage((await params).slug);
  if (!b) return {};
  const t = getDictionary(lang).database.basePage;
  return {
    title: fmt(t.metaTitle, { name: b.name }),
    description: fmt(t.metaDescription, { name: b.name, cls: b.class }),
    alternates: alternates(basePath(b), lang),
  };
}

/** Builds whose guide asks for a rare on each base (by base page), read once per language. */
const users = new Map<string, Map<string, ReturnType<typeof getBuilds>>>();
function buildsUsing(path: string, lang: Parameters<typeof getBuilds>[0] & string) {
  let index = users.get(lang);
  if (!index) {
    index = new Map();
    for (const build of getBuilds(lang)) {
      const paths = new Set<string>();
      for (const gear of [build.gear, ...Object.values(build.gearStages)])
        for (const piece of Object.values(gear ?? {})) {
          const base = !piece?.unique && piece?.base ? getBase(piece.base) : undefined;
          if (base) paths.add(basePath(base));
        }
      for (const p of paths) index.set(p, [...(index.get(p) ?? []), build]);
    }
    users.set(lang, index);
  }
  return index.get(path) ?? [];
}

export default async function BasePage({ params }: PageProps<"/[lang]/database/bases/[slug]">) {
  const { t, lang, path } = await pageI18n(params);
  const b = getBasePage((await params).slug);
  if (!b) notFound();
  const tp = t.database.basePage;
  const { families, english } = localFamilies(crafter, modFamilies(crafter, [...crafter.pool(b.name), ...crafter.desecratedPool(b.name)]), lang);
  const frenchName = lang === "fr" ? Object.entries(crafter.data.fr?.bases ?? {}).find(([, en]) => en === b.name)?.[0] : undefined;
  const implicits = baseImplicits(b);
  const grants = baseGrants(b.name);
  const requirements = baseRequirements(b, t.planner);
  const variants = baseVariants(b);
  const builds = buildsUsing(basePath(b), lang);
  const craft = path(`/craft#c=${encodeCraft(crafter, { base: b.name, ilvl: 82, rarity: "normal", mods: [] }, [])}`);
  const facts: [string, string][] = [
    ...baseProps(b, t.database),
    [tp.requiredLevel, String(b.level)],
    ...(requirements ? [[tp.requirements, requirements] as [string, string]] : []),
  ];

  return (
    <article className="mt-4">
      <JsonLd
        data={breadcrumbLd([
          [t.database.title, path("/database")],
          [t.database.bases, path("/database/bases")],
          [b.name, path(basePath(b))],
        ])}
      />
      <Link href={path("/database/bases")} className="text-sm text-muted hover:text-accent">
        ← {tp.back}
      </Link>
      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8">
        <ItemIcon src={b.icon} alt="" size={128} />
        <div className="min-w-0 flex-1">
          <DbHeading title={b.name} sub={b.class} />
          {frenchName && <p className="-mt-3 mb-4 text-sm text-faint">{fmt(tp.frenchName, { name: frenchName })}</p>}
          <dl className="flex flex-wrap gap-x-8 gap-y-3">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-faint">{label}</dt>
                <dd className="font-semibold tabular-nums text-ink">{value}</dd>
              </div>
            ))}
            {implicits.length > 0 && (
              <div>
                <dt className="text-xs text-faint">{tp.implicit}</dt>
                {implicits.map((l) => (
                  <dd key={l} lang="en" className="text-mod">
                    {l}
                  </dd>
                ))}
              </div>
            )}
          </dl>
          {grants.length > 0 && <p className="mt-3 text-sm font-semibold text-[#c8b47a]">{fmt(tp.grants, { skills: grants.join(" / ") })}</p>}
          <p className="mt-4">
            <a href={craft} className="inline-block rounded-md border border-accent-soft px-3 py-1.5 text-sm text-accent hover:bg-surface-2">
              {tp.craft}
            </a>
          </p>
        </div>
      </div>

      <p className="mb-5 mt-10 max-w-[75ch] text-sm text-muted">{tp.modsHint}</p>
      <AffixTable families={families} english={english} />

      {variants.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold">{tp.variants}</h2>
          <p className="mt-1 text-sm text-muted">{tp.variantsHint}</p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {variants.map((v) => (
              <li key={v.id} className="flex items-center gap-3 text-sm">
                <ItemIcon src={v.icon} alt="" size={48} />
                <span className="min-w-0">
                  <span className="block font-semibold">{v.name}</span>
                  <span className="block text-xs text-muted">
                    {[...baseProps(v, t.database), [tp.requiredLevel, String(v.level)]].map(([l, x]) => `${l}: ${x}`).join(", ")}
                  </span>
                  {baseImplicits(v).map((l) => (
                    <span key={l} lang="en" className="block text-xs text-mod">
                      {l}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {builds.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold">{tp.usedBy}</h2>
          <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            {builds.map((x) => (
              <li key={x.slug}>
                <Link href={path(`/builds/${x.slug}#gear`)} className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-sm hover:bg-surface-2">
                  <Portrait name={x.ascendancy ?? x.className} size={32} />
                  <span className="min-w-0 truncate">{x.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
