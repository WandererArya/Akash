"use client";

import Image from "next/image";
import { useMemo, useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { home } from "@/content/home";
import { tagline } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { SplitReveal } from "@/components/motion/Reveal";
import { CoreStage } from "@/components/three/CoreStage";
import { createDrive } from "@/components/three/CoreScene";

const tone = { blue: "text-electric-blue", white: "text-soft-white", amber: "text-amber-gold" } as const;

/**
 * Hero: the core sits on a sticky stage while the copy scrolls away; scroll
 * progress flies the camera through the core's centre into the page.
 * Reduced motion / mobile: a single, static, well-composed viewport.
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const drive = useMemo(createDrive, []);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        el.dataset.mode = "fly";
        const onMove = (e: PointerEvent) => {
          drive.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
          drive.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
        };
        window.addEventListener("pointermove", onMove, { passive: true });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        tl.to(drive, { fly: 1, ease: "none", duration: 1 }, 0)
          .to("[data-hero-copy]", { yPercent: -18, autoAlpha: 0, ease: "power1.in", duration: 0.45 }, 0)
          .to("[data-hero-bg]", { scale: 1.12, autoAlpha: 0.2, ease: "none", duration: 1 }, 0)
          .to("[data-hero-stage]", { xPercent: -22, ease: "power1.inOut", duration: 0.55 }, 0)
          .to("[data-hero-stage]", { autoAlpha: 0, ease: "power1.in", duration: 0.25 }, 0.75)
          .to("[data-hero-cue]", { autoAlpha: 0, duration: 0.1 }, 0);

        gsap.from("[data-hero-fade]", { autoAlpha: 0, y: 16, duration: 1.2, stagger: 0.1, delay: 0.6 });

        return () => {
          window.removeEventListener("pointermove", onMove);
          delete el.dataset.mode;
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="group/hero relative md:data-[mode=fly]:h-[210vh]"
    >
      <div className="relative flex min-h-dvh flex-col overflow-hidden md:sticky md:top-0 md:h-dvh">
        <div data-hero-bg aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image src="/images/hero-texture.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,transparent_0%,var(--color-void)_72%)]" />
        </div>

        <div
          data-hero-stage
          className="pointer-events-none absolute inset-x-0 top-[4.5rem] mx-auto aspect-square w-[min(88vw,30rem)] md:inset-y-0 md:left-auto md:right-[-2vw] md:top-0 md:my-auto md:h-[min(80vh,48rem)] md:w-[min(52vw,48rem)] md:aspect-auto"
        >
          <CoreStage drive={drive} poster="/images/core-poster.webp" priority className="size-full" />
        </div>

        <div className="container-av relative mt-auto flex flex-col gap-8 pb-14 pt-[calc(min(88vw,30rem)+3.5rem)] md:my-auto md:pb-0 md:pt-24" data-hero-copy>
          <SplitReveal as="h1" id="hero-title" immediate delay={0.15} className="max-w-[13ch] text-display font-semibold">
            {tagline.parts.map((p, i) => (
              <span key={p.text} className={tone[p.tone]}>
                {p.text}
                {i < tagline.parts.length - 1 ? " " : ""}
              </span>
            ))}
          </SplitReveal>
          <p className="max-w-xl text-h3 text-soft-white" data-hero-fade>
            {home.hero.subtitle}
          </p>
          <div className="flex max-w-xl flex-col gap-4 text-muted-gray" data-hero-fade>
            {home.hero.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
          <div className="flex flex-wrap gap-4" data-hero-fade>
            <Button href={home.hero.primary.href}>{home.hero.primary.label}</Button>
            <Button href={home.hero.secondary.href} variant="secondary">
              {home.hero.secondary.label}
            </Button>
          </div>
        </div>

        <div data-hero-cue aria-hidden="true" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
          <span className="label !text-[0.7rem]">Scroll</span>
          <span className="h-10 w-px overflow-hidden bg-[var(--line-soft)]">
            <span className="block h-1/2 w-full animate-[cue_2.4s_var(--ease-in-out-soft)_infinite] bg-amber-gold" />
          </span>
        </div>
      </div>
    </section>
  );
}
