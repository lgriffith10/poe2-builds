"use client";

import { useI18n } from "@/i18n/client";
import { useMemo, useState } from "react";
import type { BaseItem } from "@/lib/types";
import { baseProps, baseRequirements } from "@/lib/base-info";
import Link from "next/link";
import { ItemIcon } from "../ui";
import { FilterBar } from "./filter-bar";
import { useShowMore } from "./use-show-more";

export function BaseList({ bases }: { bases: BaseItem[] }) {
  const { t, fmt, path } = useI18n();
  const ids = useMemo(() => new Set(bases.map((b) => b.id)), [bases]);
  const [query, setQuery] = useState("");
  const [cls, setCls] = useState("all");
  const classes = useMemo(() => [...new Set(bases.map((b) => b.class))].sort(), [bases]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bases.filter((b) => (cls === "all" || b.class === cls) && (!q || b.name.toLowerCase().includes(q)));
  }, [bases, query, cls]);
  const { visible, more } = useShowMore(filtered, 90);

  return (
    <>
      <FilterBar
        query={query}
        onQuery={setQuery}
        placeholder={t.database.searchBases}
        count={filtered.length}
        groups={[
          {
            label: t.database.itemClass,
            value: cls,
            onChange: setCls,
            options: [{ value: "all", label: t.database.allItemClasses }, ...classes.map((c) => ({ value: c, label: c }))],
          },
        ]}
      />
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((b) => {
          const reqs = baseRequirements(b, t.planner);
          // Runic versions share the page of their plain base (see craft-server.ts).
          const plain = b.id.replace(/^rune(forged|mastered)-/, "");
          return (
            <div key={b.id} id={b.id} className="relative flex gap-3 rounded-xl bg-surface p-3 hover:bg-surface-2">
              <ItemIcon src={b.icon} alt="" size={56} />
              <div className="min-w-0 text-sm">
                <p className="font-semibold">
                  {/* The whole card is the link's click area. */}
                  <Link href={path(`/database/bases/${ids.has(plain) ? plain : b.id}`)} className="after:absolute after:inset-0 after:rounded-xl hover:text-accent">
                    {b.name}
                  </Link>
                </p>
                <p className="text-xs text-muted">
                  {b.class}, {fmt(t.database.level, { n: b.level }).toLowerCase()}
                </p>
                <ul className="mt-1 text-xs text-mod">
                  {baseProps(b, t.database).map(([label, value]) => (
                    <li key={label}>
                      {label}: {value}
                    </li>
                  ))}
                </ul>
                {reqs && <p className="mt-1 text-xs text-faint">{fmt(t.database.requires, { list: reqs })}</p>}
              </div>
            </div>
          );
        })}
      </div>
      {more}
    </>
  );
}
