// Reads poe.ninja's economy endpoints into our price tables. Shared by the live route (src/lib/live-prices.ts) and the
// weekly snapshot (scripts/sync-prices.mjs, run by Node directly: keep this file free of imports and "@/" paths).

export const UNIQUE_TYPES = ["UniqueWeapons", "UniqueArmours", "UniqueAccessories", "UniqueFlasks", "UniqueCharms", "UniqueJewels"];
/** Every exchange category the currency wiki covers. "Currency" also holds the exchange rates. */
export const EXCHANGE_TYPES = ["Currency", "Essences", "Ritual", "Abyss", "Breach", "Delirium", "Runes", "SoulCores", "Idols"];

export interface NinjaExchange {
  items: { id: string; name: string }[];
  lines: { id: string; primaryValue: number }[];
}
export interface NinjaStash {
  lines: { name: string; baseType?: string; corrupted?: boolean; primaryValue: number; listingCount: number }[];
}
export type UniquePrices = Record<string, { div: number; listings: number }>;

export function economyUrl(kind: "exchange" | "stash", league: string, type: string) {
  const path = kind === "exchange" ? "exchange/current/overview" : "stash/current/item/overview";
  return `https://poe.ninja/poe2/api/economy/${path}?${new URLSearchParams({ league, type })}`;
}

/** How many Exalted / Chaos Orbs one Divine Orb is worth. */
export function readRates(currency: NinjaExchange) {
  const value = (id: string) => currency.lines.find((l) => l.id === id)?.primaryValue;
  const exalted = value("exalted");
  const chaos = value("chaos");
  if (!exalted || !chaos) throw new Error("Could not read Exalted/Chaos rates from poe.ninja");
  return { exalted: Math.round(1 / exalted), chaos: Number((1 / chaos).toFixed(2)) };
}

/** Price of one item in Divine Orbs, by name. */
export function readExchange(data: NinjaExchange): Record<string, number> {
  const names = new Map(data.items.map((i) => [i.id, i.name]));
  const out: Record<string, number> = {};
  for (const l of data.lines) {
    const name = names.get(l.id);
    if (name && l.primaryValue > 0) out[name] = Number(l.primaryValue.toPrecision(3));
  }
  return out;
}

/**
 * Several lines per unique (Runeforged/Runemastered bases, corrupted copies): keeps the plain, uncorrupted one with the
 * most listings.
 */
export function readUniques(data: NinjaStash): UniquePrices {
  const out: UniquePrices = {};
  for (const l of data.lines) {
    if (l.corrupted || /^(Runeforged|Runemastered) /.test(l.baseType ?? "")) continue;
    const prev = out[l.name];
    if (!prev || l.listingCount > prev.listings) out[l.name] = { div: Number(l.primaryValue.toPrecision(4)), listings: l.listingCount };
  }
  return out;
}
