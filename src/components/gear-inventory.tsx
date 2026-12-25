"use client";

import { useRef, useState, useId, type ReactNode } from "react";
import { useGearStage } from "./gear-stage";
import { PriceAmount } from "./live-prices";
import { AffixMark } from "./affix-mark";
import { BaseAffixes } from "./affix-table";
import { NewTab } from "./ui";
import { useI18n } from "@/i18n/client";
import { pickWithArrows } from "@/lib/a11y";
import type { AffixSide } from "@/lib/affix";
import type { PriceTag } from "@/lib/price-tag";
import type { TradeSearch } from "@/lib/trade";
import { useTradeLevel } from "@/lib/trade-level";
import type { GearSlot, GearStage } from "@/lib/types";
import { WEAPON_SET_COLORS } from "@/lib/weapon-sets";

/** One augment socketed in an item: a named rune / soul core / idol, or a bare effect line nothing matched. */
export interface SocketedRune {
  /** How many sockets hold it. */
  count: number;
  name: string | null;
  effect: string;
  icon: string | null;
  /** Currency wiki page. */
  href: string | null;
  price: PriceTag | null;
}

export interface InventoryItem {
  slot: GearSlot;
  slotLabel: string;
  /** Unique name, or "Rare <base>" for rares. */
  title: string;
  kind: "unique" | "rare";
  base: string | null;
  icon: string | null;
  implicits: string[];
  mods: string[];
  /** Prefix or suffix, for each of `mods` (empty for uniques). */
  affixes: (AffixSide | null)[];
  /** Page of the base with every modifier it can roll (rares). */
  baseHref: string | null;
  /** Rares from a written guide: `mods` are listed by priority, most important first. */
  ranked: boolean;
  /** Socketed runes, soul cores and idols. */
  runes: SocketedRune[];
  /** Ladder popularity for this slot among characters of the build (% of characters). */
  ladder: { name: string; pct: number }[];
  /** "Grants Skill: …" line for bases that come with a skill (uniques list it in their mods). */
  grants: string | null;
  /** Crafting simulator link (base + listed modifiers as goals) for rares. */
  craft: string | null;
  /** "Grants Skill: Level # …" lines for skills the build takes from this rare's base (higher level is better). */
  grantsUsed: string[];
  /** Prefilled official trade site search for this item, or null. */
  trade: TradeSearch | null;
  note: string | null;
  /** Market price for uniques (poe.ninja), null when unknown or for rares. */
  price: PriceTag | null;
}

export interface InventoryStage {
  id: GearStage | "default";
  label: string;
  items: InventoryItem[];
  /** Sum of the uniques' prices in this stage. */
  total: PriceTag | null;
}

/** Small "19 [exalted icon]" chip. */
export function Price({ tag }: { tag: PriceTag }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-line bg-black/40 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-ink">
      ≈ <PriceAmount tag={tag} />
    </span>
  );
}

/** Link to the trade site with the search prefilled; the level, when given, caps the required level. */
export function tradeUrl(t: TradeSearch, level: number | null) {
  const query = t.query as { filters?: object };
  const q = level ? { ...query, filters: { ...query.filters, req_filters: { filters: { lvl: { max: level } } } } } : query;
  return `https://www.pathofexile.com/trade2/search/poe2/${encodeURIComponent(t.league)}?q=${encodeURIComponent(JSON.stringify({ query: q, sort: t.sort ?? { price: "asc" } }))}`;
}

/** One socket per augment (a named rune repeated `count` times), at most 6. */
const sockets = (runes: SocketedRune[]) => runes.flatMap((r) => Array.from({ length: r.count }, () => r)).slice(0, 6);

/** Round socket holding a rune icon (or a gold dot when the augment is only known by its effect). */
function Socket({ rune, size }: { rune: SocketedRune; size: "sm" | "md" }) {
  const box = size === "sm" ? "h-6 w-6" : "h-10 w-10";
  return (
    <span
      className={`${box} inline-flex shrink-0 items-center justify-center rounded-full border border-[#c8b47a]/70 bg-[radial-gradient(circle,#2c353d_0%,#0e1114_75%)] shadow-[0_0_4px_rgba(200,180,122,0.35)]`}
    >
      {rune.icon ? (
        <img src={rune.icon} alt="" loading="lazy" className="h-[85%] w-[85%] object-contain" />
      ) : (
        <span className="h-1/3 w-1/3 rounded-full bg-[#c8b47a]" />
      )}
    </span>
  );
}

