"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/**
 * Separate capabilities drifting apart, then pulled onto one line and joined —
 * "build the system around the business". Decorative; the copy carries meaning.
 */
export function ConnectedNodes({ nodes }: { nodes: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", end: "center 50%", scrub: 0.8 } });
        tl.fromTo(
          "[data-node]",
          { y: (i) => [-50, 40, -30, 55][i % 4], x: (i) => [-20, 30, -25, 15][i % 4], opacity: 0.35 },
          { y: 0, x: 0, opacity: 1, ease: "power2.out", stagger: 0.05 },
        ).fromTo("[data-link]", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0.4);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className="relative py-10">
      <span data-link className="absolute left-[8%] right-[8%] top-1/2 h-px origin-left bg-gradient-to-r from-electric-blue via-soft-white to-amber-gold" />
      <div className="relative grid grid-cols-2 gap-4 md:grid-cols-4">
        {nodes.map((n) => (
          <div key={n} data-node className="glass mx-auto flex min-h-24 w-full items-center justify-center p-5 text-center font-semibold">
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}
