"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n/client";
import type { BuildSummary } from "@/lib/build-summary";
import { artUrl, classStyle, portraitUrl } from "@/lib/classes";
import { BuildRow } from "./build-row";

const SHOWN = 5;
/** Distance from the centre of the wheel to the class portraits, in % of its width. */
const ORBIT = 41;

/** What a build takes on the passive tree, as path data (lib/tree-lines.ts). */
export interface TreeRoute {
  lines: string;
  dots: string;
}

/**
 * Home page: the class selection, at the heart of the passive tree. Each class stands where it starts on the tree;
 * picking one shows its illustration and lists its builds. The build in front lights up its own path on the tree.
 */
export function ClassWheel({
  classes,
  builds,
  routes,
  viewBox,
}: {
  /** `angle`: clockwise from the top, in radians. */
  classes: { name: string; angle: number }[];
  builds: BuildSummary[];
  routes: Record<string, TreeRoute>;
  viewBox: string;
}) {
  const { t, fmt, path } = useI18n();
  const [picked, setPicked] = useState<string | null>(null);
  const [pointed, setPointed] = useState<string | null>(null);
  const ofClass = picked ? builds.filter((b) => b.className === picked) : builds;
  const shown = ofClass.slice(0, SHOWN);

  const pointedBuild = shown.find((b) => b.slug === pointed);
  const lit = pointedBuild ?? shown[0];
  const front = pointedBuild?.ascendancy ?? picked ?? lit.ascendancy;
  const route = routes[lit.slug];
  // Every illustration the list can bring up, stacked so they cross-fade.
  const stack = [...new Set([...(picked ? [picked] : []), ...shown.map((b) => b.ascendancy)])];

  const pick = (name: string) => {
    setPointed(null);
    setPicked((p) => (p === name ? null : name));
  };

  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-14 gap-y-6 px-4 pb-10 pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-12">
        <div className="relative z-10 lg:col-start-1 lg:row-start-1">
          <h1 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl xl:text-6xl">
            {/* The name of the game stays on one line. */}
            {t.home.title.replace("Path of Exile 2", "Path\u00a0of\u00a0Exile\u00a02")}
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted">{t.home.intro}</p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="relative mx-auto my-6 aspect-square w-full max-w-[42rem]" style={{ "--accent": classStyle(lit.className).color } as React.CSSProperties}>
            <div aria-hidden className="wheel-tree pointer-events-none absolute -inset-[75%]">
              <img src="/tree-lines.svg" alt="" width={2560} height={2560} className="absolute inset-0 h-full w-full" />
              {/* Keyed: each build's path spreads out from the wheel again. */}
              <svg key={lit.slug} viewBox={viewBox} className="wheel-route absolute inset-0 h-full w-full" fill="none" stroke="var(--accent)" strokeLinecap="round">
                <path d={route.lines} strokeWidth={6} />
                <path d={route.dots} strokeWidth={20} />
              </svg>
            </div>
            <div aria-hidden className="absolute rounded-full border border-line-strong" style={{ inset: `${50 - ORBIT}%` }} />
            <div className="class-wheel-art absolute inset-[20%] overflow-hidden rounded-full">
              {stack.map((name) => (
                <img key={name} src={artUrl(name)} alt="" width={900} height={900} style={{ opacity: name === front ? 1 : 0 }} />
              ))}
              <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent pb-[9%] pt-[16%] text-center font-display text-lg font-bold leading-tight text-accent sm:text-2xl">
                {front}
              </p>
            </div>
            <div role="group" aria-label={t.home.pick}>
              {classes.map(({ name, angle }) => {
                const on = picked === name;
                const { color } = classStyle(name);
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(name)}
                    className="group absolute w-[15%] -translate-x-1/2 -translate-y-1/2 rounded-lg"
                    // Rounded: the server and the browser must print the same number.
                    style={{ left: `${(50 + ORBIT * Math.sin(angle)).toFixed(2)}%`, top: `${(50 - ORBIT * Math.cos(angle)).toFixed(2)}%` }}
                  >
                    <span
                      className={`block aspect-square overflow-hidden rounded-full border-2 ring-4 ring-bg transition duration-300 group-hover:scale-105 group-hover:brightness-110 ${on ? "scale-110" : picked ? "brightness-[0.55] saturate-50" : ""}`}
                      style={{ borderColor: on ? color : `color-mix(in oklab, ${color} 45%, var(--color-bg))` }}
                    >
                      <img src={portraitUrl(name)} alt="" width={256} height={256} className="h-full w-full" />
                    </span>
                    <span
                      // Names go on the outer side, clear of the illustration.
                      className={`absolute left-1/2 -translate-x-1/2 rounded bg-bg px-1 text-xs font-semibold leading-tight sm:text-base ${Math.cos(angle) > 0.1 ? "bottom-full mb-1 sm:mb-1.5" : "top-full mt-1 sm:mt-1.5"}`}
                      style={{ color: on ? color : undefined }}
                    >
                      {name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="relative z-10 lg:col-start-1 lg:row-start-2">
          <h2 aria-live="polite" className="font-display text-xl font-bold">
            {picked ? fmt(t.home.cls, { name: picked }) : t.home.top}
          </h2>
          <ul className="mt-2" onPointerLeave={() => setPointed(null)}>
            {shown.map((b) => (
              <BuildRow key={b.slug} build={b} compact onPoint={() => setPointed(b.slug)} />
            ))}
          </ul>
          <Link
            href={picked ? `${path("/builds")}?class=${encodeURIComponent(picked)}` : path("/tier-list")}
            className="mt-3 inline-block font-semibold text-accent underline-offset-4 hover:underline"
          >
            {picked ? fmt(t.home.seeClass, { n: ofClass.length, name: picked }) : t.home.seeTier}
          </Link>
        </div>
      </div>
    </section>
  );
}
