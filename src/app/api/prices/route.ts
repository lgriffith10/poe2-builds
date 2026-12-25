import { connection } from "next/server";
import { getLivePrices } from "@/lib/live-prices";
import { prices } from "@/lib/prices";

// Live poe.ninja prices for the league of the snapshot. Takes no parameter, so visitors cannot make it call anything
// else, and answers are cached here and by the CDN: poe.ninja sees a few requests per ten minutes, whatever the traffic.
export async function GET() {
  // Request time only: the build must not need the network.
  await connection();
  const live = await getLivePrices(prices.league);
  if (!live) return Response.json({ error: "poe.ninja is unavailable" }, { status: 503, headers: { "cache-control": "no-store" } });
  return Response.json(live, { headers: { "cache-control": "public, max-age=60, s-maxage=300, stale-while-revalidate=300" } });
}
