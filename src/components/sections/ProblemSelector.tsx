import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

/**
 * "Start with the problem": each quote connects to its starting solution. On
 * hover/focus the connector draws across and the destination lights up; on
 * touch devices every connection is shown at rest.
 */
export function ProblemSelector({ items }: { items: { quote: string; solution: string; href: string }[] }) {
  return (
    <Reveal as="ul" className="flex flex-col border-t border-[var(--line-soft)]">
      {items.map((it) => (
        <li key={it.quote} data-reveal>
          <Link
            href={it.href}
            className="selector-row group grid items-center gap-3 border-b border-[var(--line-soft)] py-7 md:grid-cols-[1.2fr_auto_1fr] md:gap-8"
            data-cursor="hover"
          >
            <span className="text-h3 font-semibold text-soft-white">{it.quote}</span>
            <span aria-hidden="true" className="selector-line relative hidden h-px w-32 bg-[var(--line-soft)] md:block">
              <span className="absolute inset-0 origin-left bg-gradient-to-r from-electric-blue to-amber-gold" />
            </span>
            <span className="text-muted-gray">
              <span className="label mr-3 !text-[0.72rem]">Start with:</span>
              <span className="selector-dest font-semibold">{it.solution}</span>
            </span>
          </Link>
        </li>
      ))}
    </Reveal>
  );
}
