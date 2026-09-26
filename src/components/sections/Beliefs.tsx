"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { slug } from "@/components/ui/primitives";

type List = { title: string; items: string[] };

/** What we don't believe in settles dimmed; what we do believe in lights up. */
export function Beliefs({ dont, doBelieve }: { dont: List; doBelieve: List }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const st = { trigger: ref.current, start: "top 75%", end: "center 45%", scrub: 0.8 };
        gsap.fromTo("[data-dont]", { opacity: 1 }, { opacity: 0.45, stagger: 0.05, ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-strike]", { scaleX: 0 }, { scaleX: 1, stagger: 0.05, ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-do]", { opacity: 0.35, x: -12 }, { opacity: 1, x: 0, stagger: 0.05, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="container-av section-y grid gap-14 border-t border-[var(--line-soft)] md:grid-cols-2">
      <div className="flex flex-col gap-8">
        <h2 id={slug(dont.title)} className="text-h2 font-semibold">
          {dont.title}
        </h2>
        <ul className="flex flex-col">
          {dont.items.map((t) => (
            <li key={t} data-dont className="relative border-b border-[var(--line-soft)] py-4 text-h3 text-muted-gray">
              <span className="relative">
                {t}
                <span data-strike aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px origin-left bg-muted-gray" />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-8">
        <h2 id={slug(doBelieve.title)} className="text-h2 font-semibold">
          {doBelieve.title}
        </h2>
        <ul className="flex flex-col">
          {doBelieve.items.map((t) => (
            <li key={t} data-do className="flex items-center gap-4 border-b border-[var(--line-soft)] py-4 text-h3 font-semibold">
              <span aria-hidden="true" className="size-2 rounded-full bg-amber-gold shadow-[0_0_10px_var(--glow-amber)]" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
