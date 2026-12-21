"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { site, nav } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import Magnetic from "@/components/ui/Magnetic";
import { ArrowUpRight, Facebook, Mail, Messenger, Phone, Pin } from "@/components/ui/Icons";
import { scrollToId } from "@/lib/scroll";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
        gsap.fromTo(".ft-word span", { yPercent: 105 }, { yPercent: 0, stagger: 0.08, ease: "expo.out", duration: 1.6, scrollTrigger: { trigger: ".ft-word", start: "top 95%" } });
    },
    { scope: root },
  );
  const row = "group flex items-start gap-4 border-t border-ivory/10 py-5 transition-colors hover:text-gold";
  return (
    <footer ref={root} id="lien-he" className="relative overflow-hidden bg-coffee pt-20 text-ivory md:pt-32">
      <div className="mx-auto grid max-w-[1500px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal><Eyebrow tone="dark" className="mb-6">Liên hệ</Eyebrow></Reveal>
          <h2 className="caps text-[clamp(2.4rem,5.4vw,5rem)]">
            <span className="mask-line"><Reveal as="span" className="block">Ghé thăm</Reveal></span>
            <span className="mask-line"><Reveal as="span" delay={120} className="block"><em className="text-champagne">GEM Bridal</em></Reveal></span>
          </h2>
          <div className="mt-12 max-w-xl">
            <a className={row} href={site.mapsDirections} target="_blank" rel="noopener noreferrer"><Pin className="mt-1 h-5 w-5 shrink-0 text-gold" /><span><span className="eyebrow block text-[0.6rem] text-ivory/50">Địa chỉ</span>{site.address}</span></a>
            <a className={row} href={site.phoneHref}><Phone className="mt-1 h-5 w-5 shrink-0 text-gold" /><span><span className="eyebrow block text-[0.6rem] text-ivory/50">Hotline / Zalo</span><span className="font-display text-2xl">{site.phone}</span></span></a>
            <a className={row} href={`mailto:${site.email}`}><Mail className="mt-1 h-5 w-5 shrink-0 text-gold" /><span><span className="eyebrow block text-[0.6rem] text-ivory/50">Email</span>{site.email}</span></a>
            <div className="flex flex-wrap gap-3 border-t border-ivory/10 pt-6">
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-light !px-5 !py-3"><Facebook className="h-4 w-4" /><span>Facebook</span></a>
              <a href={site.messenger} target="_blank" rel="noopener noreferrer" className="btn btn-light !px-5 !py-3"><Messenger className="h-4 w-4" /><span>Messenger</span></a>
            </div>
          </div>
        </div>

        <Reveal className="lg:col-span-6" delay={150}>
          <div className="group relative h-[360px] overflow-hidden border border-ivory/10 md:h-[520px]">
            <iframe
              title="Bản đồ GEM Bridal – 56 Trần Văn Bỉnh, Cà Mau"
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale invert-[.9] contrast-[.9] transition duration-700 group-hover:grayscale-0 group-hover:invert-0"
            />
            <div className="absolute bottom-4 left-4">
              <Magnetic>
                <a href={site.mapsDirections} target="_blank" rel="noopener noreferrer" className="btn btn-gold !px-5 !py-3"><span>Chỉ đường</span><ArrowUpRight className="h-4 w-4" /></a>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-24 max-w-[1500px] px-5 md:mt-36 md:px-10">
        <div className="ft-word overflow-hidden text-center leading-[0.8]">
          <span className="display block text-[clamp(7rem,32vw,30rem)] tracking-[0.08em] text-champagne/90 pl-[0.08em]">GEM</span>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1500px] flex-col items-center justify-between gap-6 border-t border-ivory/10 px-5 py-8 pb-28 text-xs text-ivory/50 md:flex-row md:pl-10 md:pr-28 md:pb-8">
        <p>© 2026 GEM Bridal. Thiết kế &amp; cung cấp váy cưới cao cấp.</p>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {nav.map((n) => (
            <li key={n.href}><a href={n.href} className="u-link" onClick={(e) => { e.preventDefault(); scrollToId(n.href); }}>{n.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
