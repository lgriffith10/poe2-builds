"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { CHALLENGES, REWARDS, SEASON, type Challenge } from "@/lib/season";
import { Check, CheckMark, useObtained } from "./leveling-timeline";

const DIFFICULTY_COLOR = { easy: "text-gem-g", medium: "text-tier-b", hard: "text-gem-r" } as const;

const stepId = (c: Challenge, name: string) => `${c.id}:${name}`;

/** Objectives ticked and needed. The challenge is done once it has enough of them, or when ticked by hand. */
function progress(c: Challenge, obtained: Set<string>) {
  const steps = c.steps ?? [];
  const got = steps.filter((s) => obtained.has(stepId(c, s.name))).length;
  const need = c.need ?? steps.length;
  const earned = steps.length > 0 && got >= need;
  return { got, need, earned, done: earned || obtained.has(c.id) };
}

/** League challenges, drawn like paths of the passive tree: every objective is a node to light. Kept in this browser. */
export function SeasonChallenges() {
  const { t, fmt } = useI18n();
  const ts = t.season;
  const { obtained, toggle, reset } = useObtained(SEASON.storageKey);
  const done = CHALLENGES.filter((c) => progress(c, obtained).done).length;
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-4">
        <p aria-live="polite" className="font-display text-2xl font-bold tabular-nums">
          {fmt(ts.progress, { n: done, total: CHALLENGES.length })}
        </p>
        {obtained.size > 0 && (
          <button type="button" onClick={reset} className="py-1 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
            {t.build.checklistReset}
          </button>
        )}
      </div>
      <RewardPath done={done} />
      <p className="mt-4 max-w-[75ch] text-sm text-faint">{ts.rewardNote}</p>
      <ul className="mt-8">
        {CHALLENGES.map((c) => (
          <ChallengeItem key={c.id} c={c} obtained={obtained} toggle={toggle} />
        ))}
      </ul>
    </div>
  );
}

