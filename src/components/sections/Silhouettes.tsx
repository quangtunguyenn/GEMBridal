"use client";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { silhouettes, toSlides } from "@/data/silhouettes";
import { photoSrc } from "@/components/ui/Photo";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import { useLightbox } from "@/components/providers/Lightbox";
import { ArrowRight } from "@/components/ui/Icons";

export default function Silhouettes() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { open } = useLightbox();
  const s = silhouettes[active];

  // animate cards whenever the silhouette changes
  useGSAP(
    () => {
      gsap.fromTo(".sil-card", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.12 });
      gsap.fromTo(".sil-img", { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out", stagger: 0.12 });
      gsap.fromTo(".sil-intro", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out" });
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  );

  const magnify = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x}%`);
    e.currentTarget.style.setProperty("--my", `${y}%`);
  };

  return (
    <section ref={root} id="bo-suu-tap" className="relative bg-bone py-20 md:py-32">
      <div className="mx-auto max-w-[1300px] px-5 md:px-10">
        <div className="mb-10 text-center md:mb-16">
          <Reveal><Eyebrow className="mb-5">Bộ sưu tập</Eyebrow></Reveal>
          <h2 className="caps text-[clamp(2.4rem,5.6vw,5rem)]">
            <span className="mask-line"><Reveal as="span" className="block">Chọn theo <em>dáng váy</em></Reveal></span>
          </h2>
        </div>

        {/* select by silhouette */}
        <div className="mb-12 flex flex-col gap-5 border-y hairline py-0 md:mb-16 md:flex-row md:items-center md:justify-center xl:justify-between">
          <p className="eyebrow hidden py-5 text-[0.68rem] xl:block">Chọn theo phom dáng</p>
          <div role="tablist" aria-label="Chọn theo phom dáng" className="flex flex-wrap justify-center gap-x-1 py-2 md:py-0">
            {silhouettes.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`eyebrow relative whitespace-nowrap px-3 py-3 text-[0.64rem] transition-colors md:px-3 md:py-5 xl:px-6 md:text-[0.68rem] ${active === i ? "text-ink" : "text-ink/50 hover:text-ink"}`}
              >
                {t.label}
                <span className={`absolute inset-x-3 bottom-0 h-px bg-ink transition-transform duration-500 md:inset-x-5 ${active === i ? "scale-x-100" : "scale-x-0"}`} />
              </button>
            ))}
          </div>
        </div>

        <p className="sil-intro mx-auto mb-12 max-w-xl text-center text-sm text-taupe md:mb-16 md:text-base">{s.intro}</p>

        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
          {s.featured.map((f, i) => (
            <button
              key={`${s.id}-${f.id}`}
             
              onPointerMove={magnify}
              onClick={() => open(toSlides(s.all, `Váy cưới GEM Bridal – ${s.label}`), s.all.indexOf(f.id), s.label, `${s.all.length} thiết kế`)}
              className="sil-card group block w-[72vw] shrink-0 snap-start self-start text-left sm:w-[44vw] md:w-auto"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
                <div className="sil-img absolute inset-0">
                  <Photo id={f.id} alt={`${f.name} – ${s.label}`} sizes="(min-width:768px) 30vw, 72vw" className="transition-transform duration-[1600ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
                </div>
                {/* fabric zoom lens (hover, fine pointers) */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-4 right-4 hidden h-[34%] w-[34%] scale-75 border-[3px] border-ivory bg-no-repeat opacity-0 shadow-2xl transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100 [@media(hover:hover)]:block"
                  style={{
                    backgroundImage: `url(${photoSrc(f.id)})`,
                    backgroundSize: "340%",
                    backgroundPosition: "var(--mx,50%) var(--my,50%)",
                  }}
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-3 border-b hairline pb-3">
                <span className="caps text-lg md:text-xl">
                  <span className="mr-2 text-taupe">0{i + 1} /</span>{f.name}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 -rotate-45 text-ink/50 transition-transform duration-500 group-hover:rotate-0 group-hover:text-ink" />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center md:mt-16">
          <button
            onClick={() => open(toSlides(s.all, `Váy cưới GEM Bridal – ${s.label}`), 0, s.label, `${s.all.length} thiết kế`)}
            className="btn btn-dark"
          >
            <span>Xem tất cả {s.all.length} thiết kế</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
