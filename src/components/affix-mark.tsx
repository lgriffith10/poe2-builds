"use client";

import { useI18n } from "@/i18n/client";
import type { AffixSide } from "@/lib/affix";

/** Same colours as the crafting simulator. */
export const AFFIX_COLOR: Record<AffixSide, string> = { P: "text-sky-300", S: "text-violet-300", PS: "text-muted" };

/** "Prefix" or "Suffix" next to a modifier; nothing when the game data does not say. */
export function AffixMark({ side, className = "" }: { side: AffixSide | null | undefined; className?: string }) {
  const { t, lang } = useI18n();
  if (!side) return null;
  const ta = t.affixes;
  return (
    <span
      lang={lang}
      title={side === "PS" ? ta.eitherTitle : undefined}
      className={`shrink-0 whitespace-nowrap text-xs font-medium ${AFFIX_COLOR[side]} ${className}`}
    >
      {side === "P" ? ta.prefix : side === "S" ? ta.suffix : ta.either}
    </span>
  );
}
