"use client";
import { useEffect, useId, useRef, useState } from "react";

/** Themed single-select (replaces the native OS dropdown). Submits through a hidden input. */
export default function Select({ id, name, label, options, defaultIndex = 0 }: { id: string; name: string; label: string; options: string[]; defaultIndex?: number }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultIndex);
  const [hot, setHot] = useState(defaultIndex);
  const wrap = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const pick = (i: number) => {
    setValue(i);
    setHot(i);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const d = e.key === "ArrowDown" ? 1 : -1;
      if (!open) setOpen(true);
      setHot((h) => (h + d + options.length) % options.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) pick(hot);
      else setOpen(true);
    } else if (e.key === "Escape" && open) {
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div ref={wrap} className="relative">
      <input type="hidden" name={name} value={options[value]} />
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKey}
        className={`flex w-full items-center justify-between border-0 border-b bg-transparent px-0 pb-3 pt-6 text-left text-base text-ink outline-none transition-colors ${open ? "border-gold" : "border-ink/20 focus-visible:border-gold"}`}
      >
        <span>{options[value]}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`shrink-0 text-gold transition-transform duration-500 ${open ? "rotate-180" : ""}`}>
          <path d="m5 9 7 7 7-7" />
        </svg>
      </button>
      <label htmlFor={id} className={`pointer-events-none absolute left-0 top-1 text-[0.68rem] uppercase tracking-[0.22em] transition-colors ${open ? "text-gold" : "text-taupe"}`}>{label}</label>

      <ul
        id={listId}
        role="listbox"
        aria-labelledby={id}
        className={`absolute inset-x-0 top-full z-30 mt-2 origin-top overflow-hidden border border-ink/10 bg-ivory py-2 shadow-[0_24px_60px_-20px_rgba(28,22,16,0.45)] transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-expo)] ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        {options.map((o, i) => (
          <li
            key={o}
            role="option"
            aria-selected={i === value}
            onPointerEnter={() => setHot(i)}
            onClick={() => pick(i)}
            className={`flex cursor-pointer items-center justify-between px-5 py-3 text-[0.95rem] transition-colors ${
              i === hot ? "bg-bone text-ink" : "text-ink/75"
            }`}
          >
            <span className={i === value ? "font-normal" : ""}>{o}</span>
            {i === value && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-gold" aria-hidden>
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
