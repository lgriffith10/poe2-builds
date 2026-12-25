"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/client";
import type { BuildSummary } from "@/lib/build-summary";
import { DEFAULT_CATEGORY, type TierCategory } from "@/lib/types";
import { FavoriteButton } from "./favorite-button";
import { GemIcon, Portrait, TierBadge } from "./ui";

/** One build on one line: its ascendancy, its name, its skills, its tier. `compact`: narrow columns (no skills, no star). */
export function BuildRow({ build, category = DEFAULT_CATEGORY, compact = false, onPoint }: { build: BuildSummary; category?: TierCategory; compact?: boolean; onPoint?: () => void }) {
  const { t, fmt, path } = useI18n();
  const rating = build.ratings[category];
  return (
    <li onPointerEnter={onPoint} onFocus={onPoint} className="group relative flex items-center gap-4 border-b border-line py-2.5 last:border-0 hover:bg-surface">
      <Portrait name={build.ascendancy} size={compact ? 48 : 64} />
      <div className="min-w-0 flex-1">
        <Link href={path(`/builds/${build.slug}`)} className="block after:absolute after:inset-0">
          <span className={`block truncate font-semibold group-hover:text-accent ${compact ? "" : "text-lg leading-snug"}`}>{build.title}</span>
        </Link>
        <p className="truncate text-sm text-muted">
          {build.ascendancy}, {t.common.plays[build.difficulty]}, {t.common.budgets[build.budget]}
        </p>
      </div>
      {!compact && (
        <>
          <p className="hidden w-40 shrink-0 text-sm text-muted xl:block">
            {build.damage}
            <span className="block text-faint">{build.playstyle}</span>
          </p>
          <div className="hidden w-52 shrink-0 gap-1.5 md:flex">
            {build.skills.slice(0, 5).map((s) => (
              <GemIcon key={s.name} gem={s} size={34} />
            ))}
          </div>
        </>
      )}
      <span className="flex w-9 shrink-0 justify-center">
        {rating && (
          <TierBadge
            tier={rating.tier}
            estimated={rating.estimated}
            title={rating.estimated ? fmt(t.common.estimatedTier, { tier: rating.tier }) : `${rating.tier} tier`}
          />
        )}
      </span>
      {!compact && (
        <span className="relative">
          <FavoriteButton slug={build.slug} title={build.title} />
        </span>
      )}
    </li>
  );
}
