"use client";

import { useEffect, useMemo, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { atlasNeighbours, drawAtlasTree, type AtlasTree } from "@/lib/atlas-svg";
import { TipScope } from "./ref-tooltips";

const NONE = { taken: new Set<number>(), numbers: new Map<number, number>() };

/** The nodes still joined to the root. */
function joined(tree: AtlasTree, adj: Map<number, number[]>, taken: ReadonlySet<number>): Set<number> {
  const kept = new Set([tree.root]);
  const queue = [tree.root];
  while (queue.length)
    for (const n of adj.get(queue.shift()!)!) {
      if (!taken.has(n) || kept.has(n)) continue;
      kept.add(n);
      queue.push(n);
    }
  return kept;
}

/** The shortest way from the taken nodes to `id`, itself included. */
function wayTo(adj: Map<number, number[]>, taken: ReadonlySet<number>, id: number): number[] {
  const from = new Map<number, number>([[id, -1]]);
  const queue = [id];
  while (queue.length) {
    const at = queue.shift()!;
    if (taken.has(at)) {
      const way: number[] = [];
      for (let n = from.get(at)!; n !== -1; n = from.get(n)!) way.push(n);
      return way;
    }
    for (const n of adj.get(at)!) {
      if (from.has(n)) continue;
      from.set(n, at);
      queue.push(n);
    }
  }
  return [];
}

/**
 * An Atlas tree whose nodes can be taken and given back: taking one takes the way to it, giving one back also gives
 * back what it held. The drawing is made once; only its classes and numbers follow `taken` and `numbers`.
 * Keyboard: one tab stop, arrows move to the nearest node that way, Space or Enter takes it.
 */
export function AtlasBoard({
  tree,
  name,
  taken,
  numbers,
  onChange,
}: {
  tree: AtlasTree;
  name: string;
  taken: ReadonlySet<number>;
  numbers: ReadonlyMap<number, number>;
  onChange: (taken: Set<number>) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const adj = useMemo(() => atlasNeighbours(tree), [tree]);
  const drawing = useMemo(() => ({ __html: drawAtlasTree(tree, name, { ...NONE, interactive: true }) }), [tree, name]);

  useEffect(() => {
    const el = box.current!;
    for (const g of el.querySelectorAll<SVGGElement>("[data-node]")) {
      const id = Number(g.dataset.node);
      const step = taken.has(id) ? numbers.get(id) : undefined;
      g.classList.toggle("on", taken.has(id));
      g.setAttribute("aria-checked", String(taken.has(id)));
      const badge = g.querySelector(".at-badge")!;
      badge.toggleAttribute("display", false);
      if (!step) badge.setAttribute("display", "none");
      badge.querySelector("text")!.textContent = step ? String(step) : "";
    }
    for (const p of el.querySelectorAll<SVGPathElement>("[data-a]")) p.classList.toggle("on", taken.has(Number(p.dataset.a)) && taken.has(Number(p.dataset.b)));
    if (!el.querySelector('[data-node][tabindex="0"]')) el.querySelector(`[data-node="${adj.get(tree.root)![0]}"]`)?.setAttribute("tabindex", "0");
  }, [drawing, taken, numbers, adj, tree]);

  const toggle = (id: number) => {
    const next = new Set(taken);
    if (next.delete(id)) return onChange(joined(tree, adj, next));
    for (const n of wayTo(adj, taken, id)) next.add(n);
    onChange(next);
  };
  const nodeOf = (target: EventTarget) => (target as Element).closest<SVGGElement>("[data-node]");
  const focus = (g: SVGGElement) => {
    box.current!.querySelector('[data-node][tabindex="0"]')?.setAttribute("tabindex", "-1");
    g.setAttribute("tabindex", "0");
    g.focus();
  };
  const onClick = (e: MouseEvent) => {
    const g = nodeOf(e.target);
    if (g) toggle(Number(g.dataset.node));
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const g = nodeOf(e.target);
    if (!g) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      return toggle(Number(g.dataset.node));
    }
    const dir = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (!dir) return;
    e.preventDefault();
    const at = tree.nodes[g.dataset.node!];
    let best: { id: string; cost: number } | null = null;
    for (const [id, n] of Object.entries(tree.nodes)) {
      if (n.kind === "root") continue;
      const along = (n.x - at.x) * dir[0] + (n.y - at.y) * dir[1];
      const aside = Math.abs((n.x - at.x) * dir[1] + (n.y - at.y) * dir[0]);
      if (along > 1 && along >= aside && (!best || along + 2 * aside < best.cost)) best = { id, cost: along + 2 * aside };
    }
    if (best) focus(box.current!.querySelector<SVGGElement>(`[data-node="${best.id}"]`)!);
  };

  return (
    <TipScope>
      <div ref={box} className="atlas-tree atlas-board" onClick={onClick} onKeyDown={onKeyDown} dangerouslySetInnerHTML={drawing} />
    </TipScope>
  );
}
