"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/**
 * Subtle follower ring (desktop, fine pointer, motion allowed). The native
 * cursor stays visible — this only adds a soft ring that grows over
 * interactive elements, in keeping with the restrained reference style.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(`${MQ.motion} and ${MQ.finePointer} and ${MQ.desktop}`, () => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      let visible = false;
      const move = (e: PointerEvent) => {
        if (!visible) {
          gsap.set(el, { x: e.clientX, y: e.clientY });
          gsap.to(el, { autoAlpha: 1, duration: 0.4 });
          visible = true;
        }
        xTo(e.clientX);
        yTo(e.clientY);
        const interactive = (e.target as Element | null)?.closest("a, button, [data-cursor], input, textarea, select, label, summary");
        el.dataset.state = interactive ? "hover" : "idle";
      };
      const leave = () => {
        gsap.to(el, { autoAlpha: 0, duration: 0.3 });
        visible = false;
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  });

  return (
    <div ref={ref} aria-hidden="true" data-state="idle" className="cursor-ring pointer-events-none fixed left-0 top-0 z-[70] invisible opacity-0">
      <span />
    </div>
  );
}
