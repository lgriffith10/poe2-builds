"use client";

import { useI18n } from "@/i18n/client";
import { useLastBuild } from "@/lib/last-build";
import { Portrait } from "./ui";

/** Home page: back to the build being played, for a returning player. Renders nothing on a first visit. */
export function ResumeBuild() {
  const { t, fmt, path } = useI18n();
  const last = useLastBuild();
  if (!last) return null;
  return (
    <section className="bg-surface">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4">
        {last.ascendancy && <Portrait name={last.ascendancy} size={64} />}
        <div className="min-w-48 flex-1">
          <h2 className="font-display text-xl font-bold">{t.home.resumeTitle}</h2>
          <p className="text-sm text-muted">{t.home.resumeText}</p>
        </div>
        <a href={path(`/builds/${last.slug}`) + "#play"} className="button">
          {fmt(t.home.resumeCta, { title: last.title })}
        </a>
      </div>
    </section>
  );
}
