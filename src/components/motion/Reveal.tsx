"use client";

import { useRef, type ElementType, type ComponentPropsWithoutRef } from "react";
import { gsap, SplitText, useGSAP, MQ } from "@/lib/gsap";

type Polymorphic<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/**
 * Line-by-line heading/paragraph entrance. Text is server-rendered in full and
 * never leaves the DOM; only transforms on masked line wrappers animate.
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
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            el.removeAttribute("data-reveal-pending");
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 1.1,
              stagger: 0.09,
              delay,
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
            });
          },
        });
        return () => split.revert();
      });
      mm.add(MQ.reduced, () => el.removeAttribute("data-reveal-pending"));
      return () => mm.revert();
    },
    { scope: ref },
  );

  return <Tag ref={ref as never} data-reveal-pending="" {...(props as object)} />;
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
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
      mm.add(MQ.reduced, () => el.removeAttribute("data-reveal-pending"));
      return () => mm.revert();
    },
    { scope: ref },
  );

  return <Tag ref={ref as never} data-reveal-pending="" {...(props as object)} />;
}
