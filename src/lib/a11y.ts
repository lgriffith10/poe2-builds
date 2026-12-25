import { useEffect, type KeyboardEvent, type RefObject } from "react";

/**
 * Keyboard for a tab list or a radio group (put it on the container): arrows, Home and End move to the other options
 * and pick them. Only the picked option takes part in the Tab order (`tabIndex={picked ? 0 : -1}` on each).
 */
export function pickWithArrows(e: KeyboardEvent<HTMLElement>) {
  const options = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"], [role="radio"]')];
  const at = options.indexOf(document.activeElement as HTMLElement);
  if (at < 0) return;
  const last = options.length - 1;
  const to =
    e.key === "ArrowRight" || e.key === "ArrowDown"
      ? (at === last ? 0 : at + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp"
        ? (at === 0 ? last : at - 1)
        : e.key === "Home"
          ? 0
          : e.key === "End"
            ? last
            : -1;
  if (to < 0) return;
  e.preventDefault();
  // The in-game view also listens to the arrows, to change step.
  e.stopPropagation();
  options[to].focus();
  options[to].click();
}

/**
 * Full-screen panel rendered straight into <body>: takes the focus, makes everything behind it unreachable, then
 * gives the focus back (to `fallback` when the element that opened it is gone).
 */
export function useModalFocus(panel: RefObject<HTMLElement | null>, fallback: string) {
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const opener = document.activeElement as HTMLElement | null;
    const behind = [...document.body.children].filter((c): c is HTMLElement => c instanceof HTMLElement && !c.contains(el) && !c.inert);
    behind.forEach((c) => (c.inert = true));
    el.focus({ preventScroll: true });
    return () => {
      behind.forEach((c) => (c.inert = false));
      // Next frame: the button that opens the panel is back in the page.
      requestAnimationFrame(() => {
        const back = opener?.isConnected && opener !== document.body ? opener : [...document.querySelectorAll<HTMLElement>(fallback)].at(-1);
        back?.focus({ preventScroll: true });
      });
    };
  }, [panel, fallback]);
}

/** For scrollIntoView: animated, unless the reader asked for less motion. */
export const scrollBehavior = (): ScrollBehavior => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
