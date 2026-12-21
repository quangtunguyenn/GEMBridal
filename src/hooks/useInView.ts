"use client";
import { useEffect, useRef } from "react";

/**
 * Adds `is-in` to every `.reveal` / `.reveal-img` inside the ref'd container once visible.
 * `.reveal-img` elements are clipped to zero area, which IntersectionObserver can't see,
 * so we observe their parent instead.
 */
export function useRevealOnView<T extends HTMLElement>(rootMargin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = [
      ...(root.matches(".reveal, .reveal-img") ? [root] : []),
      ...Array.from(root.querySelectorAll<HTMLElement>(".reveal, .reveal-img")),
    ];
    const map = new Map<Element, HTMLElement[]>();
    for (const t of targets) {
      const obs = t.classList.contains("reveal-img") ? (t.parentElement ?? t) : t;
      map.set(obs, [...(map.get(obs) ?? []), t]);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          map.get(e.target)?.forEach((t) => t.classList.add("is-in"));
          io.unobserve(e.target);
        }
      },
      { rootMargin, threshold: 0.05 },
    );
    map.forEach((_, el) => io.observe(el));
    return () => io.disconnect();
  }, [rootMargin]);
  return ref;
}
