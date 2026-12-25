import type { Metadata } from "next";
import { Commissioner } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { TipDismiss } from "@/components/tip-dismiss";
import { SiteHeader } from "@/components/site-header";
import { NavProgress } from "@/components/nav-progress";
import type { SearchEntry } from "@/components/search-dialog";
import { portraitUrl } from "@/lib/classes";
import { getBuilds } from "@/lib/builds";
import { getGuides } from "@/lib/guides";
import { DB_SECTIONS, NAV } from "@/lib/nav";
import { getDictionary, localePath, LOCALES } from "@/i18n";
import { I18nProvider } from "@/i18n/client";
import { alternates, resolveLang } from "@/i18n/server";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// One family: headings use its flared, carved-looking cut (FLAR and VOLM axes, set in globals.css).
const commissioner = Commissioner({ variable: "--font-commissioner", subsets: ["latin"], axes: ["FLAR", "VOLM"] });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang);
  return {
    // Share images need absolute URLs: SITE_URL, or the site address Netlify provides as URL during builds.
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.siteTitle, template: t.meta.titleTemplate },
    description: t.meta.siteDescription,
    applicationName: SITE_NAME,
    keywords: t.meta.keywords,
    alternates: alternates("/", lang),
    // Inherited by every page; titles and descriptions fall back to each page's own, images come from opengraph-image.
    openGraph: { siteName: SITE_NAME, locale: t.meta.ogLocale, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = await resolveLang(params);
  const t = getDictionary(lang);
  const path = (p: string) => localePath(lang, p);
  // Small, build-time part of the search index; gems and items come from /data/catalog.json when the search opens.
  const search: SearchEntry[] = [
    ...NAV.map((n) => ({ kind: "page" as const, title: t.nav[n.key], href: path(n.href) })),
    ...DB_SECTIONS.map((d) => ({ kind: "page" as const, title: t.database[d.key], sub: t.nav.database, href: path(d.href) })),
    ...getBuilds(lang).map((b) => ({
      kind: "build" as const,
      title: b.title,
      sub: `${b.ascendancy}, ${b.className}`,
      icon: portraitUrl(b.ascendancy),
      href: path(`/builds/${b.slug}`),
      keywords: [b.damage, b.playstyle, ...b.tags, ...b.skills.map((s) => s.gem)].join(" "),
    })),
    ...getGuides(lang).map((g) => ({ kind: "guide" as const, title: g.title, sub: g.summary, href: path(`/guides/${g.slug}`) })),
  ];
  return (
    <html lang={lang} className={`${commissioner.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <I18nProvider lang={lang} t={t}>
          <a href="#main" className="skip-link">
            {t.nav.skip}
          </a>
          <TipDismiss />
          <NavProgress />
          <SiteHeader search={search} />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
          <SiteFooter lang={lang} />
        </I18nProvider>
      </body>
    </html>
  );
}
