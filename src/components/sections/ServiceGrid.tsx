import Link from "next/link";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal } from "@/components/motion/Reveal";

type Service = { title: string; body: string; extra?: string; href?: string };

/** Service cards: tilt + border light on hover; the "Includes" line is the hover reveal. */
export function ServiceGrid({ items }: { items: Service[] }) {
  const single = items.length === 1;
  return (
    <Reveal as="ul" className={`grid gap-5 ${single ? "" : "md:grid-cols-2 lg:grid-cols-3"}`}>
      {items.map((s, i) => (
        <li key={s.title} data-reveal>
          <TiltCard className="glass flex h-full flex-col gap-4 p-8" as="div">
            <span className="label !text-[0.72rem]">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-h3 font-semibold">{s.title}</h3>
            <p className={`text-muted-gray ${single ? "max-w-3xl text-h3" : ""}`}>{s.body}</p>
            {s.extra && <p className="card-reveal text-sm text-muted-gray">{s.extra}</p>}
            {s.href && (
              <Link href={s.href} className="link-underline mt-auto self-start pt-2 font-semibold after:absolute after:inset-0 after:content-['']" data-cursor="hover">
                {s.title}
                <span aria-hidden="true"> →</span>
              </Link>
            )}
          </TiltCard>
        </li>
      ))}
    </Reveal>
  );
}
