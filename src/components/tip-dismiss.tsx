"use client";

import { useEffect } from "react";

/** Escape hides the hover cards made in CSS (`.css-tip`) until the pointer or the focus moves on. */
export function TipDismiss() {
  useEffect(() => {
    const root = document.documentElement;
    const back = () => {
      delete root.dataset.noTips;
      window.removeEventListener("pointerover", back);
      window.removeEventListener("focusin", back);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      root.dataset.noTips = "";
      window.addEventListener("pointerover", back);
      window.addEventListener("focusin", back);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      back();
    };
  }, []);
  return null;
}
