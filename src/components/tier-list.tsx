import Link from "next/link";
import { getBuilds } from "@/lib/builds";
import { summarize } from "@/lib/build-summary";
import { fmt, getDictionary, localePath, type Locale } from "@/i18n";
import { TIER_CATEGORIES, type TierCategory } from "@/lib/types";
import { TierBoard } from "./tier-board";
import { PageHeader } from "./ui";

export function TierListPage({ category, lang }: { category: TierCategory; lang: Locale }) {
  const t = getDictionary(lang);
  const path = (p: string) => localePath(lang, p);
  const builds = getBuilds(lang).map(summarize);
  return (
    <>
      <PageHeader title={fmt(t.tierList.title, { category: t.categories[category] })} sub={t.categories[`${category}Blurb`]}>
        <div className="mt-6 flex gap-6">
          {TIER_CATEGORIES.map((c) => (
            <Link
              key={c}
              href={path(c === "starter" ? "/tier-list" : `/tier-list/${c}`)}
              aria-current={c === category ? "page" : undefined}
              className={`border-b-2 pb-1 text-lg font-semibold ${c === category ? "border-accent text-accent" : "border-transparent text-muted hover:text-ink"}`}
            >
              {t.categories[c]}
            </Link>
          ))}
        </div>
      </PageHeader>
      <TierBoard builds={builds} category={category} />
    </>
  );
}
