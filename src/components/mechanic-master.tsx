import { fmt, getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { MECHANIC_INFO } from "@/lib/farming";
import { MASTER_LIST_SOURCE, MASTER_NAMES, mechanicMaster } from "@/lib/masters";
import type { TabletMechanic } from "@/lib/tablets";

const ART = "/data/atlas-art/masters";
const link = "text-accent underline-offset-4 hover:underline";

/** Master tab of a mechanic page: which Atlas Master to pick, why, his or her four abilities, and when to switch. */
export function MechanicMaster({ id, lang }: { id: TabletMechanic; lang: Locale }) {
  const t = getDictionary(lang).farmingPages.master;
  const { master, why, source, picks, otherwise } = mechanicMaster(id, lang);
  const name = MASTER_NAMES[master];
  return (
    <>
      <section className="grid items-center gap-x-12 gap-y-6 sm:grid-cols-[18rem_minmax(0,1fr)] lg:grid-cols-[24rem_minmax(0,1fr)]">
        {/* The character as the game draws it, lit from behind: the art is dark on a dark page. Doryani's only exists at half size. */}
        <div className="mx-auto w-72 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_32%,transparent),transparent)] sm:w-full">
          <img src={`${ART}/${name}.webp`} alt={name} width={312} height={312} className={`mx-auto object-contain ${master === "doryani" ? "h-56 w-56" : "h-72 w-72 lg:h-80 lg:w-80"}`} />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold">
            {fmt(t.title, { mechanic: MECHANIC_INFO[id].name })}
            <span className="mt-3 block text-5xl leading-none text-accent">{name}</span>
          </h2>
          <p className="mt-2 text-muted">{t.role[master]}</p>
          <p className="mt-5 max-w-[62ch] text-lg leading-relaxed">{why}</p>
          <p className="mt-3 text-sm text-faint">
            {source ? (
              <a href={source.url} rel="noopener" className="underline-offset-4 hover:text-accent hover:underline">
                {source.title}
              </a>
            ) : (
              t.ours
            )}
          </p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold">{t.abilities}</h2>
        {/* The game's own tiles, to spot them on the Master's screen; the most important first. */}
        <ol className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {picks.map((x) => (
            <li key={x.name} className="flex gap-5 xl:block">
              <img src={`${ART}/${x.icon}.webp`} alt="" width={124} height={124} className="h-20 w-20 shrink-0 sm:h-24 sm:w-24 xl:h-[124px] xl:w-[124px]" />
              <div className="min-w-0 xl:mt-4">
                <h3 className="text-lg font-semibold leading-snug">{x.name}</h3>
                <p className="mt-1 leading-relaxed">
                  {x.why}
                  {x.ours && <span className="text-sm text-faint"> ({t.ourPick})</span>}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{x.effect}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-16 grid gap-x-20 gap-y-12 lg:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl font-bold">{t.otherwise}</h2>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {otherwise.map((o) => (
              <div key={o.master} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="font-semibold">{MASTER_NAMES[o.master]}</dt>
                <dd className="leading-relaxed">{o.when}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold">{fmt(t.unlock, { name })}</h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">{t.where[master]}</p>
          <p className="mt-3 max-w-[62ch] leading-relaxed">{t.rules}</p>
          <p className="mt-3 text-sm">
            <a href={MASTER_LIST_SOURCE.url} rel="noopener" className={link}>
              {MASTER_LIST_SOURCE.title}
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
