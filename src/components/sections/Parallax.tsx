"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/**
 * Depth-layered section: background texture, a midground of fine engineered
 * lines and the foreground content each travel at different speeds.
 * Disabled for reduced motion and on small screens.
 */
export function ParallaxSection({
  texture,
  children,
  className = "",
  labelledBy,
}: {
  texture: string;
  children: React.ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        const st = { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo("[data-depth='bg']", { yPercent: -12 }, { yPercent: 12, ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-depth='mid']", { yPercent: 10 }, { yPercent: -10, ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-depth='fg']", { y: 40 }, { y: -40, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={`relative overflow-hidden ${className}`}>
      <div aria-hidden="true" data-depth="bg" className="pointer-events-none absolute -inset-y-[15%] inset-x-0">
        <Image src={texture} alt="" fill sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />
      </div>
      <svg aria-hidden="true" data-depth="mid" className="pointer-events-none absolute inset-0 size-full opacity-40" preserveAspectRatio="none">
        <defs>
          <pattern id="ticks" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M0 40h6M40 0v6" stroke="var(--line-strong)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="140%" fill="url(#ticks)" />
      </svg>
      <div data-depth="fg" className="relative">
        {children}
      </div>
    </section>
  );
}
