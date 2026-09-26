import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { solutionsPage } from "@/content/solutions";
import { solutionImages, textures } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, DashItem, slug } from "@/components/ui/primitives";
import { TiltCard } from "@/components/ui/TiltCard";
import { ProblemSelector } from "@/components/sections/ProblemSelector";
import { ConnectedNodes } from "@/components/sections/ConnectedNodes";
import { ParallaxSection } from "@/components/sections/Parallax";
import { FinalCta } from "@/components/sections/FinalCta";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Solutions",
  description: solutionsPage.hero.body[0],
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  const { hero, system, selector, connected, cta } = solutionsPage;
  return (
    <>
      <PageHero title={hero.title} body={hero.body} image={{ src: "/images/core-poster.webp", alt: "" }} />

      <section aria-labelledby={slug(system.title)} className="container-av section-y flex flex-col gap-16">
        <SectionHeading index="01" title={system.title} body={system.body} />
        <ol className="flex flex-col gap-6">
          {system.items.map((s, i) => {
            const img = solutionImages[s.key as keyof typeof solutionImages];
            return (
              <li key={s.key}>
                <TiltCard as="div" max={4} className="glass grid overflow-hidden lg:grid-cols-[0.9fr_1.4fr]">
                  <div className="card-media relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-col gap-6 p-8 md:p-10">
                    <p className="label">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="text-h2 font-semibold">{s.title}</h3>
                    <p className="text-h3 text-soft-white">{s.tagline}</p>
                    <p className="text-muted-gray">{s.body}</p>
                    <div className="grid gap-8 md:grid-cols-2">
                      <div className="flex flex-col gap-3">
                        <p className="text-sm font-semibold">We help with:</p>
                        <ul className="flex flex-wrap gap-2">
                          {s.helpWith.map((h) => (
                            <li key={h} className="rounded-full border border-[var(--line-soft)] px-3 py-1 text-sm text-muted-gray">
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col gap-3">
                        <p className="text-sm font-semibold">Best for businesses that:</p>
                        <ul className="flex flex-col gap-1.5 text-sm text-muted-gray">
                          {s.bestFor.map((b) => (
                            <li key={b} className="flex gap-2">
                              <span aria-hidden="true" className="text-amber-gold">·</span>
                              <DashItem text={b} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <Link href={s.cta.href} className="link-underline self-start font-semibold after:absolute after:inset-0 after:content-['']" data-cursor="hover">
                      {s.cta.label} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </TiltCard>
              </li>
            );
          })}
        </ol>
      </section>

      <ParallaxSection texture={textures.glass} className="section-y" labelledBy={slug(selector.title)}>
        <div className="container-av flex flex-col gap-12">
          <SectionHeading index="02" title={selector.title} body={selector.body} />
          <ProblemSelector items={selector.items} />
          <Button href={selector.cta.href} className="self-start">
            {selector.cta.label}
          </Button>
        </div>
      </ParallaxSection>

      <section aria-labelledby={slug(connected.title)} className="container-av section-y flex flex-col gap-10">
        <SectionHeading index="03" label={connected.label} title={connected.title} body={connected.body} />
        <ConnectedNodes nodes={connected.nodes} />
      </section>

      <FinalCta title={cta.title} body={cta.body} primary={cta.primary} secondary={cta.secondary} core />
    </>
  );
}
