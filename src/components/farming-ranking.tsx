import Link from "next/link";
import { MECHANIC_INFO, mechanicHref, type Fit, type MechanicFit } from "@/lib/farming";

const FIT_STYLE: Record<Fit, string> = { great: "text-gem-g", good: "text-accent", fair: "text-muted", poor: "text-gem-r" };

/** The endgame mechanics ranked for one build (see lib/farming.ts), each linking to its mechanic page. */
export function FarmingRanking({
  ranking,
  labels,
  path,
}: {
  ranking: MechanicFit[];
  labels: { fit: Record<Fit, string>; guide: string; intro: string };
  path: (p: string) => string;
}) {
  return (
    <div>
      <p className="mb-6 max-w-[72ch] text-muted">{labels.intro}</p>
      <ol className="max-w-4xl">
        {ranking.map((m, i) => {
          const info = MECHANIC_INFO[m.id];
          return (
            <li key={m.id} className="flex gap-4 border-t border-line py-5">
              <span className="w-5 shrink-0 text-center font-display text-xl text-accent">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Link href={path(mechanicHref(m.id))} title={labels.guide} className="text-lg font-semibold underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent">
                    {info.name}
                  </Link>
                  <span className={`text-sm font-semibold ${FIT_STYLE[m.fit]}`}>{labels.fit[m.fit]}</span>
                </div>
                <p className="mt-1 max-w-[72ch] text-muted">{m.reasons.join(" ")}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
