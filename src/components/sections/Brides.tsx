"use client";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { brideStories } from "@/data/brides";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import { useLightbox } from "@/components/providers/Lightbox";
import { ArrowRight } from "@/components/ui/Icons";

/** "Cô dâu GEM" – real customer photos as expanding story panels (desktop) / swipe cards (mobile). */
export default function Brides() {
  const root = useRef<HTMLElement>(null);
  const [act, setAct] = useState(0);
  const { open } = useLightbox();

  useGSAP(
    () => {
      gsap.fromTo(".br-panel", { y: 90, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".br-stage", start: "top 82%" },
      });
      gsap.utils.toArray<HTMLElement>(".br-img").forEach((el) => {
        gsap.fromTo(el, { yPercent: 0, scale: 1.1, transformOrigin: "50% 0%" }, {
          yPercent: 0,
          scale: 1.03,
          ease: "none",
          scrollTrigger: { trigger: ".br-stage", start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  const openAlbum = (i: number) => {
    const s = brideStories[i];
    open(s.photos.map((p) => ({ src: p.src, ratio: p.w / p.h, alt: `${s.title} – cô dâu mặc váy GEM Bridal` })), 0, s.title, `${s.photos.length} khoảnh khắc`);
  };

  return (
    <section ref={root} id="co-dau" className="relative overflow-hidden bg-bone py-20 md:py-32">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end">
          <div>
            <Reveal><Eyebrow className="mb-5">Feedback từ cô dâu</Eyebrow></Reveal>
            <h2 className="caps text-[clamp(2.3rem,5vw,4.6rem)]">
              <span className="mask-line"><Reveal as="span" className="block">Cô dâu <em>của GEM</em></Reveal></span>
              <span className="mask-line"><Reveal as="span" delay={120} className="block">ngày trọng đại thật</Reveal></span>
            </h2>
          </div>
          <Reveal delay={200}>
            <p className="max-w-sm text-sm leading-relaxed text-taupe md:text-base">
              Những khoảnh khắc được các cô dâu gửi lại – từ tiệc cưới trong vườn, lễ truyền thống đến bộ ảnh studio, tất cả đều trong váy GEM Bridal.
            </p>
          </Reveal>
        </div>

        <div className="br-stage no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0 lg:h-[72svh] lg:min-h-[520px] lg:snap-none lg:gap-4 lg:overflow-visible">
          {brideStories.map((s, i) => {
            const on = act === i;
            const cover = s.photos[s.cover];
            return (
              <button
                key={s.id}
                type="button"
                onMouseEnter={() => setAct(i)}
                onFocus={() => setAct(i)}
                onClick={() => openAlbum(i)}
                aria-label={`${s.title} – xem ${s.photos.length} ảnh`}
                className={`br-panel group relative block aspect-[3/4] w-[78vw] shrink-0 snap-center overflow-hidden bg-cocoa text-left text-ivory transition-[flex-grow] duration-[900ms] ease-[var(--ease-out-expo)] sm:w-[46vw] lg:aspect-auto lg:w-auto lg:min-w-0 lg:flex-[1_1_0] ${
                  on ? "lg:flex-[3.6_1_0]" : ""
                }`}
              >
                <div className="br-img absolute -inset-y-[7%] inset-x-0">
                  <Photo src={cover.src} alt={`${s.title} – cô dâu mặc váy GEM Bridal`} sizes="(min-width:1024px) 45vw, 80vw" position={s.pos} className="transition-transform duration-[1600ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                </div>
                <div className={`absolute inset-0 bg-gradient-to-t from-coffee/85 via-coffee/10 to-coffee/25 transition-opacity duration-700 ${on ? "lg:opacity-100" : "lg:opacity-80"}`} />

                <span className={`font-display absolute left-5 top-4 text-3xl italic text-champagne transition-opacity duration-500 md:text-4xl ${on ? "" : "lg:opacity-0"}`}>{s.no}</span>

                {/* collapsed (desktop): vertical title */}
                <span
                  aria-hidden
                  className={`caps absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-xl tracking-[0.04em] [writing-mode:vertical-rl] [text-orientation:mixed] rotate-180 transition-opacity duration-500 lg:block ${on ? "opacity-0" : "opacity-100 delay-300"}`}
                >
                  {s.title}
                </span>

                {/* expanded / mobile: full caption */}
                <div className={`absolute inset-x-0 bottom-0 p-5 transition-all duration-700 ease-[var(--ease-out-expo)] md:p-7 lg:p-9 ${on ? "lg:translate-y-0 lg:opacity-100" : "lg:translate-y-6 lg:opacity-0"}`}>
                  <h3 className="caps text-[1.6rem] md:text-[2rem] lg:text-[2.4rem]">{s.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/80">{s.note}</p>
                  <span className="eyebrow mt-5 inline-flex items-center gap-3 text-[0.64rem] text-champagne">
                    Xem {s.photos.length} khoảnh khắc
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-champagne/60 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
