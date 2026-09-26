import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { contactPage } from "@/content/authority";
import { tagline } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, slug } from "@/components/ui/primitives";
import { ContactForm } from "@/components/sections/ContactForm";
import { Faq } from "@/components/sections/Faq";
import { SplitReveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: contactPage.hero.body[0],
  alternates: { canonical: "/contact" },
};

const tone = { blue: "text-electric-blue", white: "text-soft-white", amber: "text-amber-gold" } as const;

export default function ContactPage() {
  const { hero, notReady, closing } = contactPage;
  return (
    <>
      <PageHero label={hero.label} title={hero.title} body={hero.body} />

      <section className="container-av grid gap-16 pb-[var(--section-y)] lg:grid-cols-[1.4fr_1fr]">
        <div className="glass p-6 md:p-10">
          <Suspense>
            <ContactForm />
          </Suspense>
        </div>
        <aside aria-labelledby={slug(notReady.title)} className="flex flex-col gap-8 lg:sticky lg:top-32 lg:self-start">
          <h2 id={slug(notReady.title)} className="text-h2 font-semibold">
            {notReady.title}
          </h2>
          <ul className="flex flex-col">
            {notReady.items.map((it) => (
              <li key={it.href} className="border-b border-[var(--line-soft)]">
                <Link href={it.href} className="group flex flex-col gap-1 py-5" data-cursor="hover">
                  <span className="link-underline self-start font-semibold group-hover:bg-[length:100%_1px] group-focus-visible:bg-[length:100%_1px]">
                    {it.label} <span aria-hidden="true">→</span>
                  </span>
                  <span className="text-muted-gray">— {it.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section aria-labelledby="faq" className="container-av section-y flex flex-col gap-12 border-t border-[var(--line-soft)]">
        <SectionHeading id="faq" title="FAQ" />
        <Faq />
      </section>

      <section className="container-av section-y flex flex-col items-center gap-8 text-center">
        <SplitReveal as="p" className="max-w-4xl text-h1 font-semibold text-balance">
          {closing.title}
        </SplitReveal>
        <p className="text-h3 font-semibold">
          AxonVortex —{" "}
          {tagline.parts.map((p) => (
            <span key={p.text} className={tone[p.tone]}>
              {p.text}{" "}
            </span>
          ))}
        </p>
      </section>
    </>
  );
}
