"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

/** A list field in the site's own style (native lists open in the system's). Same keyboard use as a native one. */
export function Select({
  label,
  value,
  options,
  onChange,
  className = "",
}: {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  className?: string;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [alignEnd, setAlignEnd] = useState(false);

  const selected = Math.max(0, options.findIndex((o) => o.value === value));

  // Keeps the active option in view, without ever scrolling the page itself.
  useEffect(() => {
    const ul = list.current;
    const li = ul?.children[active] as HTMLElement | undefined;
    if (!open || !ul || !li) return;
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop - 4;
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight + 4;
  }, [open, active]);

  const show = () => {
    const box = root.current?.getBoundingClientRect();
    // On the right half of the screen, the list grows to the left.
    if (box) setAlignEnd(box.left + box.width / 2 > document.documentElement.clientWidth / 2);
    setActive(selected);
    setOpen(true);
  };
  const pick = (i: number) => {
    const o = options[i];
    if (o && o.value !== value) onChange(o.value);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey) return;
    const last = options.length - 1;
    const now = Date.now();
    const typing = typed.current.text !== "" && now - typed.current.at < 600;

    if (e.key.length === 1 && (e.key !== " " || typing)) {
      // Typing the start of a name jumps to it; the same letter again goes to the next match.
      e.preventDefault();
      const key = e.key.toLowerCase();
      const before = typing ? typed.current.text : "";
      const text = before === key ? key : before + key;
      typed.current = { text, at: now };
      if (!open) show();
      const from = (open ? active : selected) + (text.length === 1 ? 1 : 0);
      const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
      const hit = options.map((_, i) => (from + i) % options.length).find((i) => plain(options[i].label).startsWith(plain(text)));
      if (hit !== undefined) setActive(hit);
      return;
    }
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "Tab") return pick(active);
    const move: Record<string, number> = {
      ArrowDown: Math.min(last, active + 1),
      ArrowUp: Math.max(0, active - 1),
      PageDown: Math.min(last, active + 8),
      PageUp: Math.max(0, active - 8),
      Home: 0,
      End: last,
    };
    if (e.key in move) setActive(move[e.key]);
    else if (e.key === "Enter" || e.key === " ") pick(active);
    else if (e.key === "Escape") setOpen(false);
    else return;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        // Safari does not focus a clicked button; the keyboard and closing on blur need it.
        onClick={(e) => {
          e.currentTarget.focus();
          if (open) setOpen(false);
          else show();
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className={`flex w-full items-center gap-2 rounded-lg border bg-surface px-3 py-2 text-left text-sm transition-colors hover:bg-surface-2 ${
          open ? "border-accent" : "border-field"
        }`}
      >
        <span className="min-w-0 flex-1 truncate">{options[selected]?.label}</span>
        <svg viewBox="0 0 12 12" className={`h-3 w-3 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`} aria-hidden>
          <path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      <ul
        ref={list}
        id={`${id}-list`}
        role="listbox"
        aria-label={label}
        hidden={!open}
        // The focus stays on the button, also while dragging the list's scrollbar.
        onMouseDown={(e) => e.preventDefault()}
        className={`absolute top-full z-30 mt-1.5 max-h-[min(24rem,60vh)] w-max min-w-full max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-lg border border-line-strong bg-surface p-1 shadow-xl shadow-black/50 ${
          alignEnd ? "right-0" : "left-0"
        }`}
      >
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === selected}
            onMouseMove={() => i !== active && setActive(i)}
            onClick={() => pick(i)}
            className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-sm ${i === active ? "bg-surface-2" : ""} ${
              i === selected ? "font-semibold text-accent" : "text-ink"
            }`}
          >
            <span className="min-w-0 flex-1">{o.label}</span>
            <svg viewBox="0 0 12 12" className={`h-3 w-3 shrink-0 ${i === selected ? "" : "invisible"}`} aria-hidden>
              <path d="m2 6.5 2.7 2.7L10 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}
