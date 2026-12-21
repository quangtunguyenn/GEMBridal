"use client";
import { useRevealOnView } from "@/hooks/useInView";
import type { CSSProperties, ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  image?: boolean;
};

/** Scroll-triggered fade/rise (or clip-reveal for images). */
export default function Reveal({ children, as: Tag = "div", delay = 0, className = "", image }: Props) {
  const ref = useRevealOnView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`${image ? "reveal-img" : "reveal"} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
