import type { Metadata } from "next";
import { home } from "@/content/home";
import { textures } from "@/content/images";
import { SectionHeading, TextLink, slug } from "@/components/ui/primitives";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { HomeHero } from "@/components/sections/HomeHero";
import { PainGrid } from "@/components/sections/PainGrid";
import { Conveyor } from "@/components/sections/Conveyor";
import { SolutionStages } from "@/components/sections/SolutionStages";
import { ParallaxSection } from "@/components/sections/Parallax";
import { ScrubChain } from "@/components/sections/ScrubChain";
import { PinnedTrack } from "@/components/sections/PinnedTrack";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const { problem, system, solutions, why, who, how, building, cta } = home;
  return (
    <>
      <HomeHero />

      <section aria-labelledby={slug(problem.title)} className="container-av section-y flex flex-col gap-14">
        <SectionHeading index="01" title={problem.title} body={problem.body} />
        <PainGrid items={problem.items} lead={problem.lead} closing={problem.closing} />
      </section>

      <ParallaxSection texture={textures.metal} className="section-y" labelledBy={slug(system.title)}>
        <div className="container-av grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading index="02" title={system.title} body={system.body} className="lg:sticky lg:top-32 lg:self-start" />
          <Conveyor steps={system.steps} />
        </div>
      </ParallaxSection>

      <section aria-labelledby={slug(solutions.title)} className="container-av section-y flex flex-col gap-14">
        <SectionHeading index="03" title={solutions.title} body={solutions.body} />
        <SolutionStages items={solutions.items} />
      </section>

      <ParallaxSection texture={textures.glass} className="section-y" labelledBy={slug(why.title)}>
        <div className="container-av flex flex-col gap-14">
          <SectionHeading index="04" title={why.title} body={why.body} />
          <Reveal as="ul" className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-[var(--line-soft)] bg-[var(--line-soft)] md:grid-cols-2 lg:grid-cols-3">
            {why.items.map((it) => (
              <li key={it.title} data-reveal className="flex flex-col gap-3 bg-void p-8">
                <h3 className="text-h3 font-semibold">{it.title}</h3>
                <p className="text-muted-gray">{it.body}</p>
                {"chain" in it && it.chain && <ScrubChain steps={it.chain} className="pt-2" />}
              </li>
            ))}
          </Reveal>
        </div>
      </ParallaxSection>

      <section aria-labelledby={slug(who.title)} className="container-av section-y flex flex-col gap-14">
        <SectionHeading index="05" title={who.title} />
        <Reveal as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {who.items.map((it) => (
            <li key={it.title} data-reveal className="flex flex-col gap-3 border-t border-[var(--line-strong)] pt-6">
              <h3 className="text-h3 font-semibold">{it.title}</h3>
              <p className="text-muted-gray">{it.body}</p>
            </li>
          ))}
        </Reveal>
      </section>

      <PinnedTrack
        steps={how.steps}
        closing={how.closing}
        heading={<SectionHeading index="06" title={how.title} body={how.subtitle} />}
      />

      <section aria-labelledby="building-title" className="container-av section-y">
        <div className="mx-auto flex max-w-3xl flex-col gap-7">
          <SplitReveal as="h2" id="building-title" className="text-h2 font-semibold">
            {building.title}
          </SplitReveal>
          {building.body.map((b) => (
            <SplitReveal key={b} className="text-h3 text-muted-gray">
              {b}
            </SplitReveal>
          ))}
          <TextLink href={building.link.href} className="self-start">
            {building.link.label} →
          </TextLink>
        </div>
      </section>

      <FinalCta title={cta.title} body={cta.body} primary={cta.primary} secondary={cta.secondary} core />
    </>
  );
}
