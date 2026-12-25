import type { ReactNode } from "react";
import { classStyle, portraitUrl } from "@/lib/classes";
import type { Difficulty, Gem, Tier } from "@/lib/types";

const TIER_BG: Record<Tier, string> = {
  S: "bg-tier-s",
  A: "bg-tier-a",
  B: "bg-tier-b",
  C: "bg-tier-c",
  D: "bg-tier-d",
};

/** Estimated tiers: outlined and dashed in the tier colour instead of filled. */
const TIER_ESTIMATED: Record<Tier, string> = {
  S: "border-tier-s text-tier-s bg-tier-s/15",
  A: "border-tier-a text-tier-a bg-tier-a/15",
  B: "border-tier-b text-tier-b bg-tier-b/15",
  C: "border-tier-c text-tier-c bg-tier-c/15",
  D: "border-tier-d text-tier-d bg-tier-d/15",
};

export function TierBadge({
  tier,
  size = "md",
  estimated = false,
  title,
}: {
  tier: Tier;
  size?: "xs" | "sm" | "md" | "lg";
  estimated?: boolean;
  title?: string;
}) {
  const dims = { xs: "h-5 w-5 text-xs", sm: "h-6 w-6 text-sm", md: "h-8 w-8 text-lg", lg: "h-14 w-14 text-4xl" }[size];
  const look = estimated ? `${TIER_ESTIMATED[tier]} border border-dashed` : `${TIER_BG[tier]} text-black/80`;
  return (
    <span
      className={`${look} ${dims} inline-flex shrink-0 items-center justify-center rounded-md font-display font-bold leading-none`}
      title={title ?? `${tier} tier`}
    >
      {tier}
    </span>
  );
}

/** Round portrait of an ascendancy (or class), from its game illustration. Decorative: the name is always beside it. */
export function Portrait({ name, size, className = "" }: { name: string; size: number; className?: string }) {
  return <img src={portraitUrl(name)} alt="" width={size} height={size} loading="lazy" className={`shrink-0 rounded-full ${className}`} />;
}

/** Read out at the end of a link that opens a new tab. */
export const NewTab = ({ label }: { label: string }) => <span className="sr-only"> ({label})</span>;

/** Dot in the class colour, before a class or ascendancy name. */
export function ClassDot({ name, size = 10 }: { name: string; size?: number }) {
  return <span aria-hidden className="inline-block shrink-0 rounded-full" style={{ width: size, height: size, background: classStyle(name).color }} />;
}

const GEM_RING: Record<Gem["color"], string> = {
  r: "ring-gem-r",
  g: "ring-gem-g",
  b: "ring-gem-b",
  w: "ring-gem-w",
};

export function GemIcon({ gem, size = 40 }: { gem: Pick<Gem, "name" | "icon" | "color">; size?: number }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-2 ring-[1.5px] ${GEM_RING[gem.color]}`}
      style={{ width: size, height: size }}
    >
      {gem.icon ? (
        <img src={gem.icon} alt="" width={size} height={size} loading="lazy" className="h-full w-full object-contain" />
      ) : (
        <span className="text-xs text-muted">{gem.name[0]}</span>
      )}
    </span>
  );
}

export function ItemIcon({ src, alt, size = 56 }: { src: string | null; alt: string; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-md bg-surface-2"
      style={{ width: size, height: size }}
    >
      {src ? (
        <img src={src} alt={alt} loading="lazy" className="max-h-[90%] max-w-[90%] object-contain" />
      ) : (
        <span className="text-xs text-faint">Rare</span>
      )}
    </span>
  );
}

export function Pill({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" | "warn" }) {
  const styles = {
    default: "bg-surface-2 text-muted",
    accent: "bg-surface-2 text-accent",
    warn: "bg-amber-900/40 text-amber-200",
  }[tone];
  return <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs ${styles}`}>{children}</span>;
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mb-5">
      <h2 className="font-display text-2xl font-bold">{children}</h2>
      {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
    </div>
  );
}

export function PageHeader({ title, sub, children }: { title: string; sub?: ReactNode; children?: ReactNode }) {
  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 pb-4 pt-10 sm:pt-12">
        <h1 className="font-display text-3xl font-bold leading-none sm:text-5xl">{title}</h1>
        {sub && <p className="mt-3 max-w-[65ch] text-muted">{sub}</p>}
        {children}
      </div>
    </div>
  );
}

const DIFFICULTY_STYLE: Record<Difficulty, { level: number; color: string }> = {
  easy: { level: 1, color: "#74c465" },
  medium: { level: 2, color: "#dfc257" },
  hard: { level: 3, color: "#ea6a57" },
};

/** Three bars filled up to the difficulty level, followed by its label. */
export function DifficultyBadge({ difficulty, label }: { difficulty: Difficulty; label: string }) {
  const { level, color } = DIFFICULTY_STYLE[difficulty];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md bg-surface-2 px-2 py-0.5 text-xs"
      style={{ color }}
    >
      <span aria-hidden className="flex items-end gap-0.5">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-1 rounded-sm"
            style={{
              height: 4 + i * 2,
              background: i <= level ? color : "var(--color-line-strong)",
            }}
          />
        ))}
      </span>
      {label}
    </span>
  );
}

/** Heading (H1) and one-line intro of a database page, under the database navigation. */
export function DbHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-4">
      <h1 className="font-display text-3xl font-bold leading-none text-ink sm:text-4xl">{title}</h1>
      {sub && <p className="mt-2 max-w-[70ch] text-muted">{sub}</p>}
    </div>
  );
}
