import Link from "next/link";
import { fmt, getDictionary, localePath, type Locale } from "@/i18n";
import { BEGINNER_PICKS } from "@/lib/beginner";
import { getBuilds } from "@/lib/builds";
import { artUrl, classStyle } from "@/lib/classes";

/** The builds recommended to new players, with why, as cards (home page and tier lists). */
export function BeginnerPicks({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const tb = t.beginner;
  const path = (p: string) => localePath(lang, p);
  const all = getBuilds(lang);
  const picks = BEGINNER_PICKS.flatMap((p) => {
    const build = all.find((b) => b.slug === p.slug);
    return build ? [{ build, why: p.why[lang] }] : [];
  });
  if (!picks.length) return null;
  return (
    <section>
      <h2 className="font-display text-2xl font-bold">{tb.title}</h2>
      <p className="mt-2 max-w-[70ch] text-muted">
        {tb.sub}{" "}
        <Link href={path("/quiz")} className="text-accent underline underline-offset-4 hover:no-underline">
          {tb.quiz}
        </Link>
      </p>
      <ul className="mt-6 grid gap-x-6 gap-y-8 md:grid-cols-3">
        {picks.map(({ build: b, why }) => {
          const uniques = Object.values(b.gear).filter((p) => p?.unique).length;
          return (
            <li key={b.slug}>
              <Link href={path(`/builds/${b.slug}`)} className="group block">
                {/* Wider than its frame, so the round illustration never shows its edge. */}
                <span className="relative block aspect-[9/5] overflow-hidden bg-[#0c0f12]">
                  <img
                    src={artUrl(b.ascendancy)}
                    alt=""
                    width={900}
                    height={900}
                    loading="lazy"
                    className="absolute -top-[42%] left-1/2 h-auto w-[150%] max-w-none -translate-x-1/2 transition-[filter] duration-300 group-hover:brightness-125"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/60 to-transparent px-4 pb-3 pt-12">
                    <span className="block font-display text-xl font-bold leading-tight" style={{ color: classStyle(b.className).color }}>
                      {b.title}
                    </span>
                    <span className="block text-sm text-muted">{b.playstyle}</span>
                  </span>
                </span>
                <span className="mt-3 block text-[0.95rem] leading-relaxed">{why}</span>
                <span className="mt-2 block text-sm text-muted">
                  {uniques === 0 ? tb.noUnique : fmt(uniques === 1 ? tb.oneUnique : tb.uniques, { n: uniques })}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
