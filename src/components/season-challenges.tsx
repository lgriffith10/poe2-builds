"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { CHALLENGES, REWARDS, SEASON, type Challenge } from "@/lib/season";
import { Check, useObtained } from "./leveling-timeline";

const DIFFICULTY_STYLE = {
  easy: "border-emerald-400/40 text-emerald-300",
  medium: "border-amber-400/40 text-amber-300",
  hard: "border-red-400/40 text-red-300",
} as const;

/** League challenges: tick each challenge and its sub-objectives, kept in this browser; reward track on top. */
export function SeasonChallenges() {
  const { t, fmt, lang } = useI18n();
  const ts = t.season;
  const { obtained, toggle, reset } = useObtained(SEASON.storageKey);
  const done = CHALLENGES.filter((c) => obtained.has(c.id)).length;
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-line bg-surface p-4">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold">{fmt(ts.progress, { n: done, total: CHALLENGES.length })}</span>
          {obtained.size > 0 && (
            <button type="button" onClick={reset} className="ml-auto text-xs text-faint hover:text-red-300">
              {t.build.checklistReset}
            </button>
          )}
        </div>
        <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {REWARDS.map((r) => {
            const got = done >= r.at;
            return (
              <li key={r.at} className={`rounded-lg border px-3 py-2 text-xs ${got ? "border-gold-soft bg-gold/10" : "border-line"}`}>
                <span className={`block font-semibold ${got ? "text-gold" : "text-muted"}`}>
                  {got ? "✓ " : ""}
                  {fmt(ts.rewardAt, { n: r.at })}
                </span>
                <span className="block text-sm text-ink">{r.name}</span>
                <span className="block text-faint">{r.kind[lang]}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 text-xs text-faint">{ts.rewardNote}</p>
      </div>
      {CHALLENGES.length === 0 && <p className="rounded-xl border border-dashed border-line p-5 text-sm text-muted">{ts.noChallenges}</p>}
      <ul className="space-y-4">
        {CHALLENGES.map((c) => (
          <ChallengeCard key={c.id} c={c} obtained={obtained} toggle={toggle} />
        ))}
      </ul>
    </div>
  );
}

function ChallengeCard({ c, obtained, toggle }: { c: Challenge; obtained: Set<string>; toggle: (id: string) => void }) {
  const { t, fmt, lang, path } = useI18n();
  const ts = t.season;
  const on = obtained.has(c.id);
  const steps = c.steps ?? [];
  const stepsDone = steps.filter((s) => obtained.has(`${c.id}:${s.name}`)).length;
  const need = c.need ?? steps.length;
  return (
    <li id={c.id} className={`scroll-mt-24 rounded-xl border bg-surface p-4 ${on ? "border-emerald-400/40" : "border-line"}`}>
      <div className="flex items-start gap-3">
        <span className="pt-1">
          <Check on={on} label={c.name} onClick={() => toggle(c.id)} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className={`font-display text-lg font-semibold ${on ? "text-faint line-through decoration-line-strong" : "text-gold"}`}>{c.name}</h3>
            <span className={`rounded-full border px-2 py-0.5 text-[11px] ${DIFFICULTY_STYLE[c.difficulty]}`}>{ts.difficulty[c.difficulty]}</span>
            <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">{ts.phase[c.phase]}</span>
          </div>
          <p className="mt-1 text-sm">{c.goal[lang]}</p>
        </div>
      </div>
      {steps.length > 0 && (
        <div className="mt-3 sm:pl-9">
          <p className="mb-1.5 text-xs text-muted">
            {fmt(ts.steps, { n: stepsDone, total: need })}
            {stepsDone >= need && !on && <span className="ml-2 text-emerald-300">{ts.stepsDone}</span>}
          </p>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {steps.map((s) => {
              const id = `${c.id}:${s.name}`;
              const got = obtained.has(id);
              return (
                <li key={s.name} className="flex items-center gap-2 rounded-md border border-line/70 px-2 py-1.5 text-sm">
                  <Check size="sm" on={got} label={s.name} onClick={() => toggle(id)} />
                  <span className={`min-w-0 ${got ? "text-faint line-through" : ""}`}>
                    {s.name}
                    {s.where && <span className="block text-xs text-faint">{s.where}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <div className="mt-3 sm:pl-9">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{ts.tips}</p>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted marker:text-gold-soft">
          {c.tips.map((tip, i) => (
            <li key={i}>{tip[lang]}</li>
          ))}
        </ul>
        {c.links && (
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {c.links.map((l) => (
              <Link key={l.href} href={path(l.href)} className="text-gold no-underline hover:underline">
                {l.label[lang]} →
              </Link>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}