/** Grid placement of each slot, mirroring the in-game equipment panel (8 columns x 7 rows). */
const PLACEMENT: Record<GearSlot, string> = {
  weapon: "col-start-1 col-span-2 row-start-2 row-span-4",
  offhand: "col-start-7 col-span-2 row-start-2 row-span-4",
  // Weapon set II takes the same cells; a I / II switch above the weapon swaps them, like in game.
  weapon2: "col-start-1 col-span-2 row-start-2 row-span-4",
  offhand2: "col-start-7 col-span-2 row-start-2 row-span-4",
  helmet: "col-start-4 col-span-2 row-start-1 row-span-2",
  amulet: "col-start-6 row-start-2",
  body: "col-start-4 col-span-2 row-start-3 row-span-3",
  ring1: "col-start-3 row-start-4",
  ring2: "col-start-6 row-start-4",
  gloves: "col-start-1 col-span-2 row-start-6 row-span-2",
  belt: "col-start-4 col-span-2 row-start-6",
  boots: "col-start-7 col-span-2 row-start-6 row-span-2",
};
const ORDER: GearSlot[] = ["weapon", "helmet", "body", "offhand", "gloves", "boots", "amulet", "ring1", "ring2", "belt"];

export function GearInventory({
  stages,
  slotLabels,
  weaponSetsLabel = "Weapon sets",
  weaponLabels = { set1: "Weapon Set I", set2: "Weapon Set II" },
  labels = {
    runes: "Socketed",
    ladder: "On the ladder",
    craft: "Craft this item",
    trade: "Search on trade",
    tradeLevel: "My level",
    close: "Close",
    priority: "By priority",
    required: "required on trade",
    anyOf: "at least one on trade",
  },
  hint,
  priceLabels,
}: {
  stages: InventoryStage[];
  slotLabels: Record<GearSlot, string>;
  weaponSetsLabel?: string;
  /** Weapon set switch under the inventory. */
  weaponLabels?: { set1: string; set2: string };
  /** Section titles in the item panel. */
  labels?: {
    runes: string;
    ladder: string;
    craft: string;
    trade: string;
    tradeLevel: string;
    close: string;
    priority: string;
    required: string;
    anyOf: string;
  };
  hint: string;
  /** Label of the stage total, and the source line of the prices. */
  priceLabels: { stageTotal: string; note: ReactNode };
}) {
  const { t } = useI18n();
  const uid = useId();
  const [stageIndex, setStageIndex] = useGearStage();
  const stage = stages[stageIndex];
  const bySlot = new Map(stage.items.map((it) => [it.slot, it]));
  const [selected, setSelected] = useState<GearSlot>(stage.items[0]?.slot ?? "weapon");
  const current = bySlot.get(selected) ?? bySlot.get("weapon") ?? stage.items[0];
  const hasSwap = bySlot.has("weapon2") || bySlot.has("offhand2");
  const [swapState, setSwap] = useState(false);
  const [level, changeLevel] = useTradeLevel();
  // The item card opens in a modal <dialog> (Escape and a click on the backdrop close it).
  const dialog = useRef<HTMLDialogElement>(null);
  const open = (slot: GearSlot) => {
    pick(slot);
    dialog.current?.showModal();
  };
  // Weapon set II is only shown where the stage has one.
  const swap = hasSwap && swapState;
  const shownSlot = (slot: GearSlot): GearSlot =>
    swap && (slot === "weapon" || slot === "offhand") ? (slot === "weapon" ? "weapon2" : "offhand2") : slot;
  const pick = (slot: GearSlot) => {
    setSelected(slot);
    if (slot === "weapon2" || slot === "offhand2") setSwap(true);
    else if (slot === "weapon" || slot === "offhand") setSwap(false);
  };
  // Changing stage keeps the slot being looked at when the new stage has it (set II falls back to set I).
  const changeStage = (i: number) => {
    const next = new Set(stages[i].items.map((it) => it.slot));
    setStageIndex(i);
    if (!next.has(selected)) {
      const alt = selected === "weapon2" ? "weapon" : selected === "offhand2" ? "offhand" : null;
      setSelected(alt && next.has(alt) ? alt : next.has("weapon") ? "weapon" : (stages[i].items[0]?.slot ?? "weapon"));
    }
    if (!next.has("weapon2") && !next.has("offhand2")) setSwap(false);
  };
  return (
    <div>
      {stages.length > 1 && (
        <div role="tablist" aria-label={t.common.gear} onKeyDown={pickWithArrows} className="mb-4 inline-flex flex-wrap gap-1 rounded-lg border border-line p-1">
          {stages.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`${uid}-${i}`}
              aria-controls={`${uid}-panel`}
              tabIndex={i === stageIndex ? 0 : -1}
              aria-selected={i === stageIndex}
              onClick={() => changeStage(i)}
              className={`rounded-md px-3 py-1.5 text-sm ${i === stageIndex ? "bg-surface-2 text-accent" : "text-muted hover:text-ink"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
      {stage.total && (
        <p className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted">
          {priceLabels.stageTotal}
          <Price tag={stage.total} />
          <span className="text-xs text-faint">{priceLabels.note}</span>
        </p>
      )}
      <div {...(stages.length > 1 && { id: `${uid}-panel`, role: "tabpanel", "aria-labelledby": `${uid}-${stageIndex}` })}>
        <div className="grid items-start gap-x-10 gap-y-6 lg:grid-cols-[25rem_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-md rounded-xl border border-line bg-[radial-gradient(ellipse_at_center,#28313a_0%,#161b1f_80%)] p-3">
          <div className="grid aspect-[8/7] grid-cols-8 grid-rows-7 gap-1.5">
            {ORDER.map((base) => {
              const slot = shownSlot(base);
              const it = bySlot.get(slot);
              const active = it && current?.slot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={!it}
                  onClick={() => it && open(slot)}
                  aria-label={it ? `${slotLabels[slot]}: ${it.title}` : slotLabels[slot]}
                  className={`${PLACEMENT[slot]} relative flex cursor-pointer disabled:cursor-default items-center justify-center overflow-hidden rounded-md border bg-black/40 transition ${
                    !it
                      ? "border-line/60"
                      : it.kind === "unique"
                        ? "border-unique/50 bg-[radial-gradient(circle,rgba(201,132,74,0.18),transparent_70%)] hover:border-unique"
                        : "border-[#e8d77a]/35 bg-[radial-gradient(circle,rgba(232,215,122,0.10),transparent_70%)] hover:border-[#e8d77a]/80"
                  } ${active ? "ring-2 ring-accent" : ""}`}
                >
                  {it?.icon ? (
                    <img src={it.icon} alt="" loading="lazy" className="h-full w-full object-contain p-0.5" />
                  ) : (
                    <span className={`px-0.5 text-center text-xs leading-tight ${it ? "text-[#e8d77a]" : "text-faint"}`}>
                      {it ? it.title : slotLabels[slot]}
                    </span>
                  )}
                  {it && it.runes.length > 0 && (
                    <span className="pointer-events-none absolute inset-x-0 bottom-0.5 flex flex-wrap justify-center gap-0.5">
                      {sockets(it.runes).map((r, i) => (
                        <Socket key={i} rune={r} size="sm" />
                      ))}
                    </span>
                  )}
                  {hasSwap && (base === "weapon" || base === "offhand") && (
                    <span
                      className="absolute left-1 top-1 rounded px-1 font-display text-xs font-bold text-black"
                      style={{ background: WEAPON_SET_COLORS[swap ? 2 : 1].main }}
                    >
                      {swap ? "II" : "I"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {/* Set II takes the same two cells as set I, like in game. */}
          {hasSwap && (
            <div className="mt-3 flex gap-2" role="group" aria-label={weaponSetsLabel}>
              {([1, 2] as const).map((set) => {
                const on = (set === 2) === swap;
                return (
                  <button
                    key={set}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSwap(set === 2)}
                    className={`flex-1 rounded-md border px-2 py-1.5 text-sm ${on ? "bg-surface-2" : "hover:bg-surface-2"}`}
                    style={{ color: WEAPON_SET_COLORS[set].light, borderColor: on ? WEAPON_SET_COLORS[set].main : "var(--color-line)" }}
                  >
                    {set === 1 ? weaponLabels.set1 : weaponLabels.set2}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* The same pieces in words: what to wear or look for, without opening each card. */}
        <ul className="divide-y divide-line border-y border-line">
          {stage.items.map((it) => (
            <li key={it.slot}>
              <button type="button" onClick={() => open(it.slot)} className="grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-4 px-2 py-2.5 text-left hover:bg-surface">
                {it.icon ? <img src={it.icon} alt="" loading="lazy" className="h-10 w-10 object-contain" /> : <span />}
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2.5">
                    <span className={`font-semibold ${it.kind === "unique" ? "text-unique" : "text-[#e8d77a]"}`}>{it.title}</span>
                    <span className="text-sm text-faint">{it.slotLabel}</span>
                  </span>
                  {it.kind === "rare" && it.mods.length > 0 && <span className="block text-sm text-muted">{it.mods.slice(0, 3).join(", ")}</span>}
                </span>
                {it.price && <Price tag={it.price} />}
              </button>
            </li>
          ))}
        </ul>
        </div>

        <dialog
          ref={dialog}
          aria-label={current?.title}
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          className="m-auto max-h-[90vh] w-[min(94vw,56rem)] overflow-y-auto rounded-xl bg-transparent p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        >
        {current && (
          <div className="relative rounded-xl border border-line-strong bg-surface shadow-2xl shadow-black/60">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={labels.close}
              className="absolute right-2 top-2 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-lg text-muted hover:bg-surface-2 hover:text-ink"
            >
              ×
            </button>
            <div className="md:flex">
            {/* The item at full size, with its sockets, like the in-game item art. */}
            <div
              className={`flex flex-col items-center justify-center gap-3 rounded-t-xl border-b border-line p-6 md:w-64 md:shrink-0 md:rounded-l-xl md:rounded-tr-none md:border-b-0 md:border-r ${
                current.kind === "unique"
                  ? "bg-[radial-gradient(circle,rgba(201,132,74,0.22),transparent_70%)]"
                  : "bg-[radial-gradient(circle,rgba(232,215,122,0.14),transparent_70%)]"
              }`}
            >
              {current.icon ? (
                <img src={current.icon} alt={current.title} className="max-h-72 w-full object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.8)]" />
              ) : (
                <span className={`font-display text-xl ${current.kind === "unique" ? "text-unique" : "text-[#e8d77a]"}`}>{current.title}</span>
              )}
              {current.runes.length > 0 && (
                <span className="flex flex-wrap justify-center gap-1.5">
                  {sockets(current.runes).map((r, i) => (
                    <Socket key={i} rune={r} size="md" />
                  ))}
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
            <div
              className={`rounded-t-xl border-b px-4 py-3 text-center ${
                current.kind === "unique" ? "border-unique/30 bg-unique/10" : "border-[#e8d77a]/25 bg-[#e8d77a]/5"
              }`}
            >
              <p className="text-xs text-faint">{current.slotLabel}</p>
              <p className={`font-display text-xl ${current.kind === "unique" ? "text-unique" : "text-[#e8d77a]"}`}>
                {current.title}
              </p>
              {current.kind === "unique" && current.base && <p className="text-sm text-muted">{current.base}</p>}
              {current.price && (
                <p className="mt-1.5">
                  <Price tag={current.price} />
                </p>
              )}
            </div>
            <div className="space-y-2 px-4 py-3 text-center text-sm">
              {current.grants && <p className="border-b border-line pb-2 font-semibold text-[#c8b47a]">{current.grants}</p>}
              {current.implicits.length > 0 && (
                <ul lang="en" className="space-y-0.5 border-b border-line pb-2 text-mod">
                  {current.implicits.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              )}
              {current.ranked && current.mods.length > 1 ? (
                <div>
                  <ol className="space-y-0.5 text-left text-ink">
                    {current.mods.map((m, i) => {
                      const role = current.trade?.roles[i] ?? null;
                      return (
                        <li key={i} className="flex items-baseline gap-2">
                          <span className="w-4 shrink-0 text-right text-xs font-semibold tabular-nums text-accent">{i + 1}</span>
                          <span className="min-w-0 flex-1">{m}</span>
                          <AffixMark side={current.affixes[i]} />
                          {role && (
                            <span
                              title={role === "required" ? labels.required : labels.anyOf}
                              aria-label={role === "required" ? labels.required : labels.anyOf}
                              className={`shrink-0 text-xs ${role === "required" ? "text-accent" : "text-faint"}`}
                            >
                              {role === "required" ? "◆" : "◇"}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                  <p className="mt-1.5 text-xs text-faint">
                    {labels.priority}
                    {current.trade && current.trade.roles.some(Boolean) && (
                      <>
                        {" · "}
                        <span className="text-accent">◆</span> {labels.required} · ◇ {labels.anyOf}
                      </>
                    )}
                  </p>
                </div>
              ) : (
                <ul className={`space-y-0.5 ${current.kind === "unique" ? "text-mod" : "text-ink"}`}>
                  {current.mods.map((m, i) => (
                    <li key={i}>
                      {m} <AffixMark side={current.affixes[i]} className="ml-1.5" />
                    </li>
                  ))}
                </ul>
              )}
              {current.runes.length > 0 && (
                <div className="border-t border-line pt-2">
                  <p className="text-xs text-faint">
                    {labels.runes}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-left">
                    {current.runes.map((r, i) => (
                      <li key={i} className="flex items-center gap-2.5 rounded-lg border border-[#c8b47a]/20 bg-[#c8b47a]/5 px-2 py-1.5">
                        <Socket rune={r} size="md" />
                        <span className="min-w-0 flex-1">
                          {r.name && (
                            <span className="flex flex-wrap items-baseline gap-x-1.5 text-sm">
                              {r.count > 1 && <span className="font-semibold tabular-nums text-accent">{r.count}×</span>}
                              {r.href ? (
                                <a href={r.href} className="font-semibold text-[#e2cf8f] hover:underline">
                                  {r.name}
                                </a>
                              ) : (
                                <span className="font-semibold text-[#e2cf8f]">{r.name}</span>
                              )}
                            </span>
                          )}
                          {r.effect && <span className={`block text-xs ${r.name ? "text-muted" : "text-[#c8b47a]"}`}>{r.effect}</span>}
                        </span>
                        {r.price && <Price tag={r.price} />}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {current.note && <p className="border-t border-line pt-2 text-xs text-muted">{current.note}</p>}
              {(current.craft || current.trade || current.baseHref) && (
                <p className="flex flex-wrap justify-center gap-2 border-t border-line pt-2">
                  {current.trade && (
                    <span className="inline-flex items-center gap-2">
                      <a
                        href={tradeUrl(current.trade, level)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-accent-soft px-2.5 py-1 text-xs text-accent hover:bg-surface-2"
                      >
                        <span aria-hidden>⇄</span> {labels.trade}
                        <NewTab label={t.common.newTab} />
                      </a>
                      <label className="inline-flex items-center gap-1 text-xs text-muted">
                        {labels.tradeLevel}
                        <input
                          type="number"
                          min={1}
                          max={100}
                          inputMode="numeric"
                          value={level ?? ""}
                          onChange={(e) => changeLevel(e.target.value)}
                          placeholder="—"
                          className="w-12 rounded border border-line bg-black/40 px-1 py-0.5 text-center text-ink"
                        />
                      </label>
                    </span>
                  )}
                  {current.craft && (
                    <a href={current.craft} className="inline-flex items-center gap-1 rounded-md border border-accent-soft px-2.5 py-1 text-xs text-accent hover:bg-surface-2">
                      ⚒ {labels.craft}
                    </a>
                  )}
                  {current.baseHref && (
                    <a href={current.baseHref} className="inline-flex items-center gap-1 rounded-md border border-accent-soft px-2.5 py-1 text-xs text-accent hover:bg-surface-2">
                      {t.affixes.basePage}
                    </a>
                  )}
                </p>
              )}
              {current.ladder.length > 0 && (
                <div className="border-t border-line pt-2 text-left">
                  <p className="text-center text-xs text-faint">{labels.ladder}</p>
                  <ul className="mt-1.5 space-y-1">
                    {current.ladder.map((e) => (
                      <li key={e.name} className="flex items-center gap-2 text-xs">
                        <span className="w-36 shrink-0 truncate text-muted" title={e.name}>
                          {e.name}
                        </span>
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                          <span className="block h-full rounded-full bg-accent/70" style={{ width: `${e.pct}%` }} />
                        </span>
                        <span className="w-9 text-right tabular-nums text-muted">{e.pct}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            </div>
            </div>
            {current.baseHref && current.base && <BaseAffixes key={`${stage.id}-${current.slot}`} base={current.base} mods={current.mods} />}
          </div>
        )}
        </dialog>
      </div>
      <p className="mt-4 max-w-[90ch] text-sm text-faint">{hint}</p>
    </div>
  );
}
