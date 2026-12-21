"use client";
import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import { scrollToId } from "@/lib/scroll";
import { site } from "@/data/site";
import { Pin, Phone } from "@/components/ui/Icons";

export default function Showroom() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      // poster opens like a curtain, then drifts against the scroll
      gsap.fromTo(".sr-poster", { clipPath: "inset(0% 0% 100% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: { trigger: ".sr-poster", start: "top 82%" },
      });
      gsap.fromTo(".sr-poster-img", { yPercent: 0, scale: 1.1, transformOrigin: "50% 0%" }, {
        yPercent: 0,
        scale: 1.02,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(".sr-frame", { y: 60, rotate: -2 }, {
        y: -30,
        rotate: 2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="showroom" className="grain relative overflow-hidden bg-[radial-gradient(ellipse_at_70%_30%,#3b2d1e_0%,#1c1610_70%)] py-20 text-ivory md:py-32">
      <div className="mx-auto grid max-w-[1300px] items-center gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
          <div className="sr-frame relative">
            <div className="absolute -inset-3 border border-champagne/30 md:-inset-4" aria-hidden />
            <div className="sr-poster relative aspect-[3/4] overflow-hidden bg-cocoa">
              <div className="sr-poster-img absolute -inset-y-[7%] inset-x-0">
                <Image src="/images/showroom.webp" alt="Showroom GEM Bridal – nàng cứ thử đến khi thật sự yêu thích" fill sizes="(min-width:1024px) 38vw, 90vw" className="object-cover object-top" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <Reveal><Eyebrow tone="dark" className="mb-6">Ghé thăm showroom</Eyebrow></Reveal>
          <h2 className="caps text-[clamp(2.4rem,5.4vw,5rem)]">
            <span className="mask-line"><Reveal as="span" className="block">Trải nghiệm <em className="text-champagne">showroom</em></Reveal></span>
            <span className="mask-line"><Reveal as="span" delay={120} className="block">tại Cà Mau</Reveal></span>
          </h2>
          <Reveal delay={200}>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-ivory/75">
              Nhiều đường ren, chất liệu và phom dáng đang chờ bạn. Hãy đến thử thật nhiều, chạm vào từng chi tiết và chọn chiếc váy khiến bạn thật sự yêu thích.
            </p>
          </Reveal>
          <Reveal delay={280} className="mt-8 space-y-4 text-sm">
            <p className="flex items-start gap-3"><Pin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{site.address}</p>
            <p className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><a href={site.phoneHref} className="u-link">{site.phone}</a></p>
          </Reveal>
          <Reveal delay={360} className="mt-10 grid max-w-[34rem] gap-4 sm:grid-cols-2">
            <Button href="#dat-lich" variant="gold" className="justify-between" onClick={(e) => { e.preventDefault(); scrollToId("#dat-lich"); }}>Đặt lịch thử váy</Button>
            <Button href={site.mapsDirections} variant="light" external className="justify-between" icon={<Pin className="h-4 w-4" />}>Chỉ đường</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
