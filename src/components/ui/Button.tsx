"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

type Variant = "primary" | "secondary";

const base =
  "btn group relative inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-[0.95rem] font-semibold " +
  "transition-[background-color,color,border-color,box-shadow,scale] duration-500 ease-[var(--ease-out-expo)] will-change-transform " +
  "hover:scale-[1.04] focus-visible:scale-[1.04] active:scale-[0.98]";

const variants: Record<Variant, string> = {
  // Amber Gold + Void text: 8.4:1 contrast. Fill shifts to Soft White on hover.
  primary:
    "bg-amber-gold text-void hover:bg-soft-white focus-visible:bg-soft-white " +
    "shadow-[0_10px_30px_-12px_var(--glow-amber)] hover:shadow-[0_14px_36px_-12px_var(--glow-amber)]",
  // Glass outline; fills Glass Navy with a blue under-glow on hover.
  secondary:
    "border border-[var(--line-strong)] text-soft-white bg-[var(--surface-glass)] backdrop-blur-md " +
    "hover:bg-glass-navy hover:border-electric-blue focus-visible:bg-glass-navy focus-visible:border-electric-blue " +
    "hover:shadow-[0_12px_30px_-14px_var(--glow-blue)]",
};

/**
 * CTA with a magnetic pull toward the cursor (fine pointers, motion allowed).
 * The label also drifts slightly further than the pill for a sense of depth.
 */
export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  type,
  ...rest
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
} & Omit<React.HTMLAttributes<HTMLElement>, "children">) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.motion} and ${MQ.finePointer}`, () => {
        const label = el.querySelector<HTMLElement>("[data-magnet-label]");
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const lxTo = label && gsap.quickTo(label, "x", { duration: 0.6, ease: "power3.out" });
        const lyTo = label && gsap.quickTo(label, "y", { duration: 0.6, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          xTo(dx * 0.28);
          yTo(dy * 0.35);
          lxTo?.(dx * 0.12);
          lyTo?.(dy * 0.12);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
          lxTo?.(0);
          lyTo?.(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const cls = `${base} ${variants[variant]} ${className}`;
  const inner = (
    <span data-magnet-label className="relative inline-flex items-center gap-3">
      {children}
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-focus-visible:translate-x-1">
        <path d="M3 8h9m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );

  if (href) {
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={cls} data-cursor="hover" {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type ?? "button"} className={cls} data-cursor="hover" {...rest}>
      {inner}
    </button>
  );
}
