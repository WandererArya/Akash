"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "@/lib/gsap";
import { Chain } from "@/components/ui/primitives";

/** "A → B → C" chain whose stages light up in order as it scrolls through view. */
export function ScrubChain({ steps, className = "" }: { steps: readonly string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const chips = gsap.utils.toArray<HTMLElement>(".chain-chip", ref.current);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const st = ScrollTrigger.create({
          trigger: ref.current,
          start: "top 80%",
          end: "top 35%",
          scrub: true,
          onUpdate: (self) => {
            const lit = Math.round(self.progress * chips.length);
            chips.forEach((c, i) => (c.dataset.lit = String(i < lit)));
          },
        });
        return () => st.kill();
      });
      mm.add(MQ.reduced, () => chips.forEach((c) => (c.dataset.lit = "true")));
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      <Chain steps={steps} />
    </div>
  );
}
