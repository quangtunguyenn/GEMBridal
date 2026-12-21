import type Lenis from "lenis";

let lenis: Lenis | null = null;
let locks = 0;

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

/** Lock/unlock page scroll (modals, menu, preloader). Reference counted. */
export function lockScroll(lock: boolean) {
  locks = Math.max(0, locks + (lock ? 1 : -1));
  const on = locks > 0;
  document.documentElement.classList.toggle("scroll-locked", on);
  if (lenis) {
    if (on) lenis.stop();
    else lenis.start();
  }
}

export function scrollToId(hash: string, offset = 0) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else el.scrollIntoView({ behavior: "smooth" });
}
