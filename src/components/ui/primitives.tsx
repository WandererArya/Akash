import Link from "next/link";
import { SplitReveal } from "@/components/motion/Reveal";

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function SectionLabel({ index, children }: { index?: string; children?: React.ReactNode }) {
  return (
    <p className="label flex items-center gap-3">
      {index && <span className="text-soft-white">{index}</span>}
      <span aria-hidden="true" className="h-px w-8 bg-[var(--line-strong)]" />
      {children && <span>{children}</span>}
    </p>
  );
}

export function SectionHeading({
  label,
  index,
  title,
  body,
  as = "h2",
  className = "",
  align = "left",
  id,
}: {
  id?: string;
  label?: string;
  index?: string;
  title: string;
  body?: string | string[];
  as?: "h1" | "h2";
  className?: string;
  align?: "left" | "center";
}) {
  const paras = typeof body === "string" ? [body] : body ?? [];
  const center = align === "center";
  return (
    <header className={`flex flex-col gap-6 ${center ? "items-center text-center mx-auto" : ""} max-w-3xl ${className}`}>
      {(label || index) && <SectionLabel index={index}>{label}</SectionLabel>}
      <SplitReveal as={as} id={id ?? slug(title)} className={`${as === "h1" ? "text-h1" : "text-h2"} font-semibold text-balance`}>
        {title}
      </SplitReveal>
      {paras.map((p) => (
        <SplitReveal key={p} className="text-muted-gray text-pretty" delay={0.1}>
          {p}
        </SplitReveal>
      ))}
    </header>
  );
}

/** "A → B → C" chains from the copy, rendered as an ordered sequence. */
export function Chain({ steps, className = "" }: { steps: readonly string[]; className?: string }) {
  return (
    <ol className={`flex flex-wrap items-center gap-x-2 gap-y-3 ${className}`} data-chain>
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2" data-chain-step>
          <span className="chain-chip rounded-full border border-[var(--line-soft)] bg-[var(--surface-glass)] px-4 py-1.5 text-sm font-semibold text-soft-white transition-colors duration-700">
            {s}
          </span>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="text-muted-gray">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

/** Splits "Name — description" list items from the copy into two visual weights. */
export function DashItem({ text }: { text: string }) {
  const [head, ...rest] = text.split(" — ");
  if (!rest.length) return <>{text}</>;
  return (
    <>
      <span className="font-semibold text-soft-white">{head}</span>
      <span className="text-muted-gray"> — {rest.join(" — ")}</span>
    </>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-underline font-semibold text-soft-white ${className}`} data-cursor="hover">
      {children}
    </Link>
  );
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="placeholder" title="Placeholder — copy not provided in the content documents">
      {children}
    </span>
  );
}
