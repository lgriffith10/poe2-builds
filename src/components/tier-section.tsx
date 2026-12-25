"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import type { BuildSummary } from "@/lib/build-summary";
import { classStyle } from "@/lib/classes";
import type { Tier } from "@/lib/types";
import { Portrait } from "./ui";

const TIER_TEXT: Record<Tier, string> = { S: "text-tier-s", A: "text-tier-a", B: "text-tier-b", C: "text-tier-c", D: "text-tier-d" };

/** One tier of a tier list: its letter, then its entries in columns. `level`: heading level, h2 right under the page title. */
export function TierSection({ tier, level: Heading = "h3", children }: { tier: Tier; level?: "h2" | "h3"; children: ReactNode }) {
  return (
    <section className="flex gap-4 border-t border-line py-5 sm:gap-8">
      <Heading className={`w-12 shrink-0 text-center font-display text-6xl font-bold leading-[0.8] sm:w-20 sm:text-7xl sm:leading-[0.8] ${TIER_TEXT[tier]}`}>
        <span className="sr-only">Tier </span>
        {tier}
      </Heading>
      <ul className="grid min-w-0 flex-1 content-start gap-x-8 gap-y-1 sm:grid-cols-2 xl:grid-cols-3">{children}</ul>
    </section>
  );
}

/** The tiers a mechanic's lists show at first. */
export const TOP_TIERS: Tier[] = ["S", "A"];

/** Shows or hides the tiers below S and A. */
export function TierToggle({ open, n, onToggle }: { open: boolean; n: number; onToggle: () => void }) {
  const { t, fmt } = useI18n();
  return (
    <div className="border-t border-line pt-3">
      <button type="button" aria-expanded={open} onClick={onToggle} className="py-2 font-semibold text-accent underline-offset-4 hover:underline">
        {open ? t.farmingPages.showLess : fmt(t.farmingPages.showRest, { n })}
      </button>
    </div>
  );
}

/** A build inside a tier: its portrait, name and ascendancy, then any extra notes. */
export function TierBuild({ build, title, children }: { build: BuildSummary; title?: string; children?: ReactNode }) {
  const { path } = useI18n();
  return (
    <li>
      <Link href={path(`/builds/${build.slug}`)} title={title} className="group flex items-center gap-3 rounded-lg py-1.5 hover:bg-surface">
        <Portrait name={build.ascendancy} size={52} />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug group-hover:text-accent">{build.title}</span>
          <span className="flex flex-wrap gap-x-2.5 text-sm">
            <span style={{ color: classStyle(build.className).color }}>{build.ascendancy}</span>
            {children}
          </span>
        </span>
      </Link>
    </li>
  );
}
