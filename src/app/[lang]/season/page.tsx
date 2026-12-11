import type { Metadata } from "next";
import { ReleaseCountdown } from "@/components/release-countdown";
import { SeasonChallenges } from "@/components/season-challenges";
import { PageHeader } from "@/components/ui";
import { getDictionary } from "@/i18n";
import { fmt } from "@/i18n/config";
import { alternates, pageI18n, resolveLang } from "@/i18n/server";
import { RELEASE, releaseMoment } from "@/lib/release";
import { ADDITIONS, CHANGES, MECHANIC, SEASON } from "@/lib/season";

export async function generateMetadata({ params }: PageProps<"/[lang]/season">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDictionary(lang);
  return { title: t.season.title, description: t.season.intro, alternates: alternates("/season", lang) };
}

export default async function SeasonPage({ params }: PageProps<"/[lang]/season">) {
  const { lang, t } = await pageI18n(params);
  const ts = t.season;
  const date = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <PageHeader title={fmt(ts.heading, { name: SEASON.name, patch: SEASON.patch })} sub={ts.intro}>
        <p className="mt-4 text-sm text-muted">
          {SEASON.end ? fmt(ts.dates, { start: date(SEASON.start), end: date(SEASON.end) }) : fmt(ts.datesOpen, { start: date(SEASON.start) })}
        </p>
        <p className="mt-1 font-display text-xl font-bold text-gold">
          {ts.startsIn} <ReleaseCountdown at={releaseMoment().toISOString()} exact={!!RELEASE.launchAt} />
        </p>
        <nav className="mt-4 flex flex-wrap gap-2 text-sm">
          {(["challenges", "mechanic", "additions", "changes"] as const).map((id) => (
            <a key={id} href={`#${id}`} className="rounded-md border border-line-strong px-3 py-1.5 no-underline hover:border-gold-soft hover:text-gold">
              {ts.sections[id]}
            </a>
          ))}
        </nav>
      </PageHeader>
      <div className="mx-auto max-w-4xl space-y-12 px-4 py-8">
        <section id="challenges" className="scroll-mt-24">
          <h2 className="font-display text-2xl font-semibold text-gold">{ts.sections.challenges}</h2>
          <p className="mb-4 mt-1 text-sm text-muted">{ts.challengesSub}</p>
          <SeasonChallenges />
        </section>

        <section id="mechanic" className="scroll-mt-24">
          <h2 className="mb-3 font-display text-2xl font-semibold text-gold">{ts.sections.mechanic}</h2>
          <ul className="space-y-2">
            {MECHANIC.map((m, i) => (
              <li key={i} className="rounded-lg border border-line bg-surface px-4 py-3 text-sm">
                {m[lang]}
              </li>
            ))}
          </ul>
        </section>

        <section id="additions" className="scroll-mt-24">
          <h2 className="mb-3 font-display text-2xl font-semibold text-gold">{ts.sections.additions}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {ADDITIONS.map((a) => (
              <div key={a.name} className="rounded-xl border border-line bg-surface p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-300">{ts.newTag}</p>
                <h3 className="font-semibold">{a.name}</h3>
                <p className="mt-1 text-sm text-muted">{a.text[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="changes" className="scroll-mt-24">
          <h2 className="mb-3 font-display text-2xl font-semibold text-gold">{ts.sections.changes}</h2>
          <div className="space-y-5">
            {CHANGES.map((g) => (
              <div key={g.area.en}>
                <h3 className="mb-2 font-semibold">{g.area[lang]}</h3>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-gold-soft">
                  {g.items.map((it, i) => (
                    <li key={i}>{it[lang]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-faint">
            {ts.source}{" "}
            <a href={SEASON.notesUrl} target="_blank" rel="noreferrer" className="text-gold">
              {ts.notesLink}
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
