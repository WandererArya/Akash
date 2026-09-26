"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "@/lib/gsap";

/**
 * Vertical production rail. A light node travels down, scrub-linked to scroll,
 * and each stage "locks in" as the node reaches it. Not pinned. The ↓ arrows in
 * the source copy are expressed by the rail itself.
 */
export function Conveyor({ steps, numbered = false }: { steps: { title: string; body: string }[]; numbered?: boolean }) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const stages = gsap.utils.toArray<HTMLElement>("[data-stage]", el);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        stages.forEach((s) => (s.dataset.active = "false"));
        gsap.fromTo(
          "[data-rail-fill]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 60%", scrub: 0.5 } },
        );
        gsap.fromTo(
          "[data-rail-node]",
          { top: "0%" },
          { top: "100%", ease: "none", scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 60%", scrub: 0.5 } },
        );
        const triggers = stages.map((s) =>
          ScrollTrigger.create({
            trigger: s,
            start: "top 62%",
            onEnter: () => {
              s.dataset.active = "true";
              gsap.fromTo(s.querySelector("[data-stage-body]"), { x: 18 }, { x: 0, duration: 0.9, ease: "power4.out" });
            },
            onLeaveBack: () => (s.dataset.active = "false"),
          }),
        );
        return () => triggers.forEach((t) => t.kill());
      });
      mm.add(MQ.reduced, () => stages.forEach((s) => (s.dataset.active = "true")));
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <ol ref={ref} className="relative flex flex-col gap-4 pl-10 md:pl-16">
      <span aria-hidden="true" className="absolute bottom-6 left-3 top-6 w-px bg-[var(--line-soft)] md:left-5">
        <span data-rail-fill className="absolute inset-0 origin-top bg-gradient-to-b from-electric-blue to-amber-gold" />
        <span data-rail-node className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-soft-white shadow-[0_0_16px_var(--glow-amber)]" />
      </span>
      {steps.map((s, i) => (
        <li key={s.title} data-stage data-active="true" className="relative">
          <span aria-hidden="true" className="stage-dot absolute -left-[1.95rem] top-8 size-2.5 rounded-full bg-muted-gray transition-all duration-700 md:-left-[2.95rem]" />
          <div data-stage-body className="glass flex flex-col gap-2 p-6 md:flex-row md:items-baseline md:gap-10 md:p-8">
            <h3 className="text-h3 font-semibold md:w-2/5">
              {numbered && <span className="mr-3 text-muted-gray">{String(i + 1).padStart(2, "0")}</span>}
              {s.title}
            </h3>
            <p className="text-muted-gray md:flex-1">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
