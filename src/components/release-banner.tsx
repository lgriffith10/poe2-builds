import Link from "next/link";
import { fmt, type Dictionary } from "@/i18n";

/** On a build that is no longer maintained, or not updated for the latest patch: what changed since it was written. */
export function ReleaseBanner({ t, href, patch, latest, legacy, changed }: { t: Dictionary; href: string; patch: string; latest: string; legacy: boolean; changed: string[] }) {
  // A few names are enough: the page linked below lists everything.
  const names = changed.slice(0, 6).join(", ") + (changed.length > 6 ? "…" : "");
  const text = legacy ? t.release.bannerLegacy : changed.length ? t.release.bannerTouched : t.release.banner;
  return (
    <p
      className={`mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border px-4 py-3 text-sm ${
        legacy ? "border-amber-700/50 bg-amber-900/15 text-amber-200" : "border-sky-600/50 bg-sky-900/15 text-sky-100"
      }`}
    >
      <span>{fmt(text, { patch, latest, names })}</span>
      <Link href={href} className={`hover:underline ${legacy ? "text-accent" : "text-sky-300"}`}>
        {legacy ? t.release.bannerLegacyLink : fmt(t.release.bannerLink, { latest })}
      </Link>
    </p>
  );
}
