"use client";

import { AffixMark } from "./affix-mark";
import { useGearStage } from "./gear-stage";
import type { StatPriorityStage } from "@/lib/stat-priority";

export interface StatPriorityLabels {
  weapons: string;
  weaponsSub: string;
  weaponsSubLadder: string;
  others: string;
  othersSubLadder: string;
  othersSub: string;
  allUniques: string;
  noWeapon: string;
  tipsTitle: string;
  tips: string[];
}

/** Modifiers to look for at the gear stage picked in the inventory above (see gear-stage.tsx). */
export function StatPriority({
  stages,
  ordered,
  labels,
}: {
  stages: StatPriorityStage[];
  /** False for ladder characters, whose modifiers are not listed by importance. */
  ordered: boolean;
  labels: StatPriorityLabels;
}) {
  const [index] = useGearStage();
  const stage = stages[index];
  // The stage is picked further up the page: say which one these stats are for.
  const heading = (text: string) => (stages.length > 1 ? `${text} (${stage.label})` : text);

  return (
    <div>
      {!stage.weapons.length && !stage.ranked.length ? (
        <p className="text-sm text-muted">{labels.allUniques}</p>
      ) : (
        <div className={`grid gap-x-12 gap-y-10 ${stage.weapons.length ? "md:grid-cols-2" : ""}`}>
          <div>
            <h3 className="text-lg font-semibold">{heading(labels.weapons)}</h3>
            {stage.weapons.length > 0 && <p className="mt-1 text-sm text-muted">{ordered ? labels.weaponsSub : labels.weaponsSubLadder}</p>}
            {stage.weapons.length ? (
              stage.weapons.map((w) => (
                <div key={w.slotLabel} className="mt-3">
                  <p className="text-sm text-muted">
                    {w.slotLabel} : {w.title}
                  </p>
                  <ol className="mt-1 divide-y divide-line">
                    {w.mods.map((m, i) => (
                      <li key={m} className="flex gap-3 py-2.5">
                        <span className="w-5 shrink-0 text-right font-semibold tabular-nums text-accent">{i + 1}</span>
                        <span className="min-w-0 flex-1">{m}</span>
                        <AffixMark side={w.affixes[i]} className="pt-0.5" />
                      </li>
                    ))}
                  </ol>
                </div>
              ))
            ) : (
              <p className="mt-1 text-muted">{labels.noWeapon}</p>
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold">{heading(labels.others)}</h3>
            <p className="mt-1 text-sm text-muted">{ordered ? labels.othersSub : labels.othersSubLadder}</p>
            <ol className={`mt-3 ${stage.weapons.length ? "" : "gap-x-12 md:columns-2"}`}>
              {stage.ranked.map((r, i) => (
                <li key={r.stat} className="flex break-inside-avoid gap-3 border-b border-line py-2.5">
                  <span className="w-5 shrink-0 text-right font-semibold tabular-nums text-accent">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    {r.stat}
                    <span className="block text-sm text-faint">{r.slots.join(", ")}</span>
                  </span>
                  <AffixMark side={r.affix} className="pt-0.5" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      <details className="mt-8 rounded-xl bg-surface p-4" open={stage.id === "campaign"}>
        <summary className="cursor-pointer font-semibold">{labels.tipsTitle}</summary>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
          {labels.tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
