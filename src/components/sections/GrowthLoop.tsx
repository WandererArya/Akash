"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "@/lib/gsap";

/**
 * A closed loop (not a line): stages sit on a ring, and a marker travels the
 * ring as the section scrolls, lighting each stage in turn.
 */
export function GrowthLoop({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = steps.length;
  const R = 150;

  useGSAP(
    () => {
      const nodes = gsap.utils.toArray<HTMLElement>("[data-loop-step]", ref.current);
      const arc = ref.current!.querySelector<SVGCircleElement>("[data-loop-arc]")!;
      const marker = ref.current!.querySelector<SVGGElement>("[data-loop-marker]")!;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const st = ScrollTrigger.create({
          trigger: ref.current,
          start: "top 75%",
          end: "bottom 45%",
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            arc.style.strokeDashoffset = String(1 - p);
            marker.setAttribute("transform", `rotate(${p * 360 - 90} 200 200)`);
            nodes.forEach((el, i) => (el.dataset.lit = String(p >= i / n - 0.001)));
          },
        });
        return () => st.kill();
      });
      mm.add(MQ.reduced, () => {
        arc.style.strokeDashoffset = "0";
        nodes.forEach((el) => (el.dataset.lit = "true"));
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[26rem]">
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden="true">
        <circle cx="200" cy="200" r={R} fill="none" stroke="var(--line-soft)" />
        <circle
          data-loop-arc
          cx="200"
          cy="200"
          r={R}
          fill="none"
          stroke="var(--color-amber-gold)"
          strokeWidth="1.5"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
          transform="rotate(-90 200 200)"
        />
        <g data-loop-marker transform="rotate(-90 200 200)">
          <circle cx={200 + R} cy="200" r="5" fill="var(--color-soft-white)" />
        </g>
      </svg>
      <ol className="absolute inset-0">
        {steps.map((s, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + (Math.cos(a) * R * 100) / 400;
          const y = 50 + (Math.sin(a) * R * 100) / 400;
          return (
            <li
              key={s}
              data-loop-step
              data-lit="true"
              className="loop-step absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[var(--line-strong)] bg-void px-4 py-2 text-sm font-semibold"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {s}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
