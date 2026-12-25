"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { DEFAULT_ANSWERS, rankBuilds, type QuizAnswers, type QuizBuild, type Reason } from "@/lib/quiz";
import { Portrait, TierBadge } from "./ui";

type Question = { [K in keyof QuizAnswers]: { key: K; options: QuizAnswers[K][] } }[keyof QuizAnswers];

const QUESTIONS: Question[] = [
  { key: "family", options: ["melee", "ranged", "caster", "minions", "any"] },
  { key: "buttons", options: ["few", "some", "many"] },
  { key: "budget", options: ["low", "medium", "high"] },
  { key: "goal", options: ["starter", "endgame", "bossing"] },
  { key: "priority", options: ["balanced", "tank", "speed"] },
];

export function BuildQuiz({ builds }: { builds: QuizBuild[] }) {
  const { t, fmt, path } = useI18n();
  const tq = t.quiz;
  const [answers, setAnswers] = useState<QuizAnswers>(DEFAULT_ANSWERS);
  const ranked = useMemo(() => rankBuilds(builds, answers), [builds, answers]);
  const top = ranked.slice(0, 3);
  const more = ranked.slice(3, 9);

  const reasonText = (r: Reason) => {
    switch (r.key) {
      case "style":
        return fmt(tq.reasons.style, { v: r.v });
      case "rotation":
        return fmt(tq.reasons.rotation, { n: r.n });
      case "budget":
        return fmt(tq.reasons.budget, { v: t.levels[r.v] });
      case "tier":
        return fmt(tq.reasons.tier, { tier: r.tier, goal: t.categories[r.goal] });
      default:
        return tq.reasons[r.key];
    }
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[22rem_1fr]">
      <div className="min-w-0 space-y-5">
        {QUESTIONS.map((q, i) => (
          <fieldset key={q.key} className="min-w-0">
            <legend className="mb-2 text-sm font-semibold">
              <span className="mr-2 font-display text-accent">{i + 1}.</span>
              {tq.questions[q.key].label}
            </legend>
            <div className="flex flex-wrap gap-1.5">
              {q.options.map((o) => {
                const on = answers[q.key] === o;
                return (
                  <button
                    key={o}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setAnswers({ ...answers, [q.key]: o })}
                    className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                      on ? "border-accent-soft bg-surface-2 text-accent" : "border-line text-muted hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    {(tq.questions[q.key].options as Record<string, string>)[o]}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
        <p className="text-xs text-faint">{tq.method}</p>
      </div>

      <div aria-live="polite" className="min-w-0">
        <h2 className="mb-3 font-display text-2xl font-bold">{tq.results}</h2>
        <ol>
          {top.map(({ build: b, reasons }, i) => {
            const rating = b.ratings[answers.goal];
            return (
              <li key={b.slug}>
                <Link href={path(`/builds/${b.slug}`)} className="group flex items-start gap-5 border-t border-line py-5 hover:bg-surface">
                  <Portrait name={b.ascendancy} size={i === 0 ? 112 : 72} />
                  <div className="min-w-0 flex-1">
                    <h3 className={`font-semibold leading-snug group-hover:text-accent ${i === 0 ? "text-2xl" : "text-lg"}`}>{b.title}</h3>
                    <p className="text-sm text-muted">
                      {b.ascendancy}, {b.playstyle.toLowerCase()}
                    </p>
                    {reasons.length > 0 && <p className="mt-1.5 text-sm">{reasons.map(reasonText).join(", ")}</p>}
                  </div>
                  {rating && <TierBadge tier={rating.tier} estimated={rating.estimated} title={`${t.categories[answers.goal]}`} />}
                </Link>
              </li>
            );
          })}
        </ol>

        {more.length > 0 && (
          <>
            <h3 className="mb-2 mt-6 text-sm font-semibold text-muted">{tq.alsoConsider}</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {more.map(({ build: b }) => (
                <li key={b.slug}>
                  <Link href={path(`/builds/${b.slug}`)} className="flex items-center gap-3 rounded-lg py-1.5 hover:bg-surface">
                    <Portrait name={b.ascendancy} size={44} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{b.title}</span>
                      <span className="block truncate text-xs text-muted">{fmt(tq.moreLine, { asc: b.ascendancy, budget: t.levels[b.budget] })}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
