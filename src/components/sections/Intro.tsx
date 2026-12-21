"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Photo from "@/components/ui/Photo";
import SplitWords from "@/components/ui/SplitWords";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { scrollToId } from "@/lib/scroll";

const TEXT =
  "Xin chào, chúng tôi là GEM Bridal – thương hiệu thiết kế và cung cấp váy cưới cao cấp tại Cà Mau. Từ satin dựng khối, ren mềm đến organza bồng bềnh, mỗi thiết kế được chăm chút để cô dâu tỏa sáng theo cách riêng của mình.";

const row = [
  { id: 28, alt: "Cô dâu nâng voan ren", cls: "mt-10 md:mt-24", speed: 40 },
  { id: 4, alt: "Cô dâu với corset đính hoa 3D", cls: "", speed: -30 },
  { id: 32, alt: "Cô dâu với voan ren viền thêu", cls: "mt-10 md:mt-24", speed: 40 },
];

export default function Intro() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(".intro-words .w", { opacity: 0.12 }, {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: { trigger: ".intro-words", start: "top 85%", end: "bottom 55%", scrub: true },
      });
      gsap.fromTo(".intro-main", { yPercent: 7 }, {
        yPercent: -7,
        ease: "none",
        scrollTrigger: { trigger: ".intro-top", start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".intro-row-item").forEach((el) => {
        gsap.fromTo(el, { y: Number(el.dataset.speed) }, {
          y: -Number(el.dataset.speed),
          ease: "none",
          scrollTrigger: { trigger: ".intro-row", start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="gioi-thieu" className="relative overflow-hidden bg-ivory py-20 md:py-32">
      <div className="intro-top mx-auto grid max-w-[1200px] items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2 className="caps text-[clamp(2.2rem,4.4vw,4.1rem)]">
            <span className="mask-line"><Reveal as="span" className="block">Tỏa sáng <em>trong</em></Reveal></span>
            <span className="mask-line"><Reveal as="span" delay={120} className="block">Ngày trọng đại</Reveal></span>
          </h2>
          <p className="intro-words mt-8 text-[0.95rem] leading-[1.85] text-ink/80 md:text-base">
            <SplitWords text={TEXT} />
          </p>
          <Reveal className="mt-9">
            <Button href="#bo-suu-tap" variant="dark" onClick={(e) => { e.preventDefault(); scrollToId("#bo-suu-tap"); }}>Xem bộ sưu tập</Button>
          </Reveal>
        </div>
        <div className="lg:col-span-6">
          <Reveal image>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden">
              <div className="intro-main absolute -inset-y-[8%] inset-x-0">
                <Photo id={49} alt="Cô dâu mặc váy ren dài tay cùng voan cưới" sizes="(min-width:1024px) 40vw, 90vw" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="intro-row mx-auto mt-20 grid max-w-[1200px] grid-cols-3 items-start gap-3 px-5 md:mt-32 md:gap-8 md:px-10">
        {row.map((r, i) => (
          <div key={r.id} className={`intro-row-item ${r.cls}`} data-speed={r.speed}>
            <Reveal image delay={i * 150}>
              <div className="relative aspect-[2/3] overflow-hidden bg-bone">
                <Photo id={r.id} alt={r.alt} sizes="(min-width:1024px) 22vw, 32vw" />
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
