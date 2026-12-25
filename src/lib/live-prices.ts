import "server-only";
import { cacheLife } from "next/cache";
import {
  EXCHANGE_TYPES,
  UNIQUE_TYPES,
  economyUrl,
  readExchange,
  readRates,
  readUniques,
  type NinjaExchange,
  type NinjaStash,
} from "./ninja-prices";
import type { LivePrices } from "./price-tag";

async function load<T>(kind: "exchange" | "stash", league: string, type: string): Promise<T> {
  const res = await fetch(economyUrl(kind, league, type), {
    headers: { "User-Agent": "price-relay/1.0", Accept: "application/json" },
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`poe.ninja answered ${res.status} for ${type}`);
  return res.json();
}

/**
 * Current poe.ninja prices of a league, or null when poe.ninja cannot be read. One result is shared by every visitor:
 * poe.ninja itself only recomputes its prices every ten minutes. A category that fails is left out (the pages keep its
 * snapshot price), and failures are retried after a minute.
 */
export async function getLivePrices(league: string): Promise<LivePrices | null> {
  "use cache";
  try {
    // First and alone: without the exchange rates nothing can be displayed, and a blocked server stops here.
    const currency = await load<NinjaExchange>("exchange", league, "Currency");
    const rates = readRates(currency);
    const [exchange, stash] = await Promise.all([
      Promise.allSettled(EXCHANGE_TYPES.filter((t) => t !== "Currency").map(async (t) => readExchange(await load<NinjaExchange>("exchange", league, t)))),
      Promise.allSettled(UNIQUE_TYPES.map(async (t) => readUniques(await load<NinjaStash>("stash", league, t)))),
    ]);
    const failed = [...exchange, ...stash].filter((r) => r.status === "rejected");
    for (const f of failed) console.warn("live prices:", f.reason);
    // After `expire` without a visit, the next one waits for fresh prices instead of getting old ones.
    if (failed.length) cacheLife({ stale: 60, revalidate: 60, expire: 300 });
    else cacheLife({ stale: 300, revalidate: 300, expire: 900 });
    return {
      league,
      updatedAt: new Date().toISOString(),
      rates,
      uniques: Object.assign({}, ...stash.map((r) => (r.status === "fulfilled" ? r.value : {}))),
      currency: Object.assign(readExchange(currency), ...exchange.map((r) => (r.status === "fulfilled" ? r.value : {}))),
    };
  } catch (e) {
    console.warn("live prices:", e);
    cacheLife({ stale: 60, revalidate: 60, expire: 300 });
    return null;
  }
}
