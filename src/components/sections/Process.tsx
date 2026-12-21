"use client";
import { useCallback, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { processSteps } from "@/data/silhouettes";
import { getLenis, scrollToId } from "@/lib/scroll";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import { ArrowRight } from "@/components/ui/Icons";
import Image from "next/image";

/**
 * "Working process" strip (Evrone-style): big numerals, the active step expands to show its copy.
 * On desktop the section is pinned and scrolling advances the step; on mobile each step activates as it crosses the screen.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const trig = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const n = processSteps.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        // Coming back from below: jump to the pin start with the last step held, so scrolling up leaves at once
        let hold = false;
        const st = ScrollTrigger.create({
          trigger: ".pr-stage",
          start: "top top",
          end: () => `+=${window.innerHeight * 0.55 * n}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onEnterBack: (self) => {
            hold = true;
            setActive(n - 1);
            const lenis = getLenis();
            if (lenis) lenis.scrollTo(self.start, { immediate: true, force: true });
            else window.scrollTo(0, self.start);
          },
          onLeaveBack: () => {
            hold = false;
          },
          onUpdate: (self) => {
            if (hold) {
              if (self.direction > 0 && self.progress > 0.03) hold = false;
              else return;
            }
            setActive(Math.min(n - 1, Math.floor(self.progress * n)));
          },
        });
        trig.current = st;
        return () => {
          trig.current = null;
        };
      });
      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".pr-item").forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 62%",
            end: "bottom 62%",
            onToggle: (self) => self.isActive && setActive(i),
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // clicking a step on desktop scrolls to its slice of the pinned range
  const pick = useCallback(
    (i: number) => {
      const st = trig.current;
      const lenis = getLenis();
      if (st && window.matchMedia("(min-width: 1024px)").matches) {
        const y = st.start + ((i + 0.5) / n) * (st.end - st.start);
        if (lenis) lenis.scrollTo(y, { duration: 1.4 });
        else window.scrollTo({ top: y, behavior: "smooth" });
      } else setActive(i);
    },
    [n],
  );

  return (
    <section ref={root} id="hanh-trinh" className="relative bg-ivory text-ink">
      <div className="pr-stage relative flex flex-col justify-center overflow-hidden pb-20 pt-[21rem] lg:min-h-[100svh] lg:py-0 lg:pt-[var(--header-h)]">
        {/* background photo – a banner above the copy on mobile, a full-bleed backdrop (mirrored so she sits on the right) on desktop */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[27rem] lg:inset-0 lg:h-auto">
          <Image src="/images/process-bg.webp" alt="" fill sizes="(min-width:1024px) 100vw, 700px" quality={72} className="object-cover object-[8%_30%] lg:-scale-x-100 lg:object-[50%_0%]" />
          {/* mobile: fade the banner into the page */}
          <div className="absolute inset-0 lg:hidden" style={{ background: "linear-gradient(to bottom, rgba(250,248,243,.55) 0%, rgba(250,248,243,0) 16%, rgba(250,248,243,0) 52%, #faf8f3 100%)" }} />
          {/* desktop: keep her visible on the right, fade the edges into ivory so the copy stays legible */}
          <div className="absolute inset-0 hidden lg:block" style={{ background: "linear-gradient(to bottom, rgba(250,248,243,.9) 0%, rgba(250,248,243,0) 22%, rgba(250,248,243,0) 55%, #faf8f3 92%)" }} />
          <div className="absolute inset-0 hidden lg:block" style={{ background: "linear-gradient(to right, rgba(250,248,243,.96) 0%, rgba(250,248,243,.8) 28%, rgba(250,248,243,0) 58%)" }} />
        </div>
        <div className="relative mx-auto w-full max-w-[1500px] px-5 md:px-10">
          <div className="mb-10 max-w-xl lg:mb-14">
            <Reveal><Eyebrow className="mb-5">Hành trình chọn váy</Eyebrow></Reveal>
            <h2 className="caps text-[clamp(2.2rem,4.6vw,4.2rem)]">
              <span className="mask-line"><Reveal as="span" className="block">Bốn bước đến <em>chiếc váy</em></Reveal></span>
              <span className="mask-line"><Reveal as="span" delay={120} className="block">trong mơ</Reveal></span>
            </h2>
            <Reveal delay={200}>
              <p className="mt-5 text-sm leading-relaxed text-taupe md:text-base">
                Từ buổi tư vấn đầu tiên đến ngày nhận váy, GEM đồng hành cùng bạn qua từng bước rõ ràng, nhẹ nhàng.
              </p>
            </Reveal>
          </div>

          <ol className="flex flex-col gap-2 lg:flex-row lg:gap-5">
            {processSteps.map((s, i) => {
              const on = i === active;
              return (
                <li
                  key={s.no}
                  className={`pr-item group relative min-w-0 overflow-hidden border-t pt-4 transition-[flex-grow,border-color] duration-[900ms] ease-[var(--ease-out-expo)] lg:flex-[1_1_0] ${
                    on ? "border-ink lg:flex-[3.4_1_0]" : i < active ? "border-ink/40" : "border-ink/15"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-current={on ? "step" : undefined}
                    aria-label={`Bước ${i + 1}: ${s.title}`}
                    className="flex w-full items-start gap-5 text-left lg:gap-8"
                  >
                    <span
                      className={`font-display shrink-0 text-[5.2rem] leading-[0.85] [font-variant-numeric:lining-nums] transition-colors duration-700 lg:text-[clamp(6rem,11vw,10.5rem)] ${
                        on ? "text-ink" : "text-ink/20 group-hover:text-gold"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span
                      className={`block min-w-0 pt-2 transition-all duration-700 ease-[var(--ease-out-expo)] lg:min-w-[17rem] lg:pt-4 ${
                        on ? "opacity-100 lg:translate-x-0" : "opacity-45 lg:translate-x-6 lg:opacity-0"
                      }`}
                    >
                      <span className="caps block text-[1.35rem] md:text-[1.6rem]">{s.title}</span>
                      <span className="mt-3 block max-w-md text-sm leading-relaxed text-taupe">{s.text}</span>
                    </span>
                  </button>
                  {/* progress hairline */}
                  <span aria-hidden className={`absolute left-0 top-[-1px] h-px bg-gold transition-all duration-[900ms] ease-[var(--ease-out-expo)] ${on ? "w-full" : "w-0"}`} />
                </li>
              );
            })}
          </ol>

          <div className="mt-10 lg:mt-14">
            <a href="#dat-lich" onClick={(e) => { e.preventDefault(); scrollToId("#dat-lich"); }} className="btn btn-dark">
              <span>Đặt lịch thử váy</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
