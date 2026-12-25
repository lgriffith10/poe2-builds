"use client";

// Game-style hover cards for gems, uniques and crafting currencies.
// The server embeds each link's data in a `data-tip` attribute (see lib/tips.ts); TipScope listens for hover/focus
// on those links anywhere inside it and shows one positioned card.
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { RefTip } from "@/lib/types";

const GAP = 10;
const MARGIN = 12;

const GEM_TYPE: Record<Extract<RefTip, { kind: "gem" }>["type"], string> = {
  active: "Skill Gem",
  support: "Support Gem",
  spirit: "Spirit Gem",
};

/** Rendered guide Markdown whose [[Name]] references show hover cards. */
export function RefTooltips({ html, className }: { html: string; className?: string }) {
  return (
    <TipScope>
      <section className={className} dangerouslySetInnerHTML={{ __html: html }} />
    </TipScope>
  );
}

/** Shows a hover card for every `[data-tip]` link or Atlas node inside it. Do not nest scopes. */
export function TipScope({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const id = useId();
  const [tip, setTip] = useState<{ data: RefTip; anchor: HTMLElement } | null>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // Holds the scope and its card.
    const holder = el.parentElement!;
    // The card stays while the pointer goes to it, so it can be read zoomed in or selected.
    let leaving = 0;
    const later = () => {
      window.clearTimeout(leaving);
      leaving = window.setTimeout(() => setTip(null), 120);
    };
    const show = (e: Event) => {
      if (card.current?.contains(e.target as Node)) return window.clearTimeout(leaving);
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-tip]");
      if (!a || !el.contains(a)) return;
      window.clearTimeout(leaving);
      try {
        setTip({ data: JSON.parse(a.dataset.tip!) as RefTip, anchor: a });
      } catch {
        setTip(null);
      }
    };
    const hide = (e: Event) => {
      const a = (e.target as HTMLElement).closest("[data-tip]");
      const next = (e as MouseEvent).relatedTarget as Node | null;
      if (card.current?.contains(e.target as Node) ? !card.current.contains(next) : a && !a.contains(next)) later();
    };
    // Escape closes the card first; a second one reaches what is under it (the in-game view).
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !card.current) return;
      e.stopPropagation();
      setTip(null);
    };
    window.addEventListener("keydown", onKey, true);
    holder.addEventListener("mouseover", show);
    holder.addEventListener("mouseout", hide);
    el.addEventListener("focusin", show);
    el.addEventListener("focusout", hide);
    // Focusing a link can scroll the page: its card follows it. A card opened by the pointer closes.
    const clear = () => setTip((t) => (t && t.anchor === document.activeElement ? { ...t } : null));
    window.addEventListener("scroll", clear, { passive: true });
    return () => {
      window.clearTimeout(leaving);
      window.removeEventListener("keydown", onKey, true);
      holder.removeEventListener("mouseover", show);
      holder.removeEventListener("mouseout", hide);
      el.removeEventListener("focusin", show);
      el.removeEventListener("focusout", hide);
      window.removeEventListener("scroll", clear);
    };
  }, []);

  useEffect(() => {
    if (!tip) return;
    tip.anchor.setAttribute("aria-describedby", id);
    return () => tip.anchor.removeAttribute("aria-describedby");
  }, [tip, id]);

  // Place the card above the link, or below it when there is no room; keep it inside the viewport.
  useLayoutEffect(() => {
    if (!tip || !card.current) return setPos(null);
    const a = tip.anchor.getBoundingClientRect();
    const { width, height } = card.current.getBoundingClientRect();
    const left = Math.min(Math.max(a.left + a.width / 2 - width / 2, MARGIN), window.innerWidth - width - MARGIN);
    const above = a.top - GAP - height;
    const top = above >= MARGIN ? above : Math.min(a.bottom + GAP, window.innerHeight - height - MARGIN);
    setPos({ left, top });
  }, [tip]);

  return (
    <>
      <div ref={root} className={className}>
        {children}
      </div>
      {tip && (
        <div
          ref={card}
          id={id}
          role="tooltip"
          // Game text is in English on every page; glossary terms are translated.
          lang={tip.data.kind === "term" ? undefined : "en"}
          className="poe-tip fixed z-50 w-80 max-w-[calc(100vw-1.5rem)]"
          style={pos ? { left: pos.left, top: pos.top } : { left: 0, top: 0, visibility: "hidden" }}
        >
          {tip.data.kind === "gem" ? (
            <GemCard gem={tip.data} />
          ) : tip.data.kind === "unique" ? (
            <UniqueCard item={tip.data} />
          ) : tip.data.kind === "atlas" ? (
            <AtlasCard node={tip.data} />
          ) : tip.data.kind === "term" ? (
            <TermCard term={tip.data} />
          ) : (
            <CurrencyCard item={tip.data} />
          )}
        </div>
      )}
    </>
  );
}

