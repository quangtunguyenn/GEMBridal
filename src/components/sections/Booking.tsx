"use client";
import { useEffect, useRef, useState } from "react";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import { site } from "@/data/site";
import { ArrowRight, Chat } from "@/components/ui/Icons";
import Select from "@/components/ui/Select";

const interests = ["Chưa xác định, cần tư vấn", "Ballgown", "Corset", "Voan & ren", "Organza", "Áo dài cưới"];
type Status = "idle" | "sending" | "ok" | "error";
const phoneRe = /^(0|\+84)\d{9}$/;

const field =
  "peer w-full border-0 border-b border-ink/20 bg-transparent px-0 pb-3 pt-6 text-base text-ink outline-none transition-colors placeholder-transparent focus:border-gold";
const lab =
  "pointer-events-none absolute left-0 top-1 text-[0.68rem] uppercase tracking-[0.22em] text-taupe transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-sm peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case peer-focus:top-1 peer-focus:text-[0.68rem] peer-focus:uppercase peer-focus:tracking-[0.22em] peer-focus:text-gold";

export default function Booking() {
  const [status, setStatus] = useState<Status>("idle");
  const dateRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = new Date().toISOString().slice(0, 10);
  }, []);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const errs: typeof errors = {};
    if ((data.name || "").trim().length < 2) errs.name = "Vui lòng nhập họ tên";
    if (!phoneRe.test((data.phone || "").replace(/[\s.-]/g, ""))) errs.phone = "Số điện thoại chưa hợp lệ";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    try {
      const r = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setStatus(r.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="dat-lich" className="relative overflow-hidden bg-bone py-20 md:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
        <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
          <Reveal image>
            <div className="relative aspect-[3/4] overflow-hidden" style={{ borderRadius: "999px 999px 0 0" }}>
              <Photo id={21} alt="Cô dâu trong váy corset đính đá của GEM Bridal" sizes="(min-width:1024px) 40vw, 90vw" />
            </div>
          </Reveal>
          <div className="absolute -right-3 bottom-10 grid h-32 w-32 place-items-center rounded-full bg-gold text-ink shadow-xl md:-right-8 md:h-40 md:w-40">
            <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full p-2">
              <defs><path id="bk" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
              <text style={{ fontSize: 9.5, letterSpacing: "0.26em", textTransform: "uppercase", fontWeight: 500 }} fill="currentColor"><textPath href="#bk">Đặt lịch thử váy • Đặt lịch thử váy • </textPath></text>
            </svg>
            <ArrowRight className="h-7 w-7 -rotate-45" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal><Eyebrow className="mb-6">Đặt lịch hẹn</Eyebrow></Reveal>
          <h2 className="caps text-[clamp(2.3rem,5vw,4.6rem)]">
            <span className="mask-line"><Reveal as="span" className="block">Hẹn gặp bạn</Reveal></span>
            <span className="mask-line"><Reveal as="span" delay={120} className="block"><em className="text-gold">trong tà váy cưới</em></Reveal></span>
          </h2>
          <Reveal delay={200}><p className="mt-6 max-w-xl text-taupe">Để lại thông tin, GEM sẽ liên hệ xác nhận lịch thử váy và tư vấn phong cách phù hợp nhất với bạn.</p></Reveal>

          {status === "ok" ? (
            <div role="status" className="mt-12 border border-gold/50 bg-ivory p-8 md:p-10">
              <p className="display text-3xl md:text-4xl">Cảm ơn bạn!</p>
              <p className="mt-3 text-taupe">GEM đã nhận được thông tin và sẽ liên hệ với bạn sớm nhất. Cần gấp? Hãy gọi <a className="u-link text-ink" href={site.phoneHref}>{site.phone}</a> hoặc nhắn Zalo.</p>
              <button onClick={() => setStatus("idle")} className="eyebrow u-link mt-6 text-[0.66rem]">Gửi thêm lịch hẹn</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-12 grid gap-x-8 gap-y-6 md:grid-cols-2">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="relative">
                <input id="b-name" name="name" required placeholder="Họ và tên" autoComplete="name" className={field} aria-invalid={!!errors.name} />
                <label htmlFor="b-name" className={lab}>Họ và tên *</label>
                {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
              </div>
              <div className="relative">
                <input id="b-phone" name="phone" type="tel" inputMode="tel" required placeholder="Số điện thoại / Zalo" autoComplete="tel" className={field} aria-invalid={!!errors.phone} />
                <label htmlFor="b-phone" className={lab}>SĐT / Zalo *</label>
                {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
              </div>
              <div className="relative">
                <input ref={dateRef} id="b-date" name="date" type="date" placeholder="Ngày dự kiến" className={`${field} !pt-6 text-ink/80`} />
                <label htmlFor="b-date" className="pointer-events-none absolute left-0 top-1 text-[0.68rem] uppercase tracking-[0.22em] text-taupe">Ngày muốn thử váy</label>
              </div>
              <Select id="b-int" name="interest" label="Phong cách quan tâm" options={interests} />
              <div className="relative md:col-span-2">
                <textarea id="b-note" name="note" rows={3} placeholder="Ghi chú" className={`${field} resize-none`} />
                <label htmlFor="b-note" className={lab}>Ghi chú (ngày cưới, concept mong muốn…)</label>
              </div>
              <div className="mt-2 flex flex-col gap-5 sm:flex-row sm:items-center md:col-span-2">
                <button type="submit" disabled={status === "sending"} className="btn btn-dark min-h-[4.5rem] justify-center disabled:opacity-60 max-sm:w-full">
                  <span>{status === "sending" ? "Đang gửi…" : "Gửi yêu cầu"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="group flex min-h-[4.5rem] w-full items-center gap-4 border sm:w-auto border-ink/15 py-3 pl-4 pr-5 transition-colors duration-500 hover:border-gold hover:bg-ivory/60">
                  <Chat className="h-11 w-11 shrink-0 rounded-[0.7rem] shadow-[0_8px_18px_-8px_rgba(191,154,72,0.7)] transition-transform duration-500 group-hover:scale-105" />
                  <span className="leading-tight">
                    <span className="eyebrow block text-[0.58rem] text-taupe">Nhắn Zalo ngay</span>
                    <span className="font-display mt-1 block text-[1.45rem] text-ink">{site.phone}</span>
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 sm:ml-3 text-ink/50 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-gold" />
                </a>
              </div>
              {status === "error" && <p role="alert" className="text-sm text-red-700 md:col-span-2">Chưa gửi được. Vui lòng thử lại hoặc gọi {site.phone}.</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
