"use client";

import { useI18n } from "@/i18n/client";
import { artUrl, classStyle } from "@/lib/classes";

/**
 * The classes side by side, as on the game's character selection. Picking one lights it up and opens its panel on more
 * of the scene; picking it again goes back to every class.
 */
export function ClassRoster({ classes, counts, picked, onPick }: { classes: string[]; counts: Map<string, number>; picked: string | null; onPick: (name: string | null) => void }) {
  const { t, fmt } = useI18n();
  return (
    <div role="group" aria-label={t.home.pick} className="grid grid-cols-5 gap-0.5 md:flex">
      {classes.map((name) => {
        const on = picked === name;
        const { color } = classStyle(name);
        return (
          <button
            key={name}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(on ? null : name)}
            className={`group relative h-32 min-w-0 overflow-hidden bg-[#0c0f12] text-left transition-[flex-grow] duration-300 ease-out focus-visible:z-10 md:h-52 md:basis-0 ${on ? "md:grow-[1.7]" : "md:grow"}`}
          >
            <img
              src={artUrl(name)}
              alt=""
              width={900}
              height={900}
              // Wider than the panel at any size, so the round illustration never shows its edge.
              className={`absolute -top-6 left-1/2 size-52 max-w-none -translate-x-1/2 transition-[filter] duration-300 md:-top-11 md:size-[21.5rem] ${
                picked && !on ? "brightness-50 saturate-50 group-hover:brightness-90 group-hover:saturate-100" : "group-hover:brightness-125"
              }`}
            />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/60 to-transparent px-1 pb-2 pt-10 sm:px-2 md:px-3 md:pb-3">
              <span className="block truncate font-display text-xs font-bold tracking-tighter sm:tracking-[-0.015em] sm:text-base lg:text-lg" style={{ color }}>
                {name}
              </span>
              <span className="hidden text-sm leading-tight text-muted sm:block">{fmt(t.home.results, { n: counts.get(name) ?? 0 })}</span>
            </span>
            {on && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1" style={{ background: color }} />}
          </button>
        );
      })}
    </div>
  );
}
