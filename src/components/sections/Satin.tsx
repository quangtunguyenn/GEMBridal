"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { useLightbox } from "@/components/providers/Lightbox";

const cards = [
  { big: 64, inset: 66, name: "The Signature", title: "Dáng bồng satin champagne", text: "Chân váy xếp ly bất đối xứng cùng nơ lớn tạo nên phom dáng hiện đại, nổi bật.", alt: "Váy satin champagne xếp ly" },
  { big: 82, inset: 75, name: "Ethereal Flow", title: "Ren mềm như mây", text: "Nhiều lớp ren bồng bềnh, lấp lánh dưới ánh sáng – lãng mạn mà vẫn tinh tế.", alt: "Váy ren công chúa nhiều tầng" },
  { big: 79, inset: 73, name: "Blooming Elegance", title: "Organza nở hoa", text: "Đóa hoa organza khổng lồ trên vai – điểm nhấn táo bạo cho cô dâu cá tính.", alt: "Váy organza hoa hồng" },
];

export default function Satin() {
  const root = useRef<HTMLElement>(null);
  const { open } = useLightbox();

  useGSAP(
    () => {
      gsap.fromTo(".st-hero-img", { yPercent: 0, scale: 1.12, transformOrigin: "50% 0%" }, {
        yPercent: 6,
        scale: 1.02,
        ease: "none",
        scrollTrigger: { trigger: ".st-hero", start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(".st-card-frame", { y: 70 }, {
        y: -40,
        ease: "none",
        scrollTrigger: { trigger: ".st-hero", start: "top 80%", end: "bottom top", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".st-big").forEach((el) => {
        gsap.fromTo(el, { yPercent: 0, scale: 1.12, transformOrigin: "50% 0%" }, {
          yPercent: 0,
          scale: 1.02,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  const slides = (ids: number[]) => ids.map((id) => ({ id, alt: "Váy cưới satin GEM Bridal" }));

  return (
    <section ref={root} id="satin" className="grain relative overflow-hidden bg-[radial-gradient(ellipse_at_30%_20%,#3b2d1e_0%,#1c1610_70%)] py-20 text-ivory md:py-32">
      <div className="mx-auto max-w-[1300px] px-5 md:px-10">
        {/* feature */}
        <div className="st-hero relative grid gap-8 lg:grid-cols-12 lg:gap-0">
          <div className="relative z-10 lg:col-span-6 lg:pt-8">
            <Reveal>
              <p className="script text-[clamp(4rem,9vw,8rem)] leading-[0.8] text-champagne">Satin</p>
            </Reveal>
            <h2 className="caps -mt-2 text-[clamp(2.2rem,5vw,4.6rem)] md:-mt-4">
              <span className="mask-line"><Reveal as="span" className="block">Váy cưới satin</Reveal></span>
            </h2>
            <Reveal delay={150}>
              <p className="eyebrow mt-5 inline-block bg-ivory/10 px-4 py-2 text-[0.62rem] text-champagne">Vẻ đẹp của sự sang trọng tinh tế</p>
            </Reveal>
            <Reveal image className="mt-10">
              <div className="relative aspect-[3/4] w-full max-w-[520px] overflow-hidden">
                <div className="st-hero-img absolute -inset-y-[8%] inset-x-0">
                  <Photo id={2} alt="Váy satin ballgown với corset đính hoa 3D" sizes="(min-width:1024px) 40vw, 90vw" position="50% 0%" />
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6 lg:pt-40">
            <div className="st-card-frame relative mx-auto max-w-[560px] lg:mx-0 lg:ml-auto">
              <div className="relative aspect-[4/3] overflow-hidden bg-cocoa">
                <Photo id={33} alt="Váy satin xòe rộng với phom dáng tinh tế" sizes="(min-width:1024px) 36vw, 90vw" position="50% 0%" />
              </div>
              <div className="relative -mt-14 ml-auto w-[88%] bg-ivory p-7 text-ink shadow-2xl md:-mt-20 md:p-9">
                <p className="script text-4xl text-gold md:text-5xl">Timeless Grace</p>
                <p className="eyebrow mt-3 text-[0.62rem]">Satin trơn dáng xòe</p>
                <p className="mt-4 text-sm leading-relaxed text-ink/75">
                  Chân váy xòe bồng kết hợp thân corset đính hoa tinh xảo mang lại vẻ đẹp vượt thời gian.
                  Satin dày dặn tôn phom, nhẹ nhàng mà vẫn đầy kiêu hãnh.
                </p>
                <button
                 
                  onClick={() => open(slides([2, 33, 34, 3, 4, 12]), 0, "Satin", "Timeless Grace")}
                  className="u-link eyebrow mt-6 text-[0.64rem]"
                >
                  Xem chi tiết
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* three vertical cards */}
        <div className="mt-20 grid gap-6 md:mt-32 md:grid-cols-3 md:gap-8">
          {cards.map((c, i) => (
            <Reveal key={c.name} delay={i * 140}>
              <button
               
                onClick={() => open(slides([c.big, c.inset]), 0, c.name, c.title)}
                className="group relative block aspect-[3/4.3] w-full overflow-hidden bg-cocoa text-left"
              >
                <div className="st-big absolute -inset-y-[8%] inset-x-0">
                  <Photo id={c.big} alt={c.alt} sizes="(min-width:768px) 30vw, 90vw" className="transition-transform duration-[1600ms] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-coffee/60 via-transparent to-coffee/10" />
                <div className="absolute right-4 top-4 w-[30%] border-[3px] border-ivory/90 shadow-xl">
                  <div className="relative aspect-[3/4]"><Photo id={c.inset} alt={c.alt} sizes="12vw" /></div>
                </div>
                <div className="absolute inset-x-4 bottom-4 bg-ivory p-5 text-ink md:p-6">
                  <p className="script text-3xl text-gold md:text-4xl">{c.name}</p>
                  <p className="eyebrow mt-2 text-[0.6rem]">{c.title}</p>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-ink/70">{c.text}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
