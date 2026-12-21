import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

type Props = {
  children: ReactNode;
  href: string;
  variant?: "gold" | "light" | "dark";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  external?: boolean;
  arrow?: boolean;
  /** replaces the default arrow */
  icon?: ReactNode;
  className?: string;
};

export default function Button({ children, href, variant = "gold", onClick, external, arrow = true, icon, className = "" }: Props) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`btn btn-${variant} ${className}`}
    >
      <span>{children}</span>
      {icon ?? (arrow && <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />)}
    </a>
  );
}
