"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { lockScroll } from "@/lib/scroll";

declare global {
  interface Window {
    __gemReady?: boolean;
  }
}

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    lockScroll(true);
    window.scrollTo(0, 0);
    const el = root.current!;
    let finished = false;
    const finish = () => {
      finished = true;
      lockScroll(false);
      window.__gemReady = true;
      window.dispatchEvent(new Event("gem:ready"));
      setDone(true);
    };
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(".pl-mark", { scale: 0.7, opacity: 0, rotate: -20 }, { scale: 1, opacity: 1, rotate: 0, duration: 0.8, ease: "expo.out" }, 0)
      .fromTo(".pl-word", { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "expo.out" }, 0.15)
      .to(".pl-inner", { opacity: 0, y: -30, duration: 0.35, ease: "power2.in" }, ">0.1")
      .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, ">-0.1");
    // failsafe: never let the intro hang the page (e.g. a throttled background tab)
    const failsafe = window.setTimeout(() => {
      if (!finished) tl.progress(1);
    }, 4500);
    return () => {
      window.clearTimeout(failsafe);
      tl.kill();
      // keep lock count balanced (React strict mode runs effects twice in dev)
      if (!finished) lockScroll(false);
    };
  }, []);

  if (done) return null;
  return (
    <div
      id="preloader"
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-coffee text-ivory"
      aria-hidden
    >
      <div className="pl-inner flex flex-col items-center">
        <Image src="/brand/gem-mark.webp" alt="" width={96} height={96} priority className="pl-mark h-20 w-auto md:h-24" />
        <div className="mt-6 overflow-hidden">
          <div className="pl-word font-display text-5xl leading-none md:text-6xl" style={{ letterSpacing: "0.3em", paddingLeft: "0.3em" }}>GEM</div>
        </div>
        <div className="eyebrow mt-4 text-champagne/70" style={{ letterSpacing: "0.5em", paddingLeft: "0.5em" }}>Bridal</div>
      </div>
    </div>
  );
}
