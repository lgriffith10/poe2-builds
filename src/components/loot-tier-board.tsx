"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n/client";
import type { LootEntry } from "@/lib/mechanics";
import { TIERS } from "@/lib/types";
import { TierSection, TierToggle, TOP_TIERS } from "./tier-section";

const PRICE_ICON = { divine: "/img/currency/price-divine.png", exalted: "/img/currency/price-exalted.png" } as const;

/** An amount and its currency. */
export function LootPrice({ price }: { price: LootEntry["price"] }) {
  return (
    <>
      {price.amount}
      <img src={PRICE_ICON[price.unit]} alt={price.unit} width={18} height={18} className="h-[18px] w-[18px]" />
    </>
  );
}

function LootChip({ e, dim = false }: { e: LootEntry; dim?: boolean }) {
  const { path } = useI18n();
  const body = (
    <>
      {e.icon ? (
        <img src={e.icon} alt="" width={32} height={32} loading="lazy" className="h-8 w-8 shrink-0 object-contain" />
      ) : (
        <span className="h-8 w-8 shrink-0 rounded bg-line" />
      )}
      <span className="min-w-0 flex-1 truncate text-sm font-semibold">{e.name}</span>
      <span className="flex shrink-0 items-center gap-1 text-sm text-accent">
        {dim && "≈ "}
        <LootPrice price={e.price} />
      </span>
    </>
  );
  const cls = `flex items-center gap-2 rounded-lg py-1 pr-2 ${dim ? "opacity-70" : ""}`;
  return e.href ? (
    <Link href={path(e.href)} className={`${cls} hover:bg-surface hover:text-accent`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/**
 * A mechanic's loot by value (lib/mechanics.ts): tiers of well-traded items, thinly traded ones apart.
 * Only S and A show at first.
 */
export function LootTierBoard({ entries }: { entries: LootEntry[] }) {
  const { t } = useI18n();
  const tr = t.farmingPages;
  const [open, setOpen] = useState(false);
  const liquid = entries.filter((e) => e.liquid);
  const thin = entries.filter((e) => !e.liquid);
  const rest = thin.length + liquid.filter((e) => !TOP_TIERS.includes(e.tier)).length;

  return (
    <div>
      {TIERS.map((tier) => {
        const inTier = liquid.filter((e) => e.tier === tier);
        if (!inTier.length || !(open || TOP_TIERS.includes(tier))) return null;
        return (
          <TierSection key={tier} tier={tier}>
            {inTier.map((e) => (
              <li key={e.name}>
                <LootChip e={e} />
              </li>
            ))}
          </TierSection>
        );
      })}
      {open && thin.length > 0 && (
        <div className="border-t border-line py-5">
          <p className="font-semibold">{tr.lootThin}</p>
          <p className="mb-3 max-w-[65ch] text-sm text-muted">{tr.lootThinSub}</p>
          <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2 xl:grid-cols-3">
            {thin.map((e) => (
              <LootChip key={e.name} e={e} dim />
            ))}
          </div>
        </div>
      )}
      {rest > 0 && <TierToggle open={open} n={rest} onToggle={() => setOpen(!open)} />}
    </div>
  );
}
