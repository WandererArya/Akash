"use client";

import { useRef, type ElementType, type ComponentPropsWithoutRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MQ } from "@/lib/gsap";

type Polymorphic<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/**
 * Line-by-line heading/paragraph entrance. Text is server-rendered in full and
 * never leaves the DOM; only transforms on masked line wrappers animate.
 *  - Desktop: lines are split lazily, just before the element enters view.
 *  - Mobile: no splitting (cheaper) — a single soft fade-up; `immediate`
 *    (above-the-fold) text is shown at once so it can paint as the LCP.
 */
export function SplitReveal<T extends ElementType = "p">({
  as,
  delay = 0,
  immediate = false,
  ...props
}: Polymorphic<T> & { delay?: number; immediate?: boolean }) {
  const Tag = (as ?? "p") as unknown as "div";
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const done = () => el.removeAttribute("data-reveal-pending");
      const mm = gsap.matchMedia();

      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        let split: SplitText | undefined;
        const run = () => {
          split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            aria: "none", // lines are plain spans; avoids aria-label on non-landmark elements
            autoSplit: true,
            onSplit(self) {
              done();
              return gsap.from(self.lines, { yPercent: 105, duration: 1.1, stagger: 0.09, delay });
            },
          });
        };
        let st: ScrollTrigger | undefined;
        if (immediate) run();
        else st = ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: run });
        return () => {
          st?.kill();
          split?.revert();
        };
      });

      mm.add(`${MQ.motion} and ${MQ.mobile}`, () => {
        if (immediate) {
          done();
          return;
        }
        const tween = gsap.from(el, {
          y: 20,
          autoAlpha: 0,
          duration: 0.9,
          delay,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
        done();
        return () => tween.revert();
      });

      mm.add(MQ.reduced, done);
      return () => mm.revert();
    },
    { scope: ref },
  );

  return <Tag ref={ref as never} data-reveal-pending={immediate ? "immediate" : ""} {...(props as object)} />;
}

/**
 * Staggered entrance for every [data-reveal] descendant (cards, list items).
 */
export function Reveal<T extends ElementType = "div">({
  as,
  stagger = 0.08,
  y = 28,
  ...props
}: Polymorphic<T> & { stagger?: number; y?: number }) {
  const Tag = (as ?? "div") as unknown as "div";
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const items = el.querySelectorAll<HTMLElement>("[data-reveal]");
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(items, { autoAlpha: 0, y });
        el.removeAttribute("data-reveal-pending");
        gsap.to(items, {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      mm.add(MQ.reduced, () => el.removeAttribute("data-reveal-pending"));
      return () => mm.revert();
    },
    { scope: ref },
  );

  return <Tag ref={ref as never} data-reveal-pending="" {...(props as object)} />;
}
