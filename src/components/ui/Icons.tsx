type P = { className?: string };
const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const ArrowRight = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);
export const ArrowLeft = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M20 12H4M10 6l-6 6 6 6" /></svg>
);
export const ArrowUpRight = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const Close = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M5 5l14 14M19 5 5 19" /></svg>
);
export const Phone = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
export const Mail = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
);
export const Pin = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
/** Official Zalo logo (colour). */
export const Chat = ({ className }: P) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/brand/zalo.svg" alt="" width={24} height={24} className={className} draggable={false} aria-hidden />
);
export const Messenger = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M12 3C7 3 3.5 6.6 3.5 11c0 2.4 1.1 4.5 2.8 5.9V21l3.2-1.8c.8.2 1.6.3 2.5.3 5 0 8.5-3.600 8.500-8.500S17 3 12 3Z" /><path d="m7.500 13.500 3.500-3.700 2.200 2.200 3.300-2.700" /></svg>
);
export const Facebook = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M14 8.500h2.500V5H14a3.500 3.500 0 0 0-3.500 3.500V11H8v3.500h2.500V21H14v-6.500h2.500L17 11h-3V8.500Z" /></svg>
);
export const Menu = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M4 8h16M4 16h16" /></svg>
);
export const Sparkle = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" className={className} aria-hidden><path d="M12 0c.6 6.500 5.500 11.400 12 12-6.500.6-11.400 5.500-12 12-.6-6.500-5.500-11.400-12-12C6.500 11.400 11.400 6.500 12 0Z" /></svg>
);
