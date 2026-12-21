"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { lockScroll, scrollToId } from "@/lib/scroll";
import { nav, site } from "@/data/site";
import { Close, Facebook, Menu, Phone } from "@/components/ui/Icons";

const leftNav = nav.slice(0, 3); // Bộ sưu tập, Satin, Hành trình
const rightNav = nav.slice(3); // Cô dâu, Đặt lịch, Liên hệ

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const panel = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLElement>(null);

  useEffect(() => {
    const intro = () => gsap.fromTo(head.current, { yPercent: -100 }, { yPercent: 0, duration: 1.2, ease: "expo.out" });
    if (window.__gemReady) intro();
    else {
      gsap.set(head.current, { yPercent: -100 });
      window.addEventListener("gem:ready", intro, { once: true });
    }
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      if (y > 400) {
        if (y > last.current + 4) setHidden(true);
        else if (y < last.current - 4) setHidden(false);
      } else setHidden(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("gem:ready", intro);
    };
  }, []);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (open) {
      lockScroll(true);
      gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.out" });
      gsap.fromTo(".mm-item", { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.07, delay: 0.25 });
      gsap.fromTo(".mm-foot", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.7 });
      return () => lockScroll(false);
    }
    gsap.to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "expo.inOut" });
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      setTimeout(() => scrollToId(href), 500);
    } else scrollToId(href);
  };

  const light = open || !solid; // over dark hero image / menu panel → light text
  const link = "eyebrow u-link py-2 text-[0.66rem] hover:text-gold";

  return (
    <>
      <header
        ref={head}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,color,border-color] duration-500 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${light ? "border-transparent bg-transparent text-ivory" : "border-ink/10 bg-ivory text-ink"}`}
      >
        <div className="mx-auto grid h-[var(--header-h)] max-w-[1800px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
          {/* left: nav (desktop) / menu button (mobile) */}
          <div className="flex items-center">
            <nav className="hidden items-center gap-9 lg:flex" aria-label="Điều hướng chính">
              {leftNav.map((n) => (
                <a key={n.href} href={n.href} onClick={go(n.href)} className={link}>{n.label}</a>
              ))}
            </nav>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Đóng menu" : "Mở menu"}
              aria-expanded={open}
              className="-ml-2 grid h-10 w-10 place-items-center lg:hidden"
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>

          {/* center: logo */}
          <a href="#top" onClick={go("#top")} className="group flex items-center gap-2.5 leading-none" aria-label="GEM Bridal – về đầu trang">
            <Image src="/brand/gem-mark.webp" alt="" width={44} height={44} className="h-9 w-auto transition-transform duration-1000 group-hover:rotate-[60deg] md:h-10" />
            <span className="flex flex-col">
              <span className="font-display text-[1.7rem] leading-[0.95] md:text-[2rem]" style={{ letterSpacing: "0.14em", marginRight: "-0.14em" }}>GEM</span>
              {/* BRIDAL is stretched to exactly the width of GEM */}
              <span aria-hidden className="eyebrow mt-1.5 flex justify-between text-[0.5rem] opacity-70" style={{ letterSpacing: 0 }}>
                {"BRIDAL".split("").map((c, i) => <span key={i}>{c}</span>)}
              </span>
            </span>
          </a>

          {/* right: nav (desktop) / phone (mobile) */}
          <div className="flex items-center justify-end gap-8">
            <nav className="hidden items-center gap-9 lg:flex" aria-label="Điều hướng phụ">
              {rightNav.map((n) => (
                <a key={n.href} href={n.href} onClick={go(n.href)} className={link}>{n.label}</a>
              ))}
            </nav>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook GEM Bridal" className="hidden transition-colors hover:text-gold lg:block"><Facebook className="h-5 w-5" /></a>
            <a href={site.phoneHref} aria-label={`Gọi ${site.phone}`} className="-mr-2 grid h-10 w-10 place-items-center lg:hidden"><Phone /></a>
          </div>
        </div>
      </header>

      {/* below the header (z-50) so the close button stays reachable */}
      <div
        ref={panel}
        className="fixed inset-0 z-[45] flex flex-col justify-between bg-coffee px-6 pb-8 pt-28 text-ivory lg:hidden"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="flex flex-col gap-2">
          {nav.map((n) => (
            <li key={n.href} className="overflow-hidden">
              <a href={n.href} onClick={go(n.href)} className="mm-item caps block py-1 text-[clamp(2.2rem,10vw,3.6rem)]">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mm-foot space-y-5">
          <a href="#dat-lich" onClick={go("#dat-lich")} className="btn btn-gold w-full justify-center">Đặt lịch thử váy</a>
          <p className="eyebrow text-center text-champagne/60">56 Trần Văn Bỉnh · Cà Mau</p>
        </div>
      </div>
    </>
  );
}
