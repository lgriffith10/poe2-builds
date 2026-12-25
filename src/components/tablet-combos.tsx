import Link from "next/link";
import type { CSSProperties } from "react";
import { fmt, getDictionary, localePath } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { MECHANIC_INFO, mechanicHref, type MechanicId } from "@/lib/farming";
import { SHARED_MODS, TABLET_RULE_SOURCES, tabletCompanions, tabletSetups, type TabletMechanic } from "@/lib/tablets";

const accent = (id: MechanicId) => ({ "--accent": MECHANIC_INFO[id].color }) as CSSProperties;
const h2 = "font-display text-2xl font-bold";
const link = "text-accent underline-offset-4 hover:underline";

/** Tablets tab of a mechanic page: the mechanics that go with it, the Tablets to place and what to roll on them. */
export function TabletCombos({ id, lang }: { id: TabletMechanic; lang: Locale }) {
  const t = getDictionary(lang).farmingPages.tablets;
  const name = MECHANIC_INFO[id].name;
  const companions = tabletCompanions(id, lang);
  return (
    <>
      <h2 className={h2}>{fmt(t.matches, { name })}</h2>
      <p className="mt-2 max-w-[70ch] text-muted">{fmt(t.matchesSub, { name })}</p>
      {/* The mechanics hang on a line like nodes on a passive tree: lit while they help, dim once nothing links them. */}
      <ol className="mt-8 max-w-5xl">
        {companions.map((c, i) => {
          const lit = c.synergy !== "neutral";
          const next = companions[i + 1];
          return (
            <li key={c.id} style={accent(c.id)} className="relative flex gap-5 pb-8 last:pb-0 sm:gap-7">
              {next && (
                <span
                  aria-hidden
                  className={`absolute bottom-0 left-7 top-14 w-0.5 -translate-x-1/2 ${next.synergy === "neutral" ? "bg-line" : "bg-accent-soft"}`}
                />
              )}
              <img
                src={`/data/atlas-art/root-${MECHANIC_INFO[c.id].atlas}.webp`}
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className={`h-14 w-14 shrink-0 object-contain ${lit ? "" : "opacity-50 grayscale"}`}
              />
              <div className="grid min-w-0 flex-1 gap-x-10 gap-y-2 md:grid-cols-[13rem_minmax(0,1fr)]">
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight">
                    <Link href={`${localePath(lang, mechanicHref(c.id))}#tablets`} className={link}>
                      {MECHANIC_INFO[c.id].name}
                    </Link>
                  </h3>
                  <p className={`mt-1 text-sm ${lit ? "font-semibold" : "text-muted"}`}>{t.synergy[c.synergy]}</p>
                </div>
                <div className={lit ? "" : "text-muted"}>
                  <p className="max-w-[68ch] leading-relaxed">{c.why}</p>
                  <SourceLine source={c.source} ours={t.ours} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <h2 className={`${h2} mt-16`}>{t.setups}</h2>
      <div className="mt-6 grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {tabletSetups(id, lang).map((s) => (
          <section key={s.title} className="border-t border-line pt-4">
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <ul className="mt-4 space-y-3">
              {s.tablets.map((x, i) => (
                <li key={i} style={x.mechanic && accent(x.mechanic)}>
                  <p className={`font-semibold ${x.mechanic ? "text-accent" : ""}`}>
                    {x.n > 1 && `${x.n} × `}
                    {x.tablet}
                  </p>
                  {x.mods?.map((m) => (
                    <p key={m} className="text-sm leading-relaxed text-muted">
                      {m}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed">{s.note}</p>
            <SourceLine source={s.source} ours={t.ours} />
          </section>
        ))}
      </div>

      <div className="mt-16 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <section>
          <h2 className={h2}>{t.shared}</h2>
          <p className="mt-2 text-muted">{t.sharedSub}</p>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {SHARED_MODS.map((m) => (
              <li key={m} className="py-2.5">
                {m}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className={h2}>{t.rules}</h2>
          <div className="mt-4 max-w-[68ch] space-y-3 leading-relaxed">
            {[t.ruleSlots, t.ruleMix, t.ruleStack, t.ruleDrop].map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-5 text-sm">
            {TABLET_RULE_SOURCES.map((s) => (
              <a key={s.url} href={s.url} rel="noopener" className={link}>
                {s.title}
              </a>
            ))}
          </p>
        </section>
      </div>
    </>
  );
}

function SourceLine({ source, ours }: { source: { title: string; url: string } | null; ours: string }) {
  return (
    <p className="mt-1.5 text-sm text-faint">
      {source ? (
        <a href={source.url} rel="noopener" className="underline-offset-4 hover:text-accent hover:underline">
          {source.title}
        </a>
      ) : (
        ours
      )}
    </p>
  );
}
