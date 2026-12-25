#!/usr/bin/env node
// Snapshots unique item and crafting currency prices from poe.ninja into src/data/generated/prices.json (committed, read at build time).
// Values are in Divine Orbs; the exchange rates to Exalted and Chaos Orbs are stored with them.
// Uniques and crafting consumables are priced: rare items have no meaningful single price.
//
// Usage: node scripts/sync-prices.mjs [League name]   (default: the league of the ladder snapshot)

import fs from "node:fs/promises";
import path from "node:path";
import { economy } from "./ninja-lib.mjs";
import { EXCHANGE_TYPES, UNIQUE_TYPES, readExchange, readRates, readUniques } from "../src/lib/ninja-prices.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "src", "data", "generated", "prices.json");
const ICONS = path.join(ROOT, "public", "img", "currency");
const ladder = JSON.parse(await fs.readFile(path.join(ROOT, "src", "data", "generated", "ladder.json"), "utf8"));
const LEAGUE = process.argv[2] ?? ladder.league;

const currency = await economy(LEAGUE, "exchange", "Currency");
const rates = readRates(currency);

// Currency art for the price chips (poe.ninja serves it from the official CDN).
for (const id of ["divine", "exalted", "chaos"]) {
  const item = currency.core.items.find((i) => i.id === id);
  const file = path.join(ICONS, `price-${id}.png`);
  try {
    await fs.access(file);
  } catch {
    if (item?.image) await fs.writeFile(file, Buffer.from(await (await fetch(`https://web.poecdn.com${item.image}`)).arrayBuffer()));
  }
}

const uniques = {};
for (const type of UNIQUE_TYPES) {
  const data = await economy(LEAGUE, "stash", type);
  Object.assign(uniques, readUniques(data));
  console.log(`  ${type}: ${data.lines.length} lines`);
}

const currencies = {};
for (const type of EXCHANGE_TYPES) {
  const data = type === "Currency" ? currency : await economy(LEAGUE, "exchange", type);
  Object.assign(currencies, readExchange(data));
  console.log(`  ${type}: ${data.lines.length} lines`);
}

const prices = {
  source: "poe.ninja",
  league: LEAGUE,
  fetchedAt: new Date().toISOString().slice(0, 10),
  rates,
  uniques,
  currency: currencies,
};
await fs.writeFile(OUT, JSON.stringify(prices, null, 1) + "\n");
console.log(`wrote ${path.relative(ROOT, OUT)}: ${Object.keys(uniques).length} uniques, ${Object.keys(currencies).length} currencies, 1 divine = ${prices.rates.exalted} exalted`);
