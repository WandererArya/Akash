"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { SplitReveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/primitives";

/**
 * Inner-page hero — no WebGL. The image sits in a glass bay that drifts on a
 * slower layer than the copy (depth parallax), with a thin under-glow.
 */
export function PageHero({
  label,
  title,
  body = [],
  cta,
  image,
  imagePosition = "50% 50%",
  crumbs,
  glow = "blue",
}: {
  label?: string;
  title: string;
  body?: string[];
  cta?: { label: string; href: string };
  image?: { src: string; alt: string };
  imagePosition?: string;
  crumbs?: { label: string; href: string }[];
  glow?: "blue" | "amber";
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-img]", { yPercent: 14, ease: "none", scrollTrigger: st });
        gsap.to("[data-hero-copy]", { yPercent: -10, autoAlpha: 0.2, ease: "none", scrollTrigger: st });
      });
      mm.add(MQ.motion, () => {
        gsap.from("[data-hero-bay]", { clipPath: "inset(0 0 100% 0)", duration: 1.4, ease: "expo.inOut", delay: 0.15 });
        gsap.from("[data-hero-fade]", { autoAlpha: 0, y: 16, duration: 1.1, stagger: 0.1, delay: 0.5 });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden pt-32 md:pt-40">
      <div className="container-av grid items-center gap-12 pb-16 md:pb-24 lg:grid-cols-[1.15fr_1fr]">
        <div data-hero-copy className="flex flex-col gap-7">
          {crumbs && (
            <nav aria-label="Breadcrumb" data-hero-fade>
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-gray">
                {crumbs.map((c, i) => (
                  <li key={c.href} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    <Link href={c.href} className="link-underline hover:text-soft-white focus-visible:text-soft-white">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {label && (
            <div data-hero-fade>
              <SectionLabel>{label}</SectionLabel>
            </div>
          )}
          <SplitReveal as="h1" immediate className="text-h1 font-semibold text-balance">
            {title}
          </SplitReveal>
          {body.map((b, i) => (
            <p key={b} data-hero-fade className={i === 0 ? "max-w-xl text-h3 text-soft-white" : "max-w-xl text-muted-gray"}>
              {b}
            </p>
          ))}
          {cta && (
            <div data-hero-fade className="pt-2">
              <Button href={cta.href}>{cta.label}</Button>
            </div>
          )}
        </div>
        {image && (
          <div data-hero-bay className={`glass relative aspect-[4/3] overflow-hidden ${glow === "blue" ? "underglow-blue" : "underglow-amber"}`}>
            <div data-hero-img className="absolute -inset-y-[10%] inset-x-0">
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" style={{ objectPosition: imagePosition }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
