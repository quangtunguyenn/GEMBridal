import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Be_Vietnam_Pro, Pinyon_Script } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/providers/AppShell";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://gembridal.vn"),
  title: "GEM Bridal – Váy cưới thiết kế cao cấp tại Cà Mau",
  description:
    "GEM Bridal – thương hiệu thiết kế và cung cấp váy cưới cao cấp tại Cà Mau. Khám phá các bộ sưu tập ballgown, corset, voan ren, organza và áo dài cưới. Đặt lịch thử váy ngay.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  keywords: ["váy cưới Cà Mau", "GEM Bridal", "váy cưới cao cấp", "thiết kế váy cưới", "áo dài cưới"],
  openGraph: {
    title: "GEM Bridal – Váy cưới thiết kế cao cấp",
    description: "Vẻ đẹp sang trọng, tinh tế cho ngày trọng đại. Đặt lịch thử váy tại GEM Bridal – Cà Mau.",
    images: [{ url: "/images/gem-03.webp", width: 1000, height: 1500 }],
    locale: "vi_VN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1c1610",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${cormorant.variable} ${beVietnam.variable} ${pinyon.variable}`}>
      <body>
        <noscript>
          <style>{`#preloader{display:none!important}.reveal,.reveal-img,.reveal-img>*{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
