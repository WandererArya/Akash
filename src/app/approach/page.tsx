import type { Metadata } from "next";
import { approachPage } from "@/content/authority";
import { textures } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, slug } from "@/components/ui/primitives";
import { SplitReveal } from "@/components/motion/Reveal";
import { ScrubChain } from "@/components/sections/ScrubChain";
import { PinnedTrack } from "@/components/sections/PinnedTrack";
import { GrowthLoop } from "@/components/sections/GrowthLoop";
import { CheckList } from "@/components/sections/CheckList";
import { ParallaxSection } from "@/components/sections/Parallax";
import { HumanAi } from "@/components/sections/HumanAi";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Our Approach",
  description: approachPage.hero.body[0],
  alternates: { canonical: "/approach" },
};

export default function ApproachPage() {
  const { hero, problemFirst, framework, loop, humanAi, data, principles, cta } = approachPage;
  return (
    <>
      <PageHero label={hero.label} title={hero.title} body={hero.body} cta={hero.cta} image={{ src: "/images/core-poster.webp", alt: "" }} />

      <section aria-labelledby={slug(problemFirst.title)} className="container-av section-y flex flex-col gap-8">
        <SectionHeading index="01" title={problemFirst.title} />
        <SplitReveal className="max-w-3xl text-h3 text-muted-gray">{problemFirst.body}</SplitReveal>
      </section>

      <PinnedTrack
        steps={framework.steps}
        heading={
          <div className="flex flex-col gap-8">
            <SectionHeading index="02" title={framework.title} />
            <ScrubChain steps={framework.chain} />
          </div>
        }
      />

      <ParallaxSection texture={textures.glass} className="section-y" labelledBy={slug(loop.title)}>
        <div className="container-av grid items-center gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionHeading index="03" title={loop.title} />
            <SplitReveal className="text-h3 text-muted-gray">{loop.body}</SplitReveal>
          </div>
          <GrowthLoop steps={loop.steps} />
        </div>
      </ParallaxSection>

      <HumanAi label={humanAi.label} title={humanAi.title} body={humanAi.body} index="04" />

      <section aria-labelledby={slug(data.title)} className="container-av section-y flex flex-col gap-8">
        <SectionHeading index="05" title={data.title} />
        <SplitReveal className="max-w-3xl text-h3 text-muted-gray">{data.body}</SplitReveal>
      </section>

      <section aria-labelledby={slug(principles.title)} className="container-av pb-[var(--section-y)] flex flex-col gap-10">
        <SectionHeading index="06" title={principles.title} />
        <CheckList items={principles.items} />
      </section>

      <FinalCta title={cta.title} primary={cta.primary} secondary={cta.secondary} core />
    </>
  );
}
