import type { ReactNode } from "react";
import SmoothScroll from "./SmoothScroll";
import Preloader from "./Preloader";
import LightboxProvider from "./Lightbox";
import Header from "@/components/layout/Header";
import FloatingContact from "@/components/layout/FloatingContact";

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <LightboxProvider>
      <SmoothScroll />
      <Preloader />
      <Header />
      <main>{children}</main>
      <FloatingContact />
    </LightboxProvider>
  );
}
