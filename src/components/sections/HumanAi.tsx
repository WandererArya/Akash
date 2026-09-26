"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { SectionHeading, slug } from "@/components/ui/primitives";

/**
 * Human + AI: a blue field (AXON — intelligence) and an amber field (VORTEX —
 * momentum) start apart and converge into one overlap as the section scrolls.
 */
export function HumanAi({ label, title, body, index }: { label: string; title: string; body: string; index: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const st = { trigger: ref.current, start: "top 80%", end: "center 50%", scrub: 0.8 };
        gsap.fromTo("[data-field='a']", { xPercent: -40 }, { xPercent: 0, ease: "power2.out", scrollTrigger: st });
        gsap.fromTo("[data-field='b']", { xPercent: 40 }, { xPercent: 0, ease: "power2.out", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby={slug(title)} className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span data-field="a" className="absolute left-1/2 top-1/2 size-[36rem] -translate-x-[70%] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-electric-blue)_28%,transparent),transparent_65%)]" />
        <span data-field="b" className="absolute left-1/2 top-1/2 size-[36rem] -translate-x-[30%] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-amber-gold)_20%,transparent),transparent_65%)]" />
      </div>
      <div className="container-av section-y relative">
        <SectionHeading index={index} label={label} title={title} body={body} align="center" className="!max-w-4xl" />
      </div>
    </section>
  );
}
