"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/** A list that starts as scattered, tilted parts and scrubs into clean alignment. */
export function AlignChips({ items }: { items: string[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-chip]",
          {
            x: () => gsap.utils.random(-50, 50),
            y: () => gsap.utils.random(-30, 40),
            rotation: () => gsap.utils.random(-7, 7),
            opacity: 0.3,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            stagger: 0.03,
            ease: "power2.out",
            scrollTrigger: { trigger: ref.current, start: "top 90%", end: "center 60%", scrub: 0.8 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <ul ref={ref} className="flex flex-wrap gap-3">
      {items.map((t) => (
        <li key={t} data-chip className="rounded-full border border-[var(--line-strong)] bg-[var(--surface-glass)] px-5 py-2.5 font-semibold backdrop-blur-sm">
          {t}
        </li>
      ))}
    </ul>
  );
}
