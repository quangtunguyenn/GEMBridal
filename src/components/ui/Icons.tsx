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
  <img src="/brand/zalo-icon.svg" alt="" width={24} height={24} className={className} draggable={false} aria-hidden />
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

/** Zalo bubble, single colour (currentColor) with the wordmark cut out – for dark backgrounds. */
export const ZaloMark = ({ className }: P) => (
  <svg width={20} height={20} viewBox="0 0 50 46" className={className} fill="currentColor" aria-hidden>
    <path fillRule="evenodd" d="M7.779 43.5892C10.1019 43.846 13.0061 43.1836 15.0682 42.1825C24.0225 47.1318 38.0197 46.8954 46.4923 41.4732C46.8209 40.9803 47.1279 40.4677 47.4128 39.9363C49.1062 36.7779 50.0004 33.22 50.0004 27.1316V22.7175C50.0004 16.629 49.1062 13.0711 47.4128 9.91273C45.7385 6.75436 43.2461 4.28093 40.0877 2.58758C36.9293 0.894239 33.3714 0 27.283 0H22.8499C17.6644 0 14.2982 0.652754 11.4699 1.89893C11.3153 2.03737 11.1636 2.17818 11.0151 2.32135C2.71734 10.3203 2.08658 27.6593 9.12279 37.0782C9.13064 37.0921 9.13933 37.1061 9.14889 37.1203C10.2334 38.7185 9.18694 41.5154 7.55068 43.1516C7.28431 43.399 7.37944 43.5512 7.779 43.5892Z M20.5632 17H10.8382V19.0853H17.5869L10.9329 27.3317C10.7244 27.635 10.5728 27.9194 10.5728 28.5639V29.0947H19.748C20.203 29.0947 20.5822 28.7156 20.5822 28.2606V27.1421H13.4922L19.748 19.2938C19.8428 19.1801 20.0134 18.9716 20.0893 18.8768L20.1272 18.8199C20.4874 18.2891 20.5632 17.8341 20.5632 17.2844V17ZM32.9416 29.0947H34.3255V17H32.2402V28.3933C32.2402 28.7725 32.5435 29.0947 32.9416 29.0947ZM25.814 19.6924C23.1979 19.6924 21.0747 21.8156 21.0747 24.4317 21.0747 27.0478 23.1979 29.171 25.814 29.171 28.4301 29.171 30.5533 27.0478 30.5533 24.4317 30.5723 21.8156 28.4491 19.6924 25.814 19.6924ZM25.814 27.2184C24.2785 27.2184 23.0273 25.9672 23.0273 24.4317 23.0273 22.8962 24.2785 21.645 25.814 21.645 27.3495 21.645 28.6007 22.8962 28.6007 24.4317 28.6007 25.9672 27.3685 27.2184 25.814 27.2184ZM40.4867 19.6162C37.8516 19.6162 35.7095 21.7584 35.7095 24.3934 35.7095 27.0285 37.8516 29.1707 40.4867 29.1707 43.1217 29.1707 45.2639 27.0285 45.2639 24.3934 45.2639 21.7584 43.1217 19.6162 40.4867 19.6162ZM40.4867 27.2181C38.9322 27.2181 37.681 25.9669 37.681 24.4124 37.681 22.8579 38.9322 21.6067 40.4867 21.6067 42.0412 21.6067 43.2924 22.8579 43.2924 24.4124 43.2924 25.9669 42.0412 27.2181 40.4867 27.2181ZM29.4562 29.0944H30.5747V19.957H28.6221V28.2793C28.6221 28.7153 29.0012 29.0944 29.4562 29.0944Z M29.4562 29.0944H30.5747V19.957H28.6221V28.2793C28.6221 28.7153 29.0012 29.0944 29.4562 29.0944Z" transform="translate(0 -1)" />
  </svg>
);