/** One node per challenge done, a larger one where a cosmetic unlocks. */
function RewardPath({ done }: { done: number }) {
  const { fmt, t, lang } = useI18n();
  return (
    <ol className="mt-5 grid grid-cols-4">
      {REWARDS.map((r, i) => {
        const from = REWARDS[i - 1]?.at ?? 0;
        const got = done >= r.at;
        return (
          <li key={r.at} className="min-w-0">
            <span aria-hidden className="flex items-center">
              {Array.from({ length: r.at - from }, (_, k) => {
                const at = from + k + 1;
                const lit = done >= at;
                return (
                  <span key={at} className="flex flex-1 items-center">
                    <span className={`h-0.5 flex-1 transition-colors duration-300 ${lit ? "bg-accent" : "bg-line-strong"}`} />
                    <span
                      className={`flex shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${at === r.at ? "size-7" : "size-3"} ${
                        lit ? "border-accent bg-accent text-[#14181c]" : "border-line-strong"
                      }`}
                    >
                      {at === r.at && lit && <CheckMark className="size-4" />}
                    </span>
                  </span>
                );
              })}
            </span>
            <span className="mt-2 block pl-2 text-right">
              <span className={`block text-sm font-semibold leading-snug ${got ? "text-accent" : ""}`}>{r.kind[lang]}</span>
              <span className="hidden text-sm text-muted sm:block">{r.name}</span>
              <span className="block text-xs text-faint sm:text-sm">{fmt(t.season.rewardAt, { n: r.at })}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function ChallengeItem({ c, obtained, toggle }: { c: Challenge; obtained: Set<string>; toggle: (id: string) => void }) {
  const { t, lang, path } = useI18n();
  const ts = t.season;
  const p = progress(c, obtained);
  const steps = c.steps ?? [];
  return (
    <li id={c.id} className="scroll-mt-24 border-t border-line py-7">
      <div className="flex items-start gap-4 sm:gap-5">
        <ChallengeNode c={c} {...p} onClick={() => toggle(c.id)} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h3 className={`font-display text-xl font-bold ${p.done ? "text-accent" : ""}`}>{c.name}</h3>
            <p className="text-sm text-muted">
              <span className={DIFFICULTY_COLOR[c.difficulty]}>{ts.difficulty[c.difficulty]}</span>, {ts.phase[c.phase].toLowerCase()}
            </p>
          </div>
          <p className="mt-1 max-w-[70ch]">{c.goal[lang]}</p>
        </div>
      </div>

      {/* Lined up with the text on wide screens, with the edge on phones. */}
      <div className="sm:pl-[4.25rem]">
        {steps.length > 0 && (c.ordered ? <StepPath c={c} obtained={obtained} toggle={toggle} /> : <StepGrid c={c} obtained={obtained} toggle={toggle} />)}
        {c.tips.length > 0 && (
          <div className="mt-4 max-w-[75ch] space-y-1 text-sm text-muted">
            <h4 className="font-semibold text-ink">{ts.tips}</h4>
            {c.tips.map((tip, i) => (
              <p key={i}>{tip[lang]}</p>
            ))}
          </div>
        )}
        {c.links && (
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
            {c.links.map((l) => (
              <Link key={l.href} href={path(l.href)} className="text-accent underline-offset-4 hover:underline">
                {l.label[lang]}
              </Link>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

/** The challenge itself: a large node whose ring fills with its objectives. Can also be ticked by hand. */
function ChallengeNode({ c, got, need, earned, done, onClick }: { c: Challenge; onClick: () => void } & ReturnType<typeof progress>) {
  const { t, fmt } = useI18n();
  const count = need > 0 ? fmt(t.season.steps, { n: got, total: need }) : undefined;
  const face = (
    <>
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" fill="none" strokeWidth="3" aria-hidden>
        <circle cx="24" cy="24" r="22" className="stroke-line-strong" />
        {(done || got > 0) && (
          <circle
            cx="24"
            cy="24"
            r="22"
            pathLength={100}
            strokeDasharray={`${done ? 100 : (100 * got) / need} 100`}
            className="stroke-accent transition-[stroke-dasharray] duration-300"
          />
        )}
      </svg>
      {done ? (
        <CheckMark className="size-6" />
      ) : need > 0 ? (
        <span aria-hidden className="text-xs font-semibold tabular-nums">
          {got}/{need}
        </span>
      ) : (
        <CheckMark className="size-6 opacity-0 transition-opacity group-hover/node:opacity-60" />
      )}
    </>
  );
  const look = `group/node relative flex size-12 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
    done ? "bg-accent text-[#14181c] shadow-[0_0_16px_-2px_var(--accent)]" : "text-muted"
  }`;
  // Earned by its objectives: only unticking one of them can undo it.
  if (earned)
    return (
      <span role="img" aria-label={count} title={count} className={look}>
        {face}
      </span>
    );
  return (
    <button type="button" role="checkbox" aria-checked={done} aria-label={c.name} title={count} onClick={onClick} className={`${look} ${done ? "" : "hover:bg-surface-2 hover:text-ink"}`}>
      {face}
    </button>
  );
}

type StepsProps = { c: Challenge; obtained: Set<string>; toggle: (id: string) => void };

/** Objectives that follow each other: nodes linked by a line, across on wide screens and down on phones. */
function StepPath({ c, obtained, toggle }: StepsProps) {
  const steps = c.steps!;
  const has = (i: number) => i < steps.length && obtained.has(stepId(c, steps[i].name));
  return (
    <ol className="mt-5 sm:flex">
      {steps.map((s, i) => (
        <li key={s.name} className="group/step relative flex min-h-11 flex-1 gap-3 pb-4 last:pb-0 sm:block sm:pb-0 sm:pr-3">
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className={`absolute bottom-0 left-[9px] top-5 w-0.5 transition-colors duration-300 sm:bottom-auto sm:left-5 sm:right-0 sm:top-[9px] sm:h-0.5 sm:w-auto ${
                has(i) && has(i + 1) ? "bg-accent" : "bg-line-strong"
              }`}
            />
          )}
          <Check on={has(i)} label={s.name} onClick={() => toggle(stepId(c, s.name))} cover />
          <StepText step={s} on={has(i)} className="sm:mt-2 sm:block" />
        </li>
      ))}
    </ol>
  );
}

/** Objectives to do in any order. */
function StepGrid({ c, obtained, toggle }: StepsProps) {
  return (
    <ul className="mt-3 grid gap-x-4 sm:grid-cols-2 lg:grid-cols-3">
      {c.steps!.map((s) => {
        const id = stepId(c, s.name);
        const on = obtained.has(id);
        return (
          <li key={s.name} className="group/step relative -mx-2 flex min-h-11 items-start gap-3 rounded-lg px-2 py-2 hover:bg-surface">
            <Check on={on} label={s.name} onClick={() => toggle(id)} cover />
            <StepText step={s} on={on} />
          </li>
        );
      })}
    </ul>
  );
}

function StepText({ step, on, className = "" }: { step: { name: string; where?: string }; on: boolean; className?: string }) {
  const { lang } = useI18n();
  return (
    <span className={`min-w-0 leading-5 ${on ? "text-muted" : ""} ${className}`}>
      <span className="group-hover/step:text-accent">{step.name}</span>
      {step.where && <span className="block text-sm text-faint">{lang === "fr" ? step.where.replace(/^Act /, "Acte ") : step.where}</span>}
    </span>
  );
}
