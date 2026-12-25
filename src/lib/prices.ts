import pricesJson from "@/data/generated/prices.json";
import { makePriceTag, type PriceTag } from "./price-tag";

export interface Prices {
  source: string;
  league: string;
  fetchedAt: string;
  rates: { exalted: number; chaos: number };
  uniques: Record<string, { div: number; listings: number }>;
  /** Crafting consumables: price of one item in Divine Orbs. */
  currency?: Record<string, number>;
}
/**
 * Unique item and currency prices from poe.ninja (scripts/sync-prices.mjs), committed and read at build time. Pages are
 * rendered with them; the browser then switches to the live prices of /api/prices (src/components/live-prices.tsx).
 */
export const prices = pricesJson as Prices;

/** Price tag of one unique, or of several summed; null when none has a price. */
export function uniquePriceTag(names: string[], lang = "en"): PriceTag | null {
  const priced = names.filter((n) => prices.uniques[n]);
  if (!priced.length) return null;
  return makePriceTag(priced.reduce((sum, n) => sum + prices.uniques[n].div, 0), { kind: "unique", names: priced }, prices.rates.exalted, lang);
}
