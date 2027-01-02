"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function WatchDropdown<T extends string | number>({ label, id, options, selectedValue, onSelect }: {
  label?: string; id: string; options: { value: T; label: string }[]; selectedValue: T; onSelect: (value: T) => void;
}) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const menu = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = options.findIndex(option => option.value === selectedValue);

  useLayoutEffect(() => {
    const panel = menu.current;
    const selected = items.current[selectedIndex];
    if (!open || !panel || !selected) return;
    panel.scrollTop = selected.offsetTop - (panel.clientHeight - selected.offsetHeight) / 2;
  }, [open, selectedIndex]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const focusItem = (index: number) => items.current[Math.max(0, Math.min(index, options.length - 1))]?.focus();
  const selected = options[selectedIndex] ?? options[0];
  if (!selected) return null;

  return <div ref={root} className={`relative min-w-0 text-sm font-semibold ${label ? "md:flex-1" : "md:max-w-xs"}`}
    onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
    {label && <span className="mb-2 block">{label}</span>}
    <button ref={button} id={id} type="button" aria-label={`${label ?? "Season"}: ${selected.label}`} aria-haspopup="menu" aria-expanded={open}
      aria-controls={`${id}-menu`} onClick={() => setOpen(value => !value)}
      onKeyDown={event => {
        if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (!open) setOpen(true);
          requestAnimationFrame(() => focusItem(Math.max(0, selectedIndex)));
        }
      }}
      className={`inline-flex min-h-11 max-w-full items-center justify-between gap-3 rounded-lg border border-primary/30 bg-card px-4 py-3 text-left text-foreground shadow-sm hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary w-full ${label ? "" : "md:min-w-28"}`}>
      <span className="truncate">{selected.label}</span>
      <motion.i aria-hidden="true" className="fa-solid fa-chevron-down shrink-0"
        animate={{ rotate: open ? 180 : 0 }} transition={{ duration: reducedMotion ? 0 : 0.25 }} />
    </button>
    <motion.div ref={menu} inert={!open} aria-hidden={!open} id={`${id}-menu`} role="menu" aria-orientation="vertical" aria-labelledby={id}
      initial={false}
      animate={open
        ? { visibility: "visible", opacity: 1, y: 0, scaleY: 1 }
        : { opacity: 0, y: -10, scaleY: 0.9, transitionEnd: { visibility: "hidden" } }}
      transition={{ duration: reducedMotion ? 0 : open ? 0.28 : 0.18, ease: "easeOut" }}
      className="absolute left-0 top-full z-30 mt-2 max-h-[min(18rem,40dvh)] w-full origin-top overflow-y-auto overscroll-contain rounded-lg border border-primary/20 bg-card p-1 shadow-xl md:min-w-60 md:max-w-sm">
      <div className="space-y-0.5">
        {options.map((option, index) => <button key={option.value} ref={element => { items.current[index] = element; }}
          type="button" role="menuitemradio" aria-checked={option.value === selected.value}
          onClick={() => { onSelect(option.value); setOpen(false); button.current?.focus(); }}
          onKeyDown={event => {
            if (event.key === "ArrowDown") { event.preventDefault(); focusItem((index + 1) % options.length); }
            else if (event.key === "ArrowUp") { event.preventDefault(); focusItem((index - 1 + options.length) % options.length); }
            else if (event.key === "Home") { event.preventDefault(); focusItem(0); }
            else if (event.key === "End") { event.preventDefault(); focusItem(options.length - 1); }
          }}
          className={`flex min-h-11 w-full items-center justify-between gap-2 wrap-anywhere rounded-lg px-3 py-2 text-left text-sm ${option.value === selected.value ? "bg-primary/15 text-primary" : "text-foreground hover:bg-primary/10 focus:bg-primary/10"}`}>
          {option.label}
          {option.value === selected.value && <i className="fa-solid fa-check shrink-0" aria-hidden="true" />}
        </button>)}
      </div>
    </motion.div>
  </div>;
}
