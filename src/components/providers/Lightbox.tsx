"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { lockScroll, scrollToId } from "@/lib/scroll";
import Photo from "@/components/ui/Photo";
import { ArrowLeft, ArrowRight, Close } from "@/components/ui/Icons";

/** `ratio` = width / height of the photo (defaults to the 2:3 portraits). */
export type LightboxSlide = { id?: number; src?: string; alt: string; ratio?: number };
type Ctx = { open: (slides: LightboxSlide[], index: number, title?: string, subtitle?: string) => void };
const LightboxCtx = createContext<Ctx>({ open: () => {} });
export const useLightbox = () => useContext(LightboxCtx);

type State = { slides: LightboxSlide[]; index: number; title?: string; subtitle?: string; mode: "show" | "grid" };

const CARD_H = "min(62svh, 640px)";

export default function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const open = useCallback<Ctx["open"]>((slides, index, title, subtitle) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setState({ slides, index: Math.max(0, index), title, subtitle, mode: "show" });
  }, []);

  const close = useCallback(() => {
    const el = root.current;
    if (!el) return setState(null);
    gsap.to(el, { opacity: 0, duration: 0.35, ease: "power2.in", onComplete: () => setState(null) });
  }, []);

  const go = useCallback((dir: 1 | -1) => {
    setState((s) => (s ? { ...s, index: (s.index + dir + s.slides.length) % s.slides.length } : s));
  }, []);
  const goTo = useCallback((i: number) => setState((s) => (s ? { ...s, index: i, mode: "show" } : s)), []);

  const isOpen = !!state;
  useEffect(() => {
    if (!isOpen) return;
    lockScroll(true);
    gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" });
    gsap.fromTo(".lb-stage", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", delay: 0.1 });
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      lastFocus.current?.focus?.();
    };
  }, [isOpen, close, go]);

  // keep the active thumbnail centred
  const idx = state?.index;
  useEffect(() => {
    const row = thumbs.current;
    if (!row || idx === undefined) return;
    const el = row.children[idx] as HTMLElement | undefined;
    if (el) row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [idx, state?.mode]);

  const bookAndClose = () => {
    close();
    setTimeout(() => scrollToId("#dat-lich"), 450);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  const cur = state?.slides[state.index];

  return (
    <LightboxCtx.Provider value={{ open }}>
      {children}
      {state && cur && (
        <div
          ref={root}
          role="dialog"
          aria-modal="true"
          aria-label={state.title || "Thư viện ảnh"}
          className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-coffee text-ivory"
        >
          {/* blurred, colour-matched backdrop */}
          <div key={state.index} className="lb-bg pointer-events-none absolute inset-0 animate-[lbfade_900ms_ease-out_both]" aria-hidden>
            <div className="absolute inset-[-12%] scale-110 blur-[70px] saturate-[1.4]">
              <Photo id={cur.id} src={cur.src} alt="" sizes="30vw" />
            </div>
            <div className="absolute inset-0 bg-coffee/60" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_30%,rgba(20,14,8,0.55)_100%)]" />
          </div>

          {/* header */}
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-x-4 gap-y-3 px-5 pt-5 md:flex-nowrap md:px-10 md:pt-8">
            <div className="order-2 min-w-0 md:order-1">
              {state.subtitle && <p className="eyebrow text-[0.62rem] text-champagne">{state.subtitle}</p>}
              {state.title && <h2 className="display mt-1 text-[clamp(1.9rem,4.2vw,3.4rem)] italic leading-none">{state.title}</h2>}
            </div>
            <div className="order-1 ml-auto flex shrink-0 items-center gap-3 md:order-2 md:ml-0">
              <div role="tablist" aria-label="Chế độ xem" className="flex rounded-full bg-ivory/12 p-1 backdrop-blur-md">
                {(["show", "grid"] as const).map((m) => (
                  <button
                    key={m}
                    role="tab"
                    aria-selected={state.mode === m}
                    onClick={() => setState((s) => (s ? { ...s, mode: m } : s))}
                    className={`rounded-full px-4 py-2 text-xs transition-colors duration-300 md:px-5 md:text-sm ${state.mode === m ? "bg-ivory text-ink" : "text-ivory/80 hover:text-ivory"}`}
                  >
                    {m === "show" ? "Trình chiếu" : "Lưới ảnh"}
                  </button>
                ))}
              </div>
              <button ref={closeBtn} onClick={close} aria-label="Đóng" className="grid h-11 w-11 place-items-center rounded-full bg-ivory/12 backdrop-blur-md transition hover:bg-gold hover:text-ink md:h-12 md:w-12">
                <Close />
              </button>
            </div>
          </div>

          {/* stage */}
          {state.mode === "show" ? (
            <div
              className="lb-stage relative z-10 min-h-0 flex-1 touch-pan-y select-none"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (drag.current = null)}
            >
              {state.slides.map((s, i) => {
                const d = i - state.index;
                const ad = Math.abs(d);
                const sign = Math.sign(d);
                const x = d === 0 ? 0 : sign * (60 + (ad - 1) * 30);
                const visible = ad <= 3;
                const ratio = s.ratio ?? 2 / 3;
                const style: CSSProperties = {
                  height: CARD_H,
                  width: `min(calc(${CARD_H} * ${ratio}), 84vw)`,
                  transform: `translate(calc(-50% + ${x}%), -50%) scale(${1 - ad * 0.1}) rotate(${d * 3.2}deg)`,
                  opacity: visible ? 1 - ad * 0.18 : 0,
                  filter: `blur(${ad * 1.6}px) brightness(${1 - ad * 0.12})`,
                  zIndex: 50 - ad,
                  pointerEvents: visible ? "auto" : "none",
                };
                return (
                  <button
                    key={`${s.src ?? s.id}-${i}`}
                    type="button"
                    tabIndex={d === 0 ? 0 : -1}
                    aria-label={d === 0 ? s.alt : `Xem ảnh ${i + 1}`}
                    onClick={() => d !== 0 && goTo(i)}
                    style={style}
                    className={`lb-card absolute left-1/2 top-1/2 block overflow-hidden rounded-[1.4rem] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] transition-[transform,opacity,filter] duration-[900ms] ease-[var(--ease-out-expo)] ${d === 0 ? "cursor-default" : ""}`}
                  >
                    <Photo id={s.id} src={s.src} alt={d === 0 ? s.alt : ""} sizes="(min-width:768px) 40vw, 84vw" priority={ad <= 1} position="50% 15%" />
                  </button>
                );
              })}

              <button onClick={() => go(-1)} aria-label="Ảnh trước" className="absolute left-3 top-1/2 z-[60] hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-ivory/15 backdrop-blur-md transition hover:bg-ivory hover:text-ink md:left-8 md:grid">
                <ArrowLeft />
              </button>
              <button onClick={() => go(1)} aria-label="Ảnh sau" className="absolute right-3 top-1/2 z-[60] hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-ivory/15 backdrop-blur-md transition hover:bg-ivory hover:text-ink md:right-8 md:grid">
                <ArrowRight />
              </button>
            </div>
          ) : (
            <div data-lenis-prevent className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-10">
              <div className="mx-auto grid max-w-[1300px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                {state.slides.map((s, i) => (
                  <button
                    key={`${s.src ?? s.id}-${i}`}
                    onClick={() => goTo(i)}
                    aria-label={`Xem ảnh ${i + 1}`}
                    className={`group relative aspect-[3/4] overflow-hidden rounded-xl ring-2 transition ${i === state.index ? "ring-gold" : "ring-transparent hover:ring-ivory/50"}`}
                  >
                    <Photo id={s.id} src={s.src} alt={s.alt} sizes="(min-width:768px) 22vw, 46vw" position="50% 15%" className="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* footer: counter · thumbnails · CTA */}
          <div className="relative z-10 flex flex-col items-center gap-4 px-5 pb-5 pt-2 md:flex-row md:justify-between md:px-10 md:pb-8">
            <p className="font-display hidden text-4xl italic md:block">
              {String(state.index + 1).padStart(2, "0")}
              <span className="ml-1 text-lg text-ivory/60"> / {String(state.slides.length).padStart(2, "0")}</span>
            </p>

            <div ref={thumbs} className="no-scrollbar order-first flex max-w-full gap-2 overflow-x-auto px-1 py-1 md:order-none md:max-w-[52vw]">
              {state.slides.map((s, i) => (
                <button
                  key={`${s.src ?? s.id}-${i}`}
                  onClick={() => goTo(i)}
                  aria-label={`Ảnh ${i + 1}`}
                  aria-current={i === state.index}
                  className={`relative h-14 w-11 shrink-0 overflow-hidden rounded-md transition-all duration-300 md:h-[4.5rem] md:w-14 ${i === state.index ? "scale-110 ring-2 ring-ivory" : "opacity-60 hover:opacity-100"}`}
                >
                  <Photo id={s.id} src={s.src} alt="" sizes="60px" position="50% 15%" />
                </button>
              ))}
            </div>

            <div className="flex w-full items-center justify-between gap-4 md:w-auto">
              <p className="font-display text-2xl italic md:hidden">
                {String(state.index + 1).padStart(2, "0")}
                <span className="text-base text-ivory/60"> / {String(state.slides.length).padStart(2, "0")}</span>
              </p>
              <button onClick={bookAndClose} className="eyebrow inline-flex items-center gap-3 rounded-full bg-ivory px-6 py-4 text-[0.68rem] font-medium text-ink shadow-xl transition hover:bg-gold md:px-8">
                Đặt lịch thử váy
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </LightboxCtx.Provider>
  );
}
