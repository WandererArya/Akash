import type { Metadata } from "next";
import Link from "next/link";
import { insightsPage, leadMagnets } from "@/content/authority";
import { home } from "@/content/home";
import { textures } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, SectionLabel, Placeholder, slug } from "@/components/ui/primitives";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { CheckList } from "@/components/sections/CheckList";
import { GrowthLoop } from "@/components/sections/GrowthLoop";
import { ParallaxSection } from "@/components/sections/Parallax";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Insights",
  description: insightsPage.hero.body[0],
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const { hero, categories, types, loop, cta } = insightsPage;
  return (
    <>
      <PageHero label={hero.label} title={hero.title} body={hero.body} image={{ src: textures.glass, alt: "" }} />

      <section aria-labelledby="build-journal" className="container-av section-y flex flex-col gap-8">
        <SectionHeading index="01" id="build-journal" title={home.building.title} />
        <SplitReveal className="max-w-3xl text-h3 text-muted-gray">{home.building.body[1]}</SplitReveal>
        <p className="max-w-3xl">
          <Placeholder>Build Journal entries and article listings — no articles have been published yet.</Placeholder>
        </p>
      </section>

      <section className="container-av section-y flex flex-col gap-12">
        <SectionLabel index="02" />
        <ServiceGrid items={categories} />
      </section>

      <ParallaxSection texture={textures.metal} className="section-y" labelledBy={slug(types.title)}>
        <div className="container-av grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-10">
            <SectionHeading index="03" title={types.title} />
            <CheckList items={types.items} columns={1} />
          </div>
          <div className="flex flex-col gap-8">
            <SectionHeading index="04" title={loop.title} body={loop.note} />
            <GrowthLoop steps={loop.steps} />
          </div>
        </div>
      </ParallaxSection>

      <section className="container-av section-y flex flex-col gap-12">
        <SectionLabel index="05" />
        <Reveal as="ul" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {leadMagnets.map((m) => (
            <li key={m.title} data-reveal>
              <TiltCard as="div" className="glass flex h-full flex-col gap-4 p-8">
                <h3 className="text-h3 font-semibold">{m.title}</h3>
                <p className="font-semibold text-soft-white">{m.lead}</p>
                <p className="text-muted-gray">{m.body}</p>
                {!m.available && (
                  <p className="text-sm">
                    <Placeholder>Availability note — this resource is not built yet; the CTA opens the contact form.</Placeholder>
                  </p>
                )}
                <Link href={m.href} className="link-underline mt-auto self-start pt-2 font-semibold after:absolute after:inset-0 after:content-['']" data-cursor="hover">
                  {m.cta} <span aria-hidden="true">→</span>
                </Link>
              </TiltCard>
            </li>
          ))}
        </Reveal>
      </section>

      <FinalCta title={cta.title} primary={cta.primary} core />
    </>
  );
}
