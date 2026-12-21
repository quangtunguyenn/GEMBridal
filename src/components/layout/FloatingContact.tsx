"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { Messenger, Phone } from "@/components/ui/Icons";
import { scrollToId } from "@/lib/scroll";

export default function FloatingContact() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 1.1);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const vis = show ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-6";
  const round = "grid h-12 w-12 place-items-center rounded-full border border-gold/50 bg-coffee/85 text-champagne shadow-xl backdrop-blur transition hover:bg-gold hover:text-ink";
  return (
    <>
      {/* desktop */}
      <div className={`fixed bottom-6 right-6 z-40 hidden flex-col items-center gap-2.5 transition-all duration-700 md:flex ${vis}`}>
        <a href={site.phoneHref} aria-label={`Gọi ${site.phone}`} className={`${round} fc-wiggle !bg-gold !text-ink hover:!bg-ivory`}><Phone className="h-5 w-5" /></a>
        <a href={site.messenger} target="_blank" rel="noopener noreferrer" aria-label="Nhắn Messenger" className={`${round} fc-wiggle`}><Messenger className="h-5 w-5" /></a>
        {/* full Zalo app icon (not inside a round button) */}
        <a href={site.zalo} target="_blank" rel="noopener noreferrer" aria-label="Nhắn Zalo" className="fc-wiggle block">
          {/* the full Zalo app icon – no frame, border or extra rounding */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/zalo-icon.svg" alt="" width={48} height={48} className="block h-12 w-12" draggable={false} />
        </a>
      </div>
      {/* mobile bar */}
      <div className={`fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 overflow-hidden rounded-full border border-gold/40 bg-coffee/90 text-champagne shadow-2xl backdrop-blur-xl transition-all duration-700 md:hidden ${vis}`}>
        <a href={site.phoneHref} className="flex items-center justify-center gap-2 py-3.5 text-xs tracking-widest uppercase"><Phone className="h-4 w-4" />Gọi</a>
        <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border-x border-gold/30 py-3.5 text-xs tracking-widest uppercase">{/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/zalo-icon.svg" alt="" width={28} height={28} className="block h-7 w-7" draggable={false} />Zalo</a>
        <a href="#dat-lich" onClick={(e) => { e.preventDefault(); scrollToId("#dat-lich"); }} className="flex items-center justify-center bg-gold py-3.5 text-xs font-medium tracking-widest text-ink uppercase">Đặt lịch</a>
      </div>
    </>
  );
}
