import { Reveal } from "@/components/motion/Reveal";
import { DashItem } from "@/components/ui/primitives";

/** "Who this is for" and similar lists — a ticked, staggered column. */
export function CheckList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <Reveal as="ul" className={`grid gap-x-10 ${columns === 2 ? "md:grid-cols-2" : ""}`}>
      {items.map((t) => (
        <li key={t} data-reveal className="flex gap-4 border-b border-[var(--line-soft)] py-5">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 text-amber-gold">
            <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeOpacity=".5" />
            <path d="m6 10.5 2.5 2.5L14 7.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            <DashItem text={t} />
          </span>
        </li>
      ))}
    </Reveal>
  );
}
