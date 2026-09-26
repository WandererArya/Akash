"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/** Diagnostic feel: a thin scan line passes over each audit area in sequence. */
export function ScanPanels({ items }: { items: { title: string; body: string }[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-scan-panel]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
        panels.forEach((p, i) => {
          const line = p.querySelector("[data-scan-line]");
          tl.fromTo(p, { autoAlpha: 0.25 }, { autoAlpha: 1, duration: 0.6, ease: "power2.out" }, i * 0.22)
            .fromTo(line, { top: "0%", autoAlpha: 1 }, { top: "100%", duration: 0.9, ease: "power2.inOut" }, i * 0.22)
            .to(line, { autoAlpha: 0, duration: 0.3 }, i * 0.22 + 0.8)
            .fromTo(p.querySelector("[data-scan-mark]"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, i * 0.22 + 0.7);
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <ul ref={ref} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <li key={it.title} data-scan-panel className="glass relative flex flex-col gap-3 overflow-hidden p-8">
          <span data-scan-line aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-blue to-transparent opacity-0 shadow-[0_0_12px_var(--glow-blue)]" />
          <span data-scan-mark aria-hidden="true" className="size-2 rounded-full bg-amber-gold" />
          <h3 className="text-h3 font-semibold">{it.title}</h3>
          <p className="text-muted-gray">{it.body}</p>
        </li>
      ))}
    </ul>
  );
}
