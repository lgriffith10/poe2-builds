import type { Metadata } from "next";
import { SeasonChallenges } from "@/components/season-challenges";
import { NewTab, PageHeader } from "@/components/ui";
import { getDictionary } from "@/i18n";
import { fmt } from "@/i18n/config";
import { alternates, pageI18n, resolveLang } from "@/i18n/server";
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
        <nav className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          {(["challenges", "mechanic", "additions", "changes"] as const).map((id) => (
            <a key={id} href={`#${id}`} className="py-1 text-accent underline-offset-4 hover:underline">
              {ts.sections[id]}
            </a>
          ))}
        </nav>
      </PageHeader>
      <div className="page-narrow space-y-12 py-8">
        <section id="challenges" className="scroll-mt-24">
          <h2 className="font-display text-xl font-bold text-accent">{ts.sections.challenges}</h2>
          <p className="mb-4 mt-1 text-sm text-muted">{ts.challengesSub}</p>
          <SeasonChallenges />
        </section>

        <section id="mechanic" className="scroll-mt-24">
          <h2 className="mb-3 font-display text-xl font-bold text-accent">{ts.sections.mechanic}</h2>
          <ul className="space-y-2">
            {MECHANIC.map((m, i) => (
              <li key={i} className="rounded-lg bg-surface px-4 py-3 text-sm">
                {m[lang]}
              </li>
            ))}
          </ul>
        </section>

        <section id="additions" className="scroll-mt-24">
          <h2 className="mb-3 font-display text-xl font-bold text-accent">{ts.sections.additions}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {ADDITIONS.map((a) => (
              <div key={a.name} className="rounded-xl bg-surface p-4">
                <p className="text-xs font-semibold text-emerald-300">{ts.newTag}</p>
                <h3 className="font-semibold">{a.name}</h3>
                <p className="mt-1 text-sm text-muted">{a.text[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="changes" className="scroll-mt-24">
          <h2 className="mb-3 font-display text-xl font-bold text-accent">{ts.sections.changes}</h2>
          <div className="space-y-5">
            {CHANGES.map((g) => (
              <div key={g.area.en}>
                <h3 className="mb-2 font-semibold">{g.area[lang]}</h3>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-accent">
                  {g.items.map((it, i) => (
                    <li key={i}>{it[lang]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-faint">
            {ts.source}{" "}
            <a href={SEASON.notesUrl} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4 hover:no-underline">
              {ts.notesLink}<NewTab label={t.common.newTab} />
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
