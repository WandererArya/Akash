"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { SplitReveal } from "@/components/motion/Reveal";

/**
 * "Loose parts → assembled": cards start scattered/misaligned and scrub into a
 * precise grid as the section scrolls in — disconnected becomes one system.
 */
export function PainGrid({ items, lead, closing }: { items: { title: string; body: string }[]; lead?: string; closing?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-part]");
        const seed = [
          [-40, 60, -5],
          [30, -30, 4],
          [60, 40, -3],
          [-60, -20, 6],
          [20, 70, -4],
          [50, -50, 3],
        ];
        gsap.fromTo(
          cards,
          {
            x: (i) => seed[i % seed.length][0],
            y: (i) => seed[i % seed.length][1],
            rotation: (i) => seed[i % seed.length][2],
            opacity: 0.25,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            ease: "power2.out",
            stagger: 0.04,
            scrollTrigger: { trigger: ref.current, start: "top 85%", end: "center 55%", scrub: 0.8 },
          },
        );
        // Once aligned, a thin lock line draws under each card.
        gsap.from("[data-lock]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1,
          stagger: 0.06,
          scrollTrigger: { trigger: ref.current, start: "center 55%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="flex flex-col gap-12">
      {lead && <p className="label">{lead}</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.title} data-part className="glass relative flex flex-col gap-3 overflow-hidden p-7">
            <span className="label !text-[0.72rem] text-muted-gray">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-h3 font-semibold">{it.title}</h3>
            <p className="text-muted-gray">{it.body}</p>
            <span data-lock aria-hidden="true" className="absolute inset-x-7 bottom-0 h-px bg-gradient-to-r from-transparent via-electric-blue to-transparent" />
          </li>
        ))}
      </ul>
      {closing && (
        <SplitReveal className="max-w-3xl text-h2 font-semibold text-balance">
          {closing}
        </SplitReveal>
      )}
    </div>
  );
}