function AtlasCard({ node }: { node: Extract<RefTip, { kind: "atlas" }> }) {
  return (
    <>
      <div className="poe-tip-head poe-tip-head-currency">
        <span className="poe-tip-name">{node.name}</span>
      </div>
      <div className="poe-tip-body">
        {node.requires && <p className="poe-tip-prop">Requires {node.requires.replace(/\.$/, "")}</p>}
        {node.level && <p className="poe-tip-prop">Applies to level {node.level}+ areas</p>}
        {(node.requires || node.level) && <hr className="poe-tip-sep poe-tip-sep-currency" />}
        {node.stats.map((l) => (
          <p key={l} className="poe-tip-mod mb-1">
            {l}
          </p>
        ))}
        {node.options && (
          <>
            <hr className="poe-tip-sep poe-tip-sep-currency" />
            <p className="poe-tip-prop">Choose one</p>
            <ul className="mt-1 space-y-1.5">
              {node.options.map((o) => (
                <li key={o} className="poe-tip-desc whitespace-pre-line">
                  {o}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  );
}

function TermCard({ term }: { term: Extract<RefTip, { kind: "term" }> }) {
  return (
    <>
      <div className="poe-tip-head">
        <span className="poe-tip-name">{term.name}</span>
      </div>
      <div className="poe-tip-body">
        <p className="poe-tip-desc text-left">{term.text}</p>
      </div>
    </>
  );
}

function GemCard({ gem }: { gem: Extract<RefTip, { kind: "gem" }> }) {
  const tags = gem.tags.filter((t) => t !== "support" && !["strength", "dexterity", "intelligence"].includes(t));
  const multi = (gem.sets?.length ?? 0) > 1;
  return (
    <>
      <div className="poe-tip-head poe-tip-head-gem">
        <span className="poe-tip-name">{gem.name}</span>
      </div>
      <div className="poe-tip-body">
        <div className="flex items-center gap-3">
          {gem.icon && (
            <img src={gem.icon} alt="" width={44} height={44} className="h-11 w-11 shrink-0 object-contain" />
          )}
          <div className="text-left">
            {tags.length > 0 && <p className="poe-tip-tags">{tags.map(cap).join(", ")}</p>}
            <p className="poe-tip-prop">
              {GEM_TYPE[gem.type]} <span className="text-white">· Tier {gem.tier}</span>
              {gem.type !== "support" && (gem.sets || gem.props) ? <span> · Level 20</span> : null}
            </p>
          </div>
        </div>
        {gem.props && (
          <>
            <hr className="poe-tip-sep poe-tip-sep-gem" />
            <Props props={gem.props} />
          </>
        )}
        {(gem.desc ?? gem.text) && (
          <>
            <hr className="poe-tip-sep poe-tip-sep-gem" />
            <p className="poe-tip-desc">{gem.desc ?? gem.text}</p>
          </>
        )}
        {gem.sets?.map((set, i) => (
          <div key={i}>
            <hr className="poe-tip-sep poe-tip-sep-gem" />
            {multi && set.label && <p className="poe-tip-set">{set.label}</p>}
            {set.props && <Props props={set.props} />}
            {set.lines.map((l) => (
              <p key={l} className="poe-tip-mod">
                {l}
              </p>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

function Props({ props }: { props: [string, string][] }) {
  return (
    <>
      {props.map(([k, v]) => (
        <p key={k} className="poe-tip-prop">
          {k}: <span className="text-white">{v}</span>
        </p>
      ))}
    </>
  );
}

function UniqueCard({ item }: { item: Extract<RefTip, { kind: "unique" }> }) {
  const kind = item.category.split(":").pop()!.trim();
  return (
    <>
      <div className="poe-tip-head poe-tip-head-unique">
        <span className="poe-tip-name">{item.name}</span>
        <span className="poe-tip-name">{item.base}</span>
      </div>
      <div className="poe-tip-body">
        {item.icon && <img src={item.icon} alt="" className="mx-auto mb-2 max-h-20 object-contain" />}
        <p className="poe-tip-prop">{kind}</p>
        {item.level != null && (
          <p className="poe-tip-prop">
            Requires Level <span className="text-white">{item.level}</span>
          </p>
        )}
        {item.implicits.length > 0 && (
          <>
            <hr className="poe-tip-sep poe-tip-sep-unique" />
            {item.implicits.map((m) => (
              <p key={m} className="poe-tip-mod">
                {m}
              </p>
            ))}
          </>
        )}
        {item.mods.length > 0 && (
          <>
            <hr className="poe-tip-sep poe-tip-sep-unique" />
            {item.mods.map((m) => (
              <p key={m} className="poe-tip-mod">
                {m}
              </p>
            ))}
          </>
        )}
      </div>
    </>
  );
}

/** In-game style card of a crafting consumable: description, directions, essence or socket effects. */
export function CurrencyCard({
  item,
  children,
}: {
  item: Omit<Extract<RefTip, { kind: "currency" }>, "kind">;
  /** Extra lines under the game text (e.g. the simulator's note). */
  children?: ReactNode;
}) {
  return (
    <>
      <div className="poe-tip-head poe-tip-head-currency">
        <span className="poe-tip-name">{item.name}</span>
      </div>
      <div className="poe-tip-body">
        {item.icon && <img src={item.icon} alt="" width={48} height={48} className="mx-auto mb-1 h-12 w-12 object-contain" />}
        {item.essence?.map((e) => (
          <p key={e.text} className="poe-tip-prop">
            {e.classes.join(", ")}: <span className="poe-tip-mod">{e.text}</span>
          </p>
        ))}
        {item.socket?.map((s) => (
          <p key={s.slots.join()} className="poe-tip-prop">
            {s.slots.map(cap).join(", ")}: <span className="poe-tip-mod whitespace-pre-line">{s.lines.join("\n")}</span>
          </p>
        ))}
        {item.description && (
          <>
            {(item.essence || item.socket) && <hr className="poe-tip-sep poe-tip-sep-currency" />}
            <p className="poe-tip-desc whitespace-pre-line">{item.description}</p>
          </>
        )}
        {item.directions && (
          <>
            <hr className="poe-tip-sep poe-tip-sep-currency" />
            <p className="poe-tip-prop whitespace-pre-line">{item.directions}</p>
          </>
        )}
        {children}
      </div>
    </>
  );
}

const cap = (s: string) => s.replace(/(^|[\s_-])\w/g, (c) => c.toUpperCase()).replace(/_/g, " ");
