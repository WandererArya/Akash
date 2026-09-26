"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MQ } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger scrubs
 * stay in lock-step. Disabled entirely for prefers-reduced-motion and on
 * coarse pointers (native touch scrolling is already smooth and predictable).
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MQ.motion} and ${MQ.finePointer}`, () => {
      const instance = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
      const tick = (time: number) => instance.raf(time * 1000);
      instance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
      return () => {
        gsap.ticker.remove(tick);
        instance.destroy();
        setLenis(null);
      };
    });
    return () => mm.revert();
  }, []);

  // New route: start at the top and let triggers re-measure the new layout.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
