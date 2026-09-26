"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "@/lib/gsap";

/**
 * Pinned, scrub-linked process track (desktop, motion allowed): the track
 * slides horizontally, a progress line fills, and each station activates as it
 * reaches the reading line. Mobile / reduced motion: a plain vertical list with
 * a static line — nothing pinned, nothing that can feel stuck.
 */
export function PinnedTrack({
  steps,
  heading,
  closing,
}: {
  steps: { title: string; body: string }[];
  heading: React.ReactNode;
  closing?: string;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      const stations = gsap.utils.toArray<HTMLElement>("[data-stage]", el);
      const mm = gsap.matchMedia();

      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        el.dataset.pinned = "true";
        stations.forEach((s) => (s.dataset.active = "false"));
        const setProgress = gsap.quickSetter(el.querySelector("[data-progress]"), "scaleX");
        setProgress(0);
        const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance() + window.innerHeight * 0.6}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => setProgress(self.progress),
          },
        });

        const triggers = stations.map((s) =>
          ScrollTrigger.create({
            trigger: s,
            containerAnimation: tween,
            start: "left 55%",
            onEnter: () => (s.dataset.active = "true"),
            onLeaveBack: () => (s.dataset.active = "false"),
          }),
        );
        return () => {
          triggers.forEach((t) => t.kill());
          delete el.dataset.pinned;
        };
      });
      mm.add(`${MQ.reduced}, ${MQ.mobile}`, () => stations.forEach((s) => (s.dataset.active = "true")));
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="group/track relative overflow-hidden md:flex md:min-h-dvh md:flex-col md:justify-center">
      <div className="container-av section-y flex flex-col gap-14 md:py-24">
        {heading}
        <div className="relative">
          <span aria-hidden="true" className="absolute inset-x-0 top-[1.1rem] hidden h-px bg-[var(--line-soft)] group-data-[pinned=true]/track:block">
            <span data-progress className="absolute inset-0 origin-left bg-gradient-to-r from-electric-blue to-amber-gold" />
          </span>
          <ol data-track className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-3 group-data-[pinned=true]/track:flex group-data-[pinned=true]/track:flex-row group-data-[pinned=true]/track:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} data-stage data-active="true" className="relative flex flex-col gap-5 group-data-[pinned=true]/track:w-[24rem] group-data-[pinned=true]/track:shrink-0 group-data-[pinned=true]/track:pt-12">
                <span aria-hidden="true" className="stage-dot absolute left-0 top-3 hidden size-3 rounded-full bg-muted-gray transition-all duration-700 group-data-[pinned=true]/track:block" />
                <div className="glass flex h-full flex-col gap-4 p-7">
                  <span className="text-h2 font-semibold text-muted-gray">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-h3 font-semibold">{s.title}</h3>
                  <p className="text-muted-gray">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        {closing && <p className="max-w-2xl text-h3 font-semibold text-soft-white">{closing}</p>}
      </div>
    </section>
  );
}
