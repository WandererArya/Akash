"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { TiltCard } from "@/components/ui/TiltCard";
import { solutionImages } from "@/content/images";

type Item = {
  key: string;
  title: string;
  tagline: string;
  body: string;
  tags: string;
  cta: { label: string; href: string };
};

/**
 * Each solution is a stage on the line: it arrives from the right, its frame
 * draws in, the image slides into its bay, then the title locks into place.
 */
export function SolutionStages({ items }: { items: Item[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>("[data-station]").forEach((card) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 85%", once: true } });
          tl.from(card, { x: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out" })
            .from(card.querySelectorAll("[data-frame] rect"), { strokeDashoffset: 1, duration: 1.2, ease: "power2.inOut" }, 0.1)
            .from(card.querySelector("[data-bay]"), { clipPath: "inset(0 100% 0 0)", duration: 1.1, ease: "expo.inOut" }, 0.2)
            .from(card.querySelector("[data-lock-title]"), { yPercent: 60, autoAlpha: 0, duration: 0.7, ease: "power4.out" }, 0.75)
            .fromTo(card.querySelector("[data-clamp]"), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power4.out" }, 1.0);
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <ul ref={ref} className="grid gap-5 md:grid-cols-6">
      {items.map((s, i) => {
        const img = solutionImages[s.key as keyof typeof solutionImages];
        return (
          <li key={s.key} data-station className={i < 3 ? "md:col-span-3 lg:col-span-2" : "md:col-span-3"}>
            <TiltCard className="glass flex h-full flex-col overflow-hidden">
              <svg data-frame aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" preserveAspectRatio="none">
                <rect x="0.5" y="0.5" width="99%" height="99%" rx="16" pathLength="1" strokeDasharray="1" fill="none" stroke="var(--line-strong)" />
              </svg>
              <div data-bay className="card-media relative aspect-[4/3] overflow-hidden border-b border-[var(--line-soft)]">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                <span aria-hidden="true" className="label absolute left-5 top-5 rounded-full bg-[color-mix(in_oklab,var(--color-void)_70%,transparent)] px-3 py-1 !text-[0.7rem] !text-soft-white backdrop-blur-md">
                  Stage {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-7">
                <div className="overflow-hidden">
                  <h3 data-lock-title className="text-h3 font-semibold">
                    {s.title}
                  </h3>
                </div>
                <span data-clamp aria-hidden="true" className="block h-0.5 w-12 origin-left rounded-full bg-amber-gold" />
                <p className="font-semibold text-soft-white">{s.tagline}</p>
                <p className="text-muted-gray">{s.body}</p>
                <p className="card-reveal text-sm text-muted-gray">{s.tags}</p>
                <Link href={s.cta.href} className="link-underline mt-auto self-start pt-2 font-semibold text-soft-white after:absolute after:inset-0 after:content-['']" data-cursor="hover">
                  {s.cta.label}
                  <span aria-hidden="true"> →</span>
                </Link>
              </div>
            </TiltCard>
          </li>
        );
      })}
    </ul>
  );
}
