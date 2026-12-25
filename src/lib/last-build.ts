"use client";

import { useMemo, useSyncExternalStore } from "react";

// The last build opened in the in-game view, kept in this browser, so the site can offer to resume it.
const KEY = "exile-codex:last-build";
const listeners = new Set<() => void>();

export interface LastBuild {
  slug: string;
  title: string;
  /** Missing from the entries saved before it was added. */
  ascendancy?: string;
}

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return ""; // Storage unavailable (private mode, blocked site data).
  }
};
const subscribe = (notify: () => void) => {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
};

export function useLastBuild(): LastBuild | null {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  return useMemo(() => {
    try {
      const v = JSON.parse(raw);
      return typeof v?.slug === "string" && typeof v?.title === "string" ? v : null;
    } catch {
      return null;
    }
  }, [raw]);
}

export function rememberBuild(build: LastBuild) {
  try {
    localStorage.setItem(KEY, JSON.stringify(build));
  } catch {
    // Not kept: there is simply nothing to resume.
  }
  listeners.forEach((l) => l());
}
