"use client";

import { useSyncExternalStore } from "react";
import { useI18n } from "@/i18n/client";
import { liveTag, type LivePrices, type PriceTag } from "@/lib/price-tag";

// One copy of the live prices for the whole tab: loaded when the first price shows, then refreshed while prices are on
// screen. Until then, and whenever the route fails, components keep the snapshot price they were rendered with.
const REFRESH_MS = 5 * 60_000;
let current: LivePrices | null = null;
let loadedAt = 0;
let loading = false;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

async function refresh() {
  if (loading || document.hidden || Date.now() - loadedAt < REFRESH_MS) return;
  loading = true;
  try {
    const res = await fetch("/api/prices");
    if (res.ok) {
      current = (await res.json()) as LivePrices;
      listeners.forEach((l) => l());
    }
  } catch {
    // Offline or blocked: the prices already shown stay.
  } finally {
    loadedAt = Date.now();
    loading = false;
  }
}

function subscribe(listener: () => void) {
  if (!listeners.size) {
    timer = setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
  }
  listeners.add(listener);
  refresh();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    }
  };
}

/** Live prices, or null until they are loaded. */
export const useLivePrices = () => useSyncExternalStore(subscribe, () => current, () => null);

/** "19 [exalted icon]" at the live price, without any frame. */
export function PriceAmount({ tag, size = 16 }: { tag: PriceTag; size?: number }) {
  const { lang } = useI18n();
  const now = liveTag(tag, useLivePrices(), lang);
  return (
    <>
      {now.amount}
      <img src={now.icon} alt={now.unit === "divine" ? "Divine Orb" : "Exalted Orb"} width={size} height={size} style={{ width: size, height: size }} />
    </>
  );
}

/** Source line of the prices: `text` has {league} and {date}; the date becomes the time of the live prices. */
export function PriceNote({ text, league, date }: { text: string; league: string; date: string }) {
  const { lang, fmt } = useI18n();
  const live = useLivePrices();
  const when = live ? new Date(live.updatedAt).toLocaleString(lang === "fr" ? "fr-FR" : "en-US", { dateStyle: "medium", timeStyle: "short" }) : date;
  return <>{fmt(text, { league, date: when })}</>;
}
