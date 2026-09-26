"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/**
 * 3D tilt that follows the cursor (max 8°) with a soft light that tracks the
 * pointer across the border. Fine pointers + motion allowed only; keyboard
 * focus gets the same highlight via :focus-within styles.
 */
export function TiltCard({
  children,
  className = "",
  max = 8,
  as: Tag = "article",
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  as?: "article" | "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.motion} and ${MQ.finePointer}`, () => {
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3.out" });
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3.out" });
        gsap.set(el, { transformPerspective: 1000, transformStyle: "preserve-3d" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          ry((px - 0.5) * 2 * max);
          rx(-(py - 0.5) * 2 * max);
          el.style.setProperty("--mx", `${px * 100}%`);
          el.style.setProperty("--my", `${py * 100}%`);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} className={`tilt-card group relative ${className}`}>
      {children}
    </Tag>
  );
}
