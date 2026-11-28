import type { Metadata } from "next";
import { Suspense } from "react";
import { ItemCompare } from "@/components/item-compare";
import { PageHeader } from "@/components/ui";
import { getDictionary } from "@/i18n";
import { alternates, pageI18n, resolveLang } from "@/i18n/server";
import { buildTargets } from "@/lib/item-compare-builds";

export async function generateMetadata({ params }: PageProps<"/[lang]/items">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang);
  return { title: t.items.title, description: t.items.intro, alternates: alternates("/items", lang) };
}

export default async function ItemsPage({ params }: PageProps<"/[lang]/items">) {
  const { lang, t } = await pageI18n(params);
  return (
    <>
      <PageHeader title={t.items.title} sub={t.items.intro} />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* ?build= (links from build pages) is read in the browser. */}
        <Suspense>
          <ItemCompare targets={buildTargets(lang)} />
        </Suspense>
      </div>
    </>
  );
}
