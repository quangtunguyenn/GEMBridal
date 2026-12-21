"use client";
import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { scrollToId } from "@/lib/scroll";
import { site } from "@/data/site";
import { ArrowRight, Phone } from "@/components/ui/Icons";

/** Ambers-style hero: full-bleed cover with the intro copy and a clear two-step CTA. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.set(".h-frame", { clipPath: "inset(0% 0% 100% 0%)" });
      gsap.set(".h-img", { scale: 1.3 });
      gsap.set(".h-line > span", { yPercent: 115 });
      gsap.set(".h-fade", { opacity: 0, y: 26 });

      const play = () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to(".h-frame", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6 }, 0)
          .to(".h-img", { scale: 1, duration: 2.6 }, 0)
          .to(".h-line > span", { yPercent: 0, duration: 1.5, stagger: 0.12 }, 0.7)
          .to(".h-fade", { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, 1);
      };
      if (window.__gemReady) play();
      else window.addEventListener("gem:ready", play, { once: true });

      // scroll: cover drifts + zooms, copy lifts away
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.fromTo(".h-bg", { yPercent: 0, scale: 1 }, { yPercent: 14, scale: 1.12, ease: "none", scrollTrigger: st });
      gsap.to(".h-content", { y: -70, opacity: 0, ease: "none", scrollTrigger: { ...st, end: "70% top" } });

      return () => window.removeEventListener("gem:ready", play);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-coffee text-ivory">
      <div className="h-frame absolute inset-0">
        <div className="h-bg absolute inset-0">
          <div className="h-img absolute inset-0">
            <Image
              src="/images/cover-image.jpg"
              alt="Cô dâu trong váy ballgown ren Ivory Atelier của GEM Bridal"
              fill
              priority
              sizes="(min-aspect-ratio: 4/3) 100vw, 260vw"
              className="object-cover object-[22%_50%] [@media(min-aspect-ratio:4/3)]:object-[64%_50%]"
            />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[26%] bg-gradient-to-b from-coffee/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-coffee/90 via-coffee/50 to-transparent md:h-[46%] md:from-coffee/80 md:via-coffee/30" />
      </div>

      <div className="h-content relative z-10 flex h-full flex-col justify-end px-5 pb-9 pt-[var(--header-h)] md:px-10 md:pb-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            {/* the cover art carries the title on wide screens; keep an h1 for SEO/screen readers and show it on narrow screens where the art is cropped */}
            <h1 className="caps mb-5 text-balance text-[clamp(2.4rem,11vw,3.6rem)] leading-[1.02] [@media(min-aspect-ratio:4/3)_and_(min-width:900px)]:sr-only">
              <span className="h-line mask-line"><span>Váy cưới</span></span>
              <span className="h-line mask-line"><span><em className="text-champagne">của riêng</em> bạn</span></span>
            </h1>
            <p className="h-fade max-w-md text-sm leading-relaxed text-ivory/85 md:text-[0.95rem]">
              Thiết kế sang trọng, tinh tế – để mỗi cô dâu tỏa sáng đúng cách của mình.
            </p>
            <div className="h-fade mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a
                href="#dat-lich"
                onClick={(e) => { e.preventDefault(); scrollToId("#dat-lich"); }}
                className="btn btn-gold justify-center"
              >
                <span>Đặt lịch thử váy</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#bo-suu-tap"
                onClick={(e) => { e.preventDefault(); scrollToId("#bo-suu-tap"); }}
                className="eyebrow group inline-flex items-center justify-center gap-2 whitespace-nowrap py-3 text-[0.68rem] text-ivory hover:text-champagne"
              >
                <span className="u-link">Khám phá bộ sưu tập</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* hotline card */}
          <a
            href={site.phoneHref}
            className="h-fade group flex items-center gap-4 self-start whitespace-nowrap rounded-full border border-ivory/25 bg-ivory/10 py-2.5 pl-2.5 pr-6 backdrop-blur-md transition-colors duration-500 hover:border-gold hover:bg-ivory/20 lg:self-auto"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 group-hover:rotate-12">
              <Phone className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="eyebrow text-[0.58rem] text-champagne">Hotline tư vấn</span>
              <span className="font-display text-xl tracking-wide">{site.phone}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
