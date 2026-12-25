// Price formatting and live price types, without the price data: safe to import from client components.

/** What /api/prices answers. */
export interface LivePrices {
  league: string;
  /** When poe.ninja was read (ISO date). */
  updatedAt: string;
  /** How many Exalted / Chaos Orbs one Divine Orb is worth. */
  rates: { exalted: number; chaos: number };
  uniques: Record<string, { div: number; listings: number }>;
  /** Price of one item in Divine Orbs. */
  currency: Record<string, number>;
}

export type PriceKind = "unique" | "currency";

export interface PriceTag {
  /** Amount as displayed ("19", "1.3", "< 1"). */
  amount: string;
  unit: "divine" | "exalted";
  icon: string;
  /** What the price is the sum of, so that the browser can recompute it from live prices. */
  of: { kind: PriceKind; names: string[] };
}

/**
 * Divine value -> what a player reads: Divine Orbs from 1 div up, Exalted Orbs below. Cheap currencies cost a fraction
 * of an Exalted Orb and show it ("0.19"); uniques stop at "< 1".
 */
export function makePriceTag(div: number, of: PriceTag["of"], exaltedPerDivine: number, lang: string): PriceTag {
  const nf = (n: number, opts: Intl.NumberFormatOptions) => n.toLocaleString(lang === "fr" ? "fr-FR" : "en-US", opts);
  if (div >= 1) return { amount: nf(div, { maximumFractionDigits: div < 10 ? 1 : 0 }), unit: "divine", icon: "/img/currency/price-divine.png", of };
  const ex = div * exaltedPerDivine;
  const amount =
    of.kind === "currency" && ex < 10
      ? nf(ex, { maximumSignificantDigits: 2 })
      : ex < 1
        ? "< 1"
        : nf(ex, { maximumFractionDigits: 0 });
  return { amount, unit: "exalted", icon: "/img/currency/price-exalted.png", of };
}

/** The same tag at live prices; unchanged when one of its items has no live price. */
export function liveTag(tag: PriceTag, live: LivePrices | null, lang: string): PriceTag {
  if (!live) return tag;
  let sum = 0;
  for (const name of tag.of.names) {
    const div = tag.of.kind === "unique" ? live.uniques[name]?.div : live.currency[name];
    if (div === undefined) return tag;
    sum += div;
  }
  return makePriceTag(sum, tag.of, live.rates.exalted, lang);
}
