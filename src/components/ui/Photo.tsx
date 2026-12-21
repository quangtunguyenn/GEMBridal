import Image from "next/image";
import blur from "@/data/blur.json";

const pad = (n: number) => String(n).padStart(2, "0");
export const photoSrc = (n: number) => `/images/gem-${pad(n)}.webp`;

type Props = {
  /** index of /public/images/gem-XX.webp */
  id?: number;
  /** or an explicit public path */
  src?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** CSS object-position; default keeps heads in frame (all portraits are head-at-top) */
  position?: string;
};

/** Fills its (relatively positioned, sized) parent. */
export default function Photo({ id = 0, src, alt, sizes, priority, className = "", position = "50% 12%" }: Props) {
  return (
    <Image
      src={src ?? photoSrc(id)}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      {...(src ? {} : { placeholder: "blur" as const, blurDataURL: (blur as Record<string, string>)[`gem-${pad(id)}`] })}
      className={`object-cover ${className}`}
      style={{ objectPosition: position }}
      draggable={false}
    />
  );
}
