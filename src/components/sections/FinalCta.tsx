"use client";

import { useMemo, useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { SplitReveal } from "@/components/motion/Reveal";
import { CoreStage } from "@/components/three/CoreStage";
import { createDrive } from "@/components/three/CoreScene";

type Cta = { label: string; href: string };

/**
 * Closing CTA. With `core`, the 3D assembly returns and comes to rest as the
 * section scrolls into place — rings align, spin damps to zero: a finished product.
 */
export function FinalCta({
  title,
  subtitle,
  body = [],
  primary,
  secondary,
  core = false,
}: {
  title: string;
  subtitle?: string;
  body?: string[];
  primary: Cta;
  secondary?: Cta;
  core?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const drive = useMemo(createDrive, []);

  useGSAP(
    () => {
      if (!core) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        drive.fly = 0.18;
        gsap.fromTo(drive, { settle: 0 }, { settle: 1, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "center 55%", scrub: 1 } });
        const onMove = (e: PointerEvent) => {
          drive.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
          drive.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });
      mm.add(MQ.reduced, () => {
        drive.settle = 1;
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="cta-title" className="relative overflow-hidden border-t border-[var(--line-soft)]">
      <div className="container-av section-y grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 flex flex-col gap-7">
          <SplitReveal as="h2" id="cta-title" className="text-h1 font-semibold text-balance">
            {title}
          </SplitReveal>
          {subtitle && <SplitReveal className="text-h3 text-amber-gold">{subtitle}</SplitReveal>}
          {body.map((b) => (
            <SplitReveal key={b} className="max-w-xl text-muted-gray" delay={0.1}>
              {b}
            </SplitReveal>
          ))}
          <div className="flex flex-wrap gap-4 pt-2">
            <Button href={primary.href}>{primary.label}</Button>
            {secondary && (
              <Button href={secondary.href} variant="secondary">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
        {core && (
          <CoreStage drive={drive} poster="/images/core-rest.webp" idle className="mx-auto aspect-square w-full max-w-[34rem]" />
        )}
      </div>
    </section>
  );
}
