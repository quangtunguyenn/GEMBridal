import type { ReactNode } from "react";
import Image from "next/image";

/** Small section label: GEM emblem + spaced caps. No rules/dashes. */
export default function Eyebrow({ children, tone = "light", className = "" }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={`eyebrow inline-flex items-center gap-3 text-[0.68rem] ${tone === "dark" ? "text-champagne" : "text-taupe"} ${className}`}>
      <Image src="/brand/gem-mark.webp" alt="" width={32} height={32} className="h-5 w-auto shrink-0" />
      <span>{children}</span>
    </p>
  );
}
