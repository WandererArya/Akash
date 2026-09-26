import type { Metadata } from "next";
import { aboutPage } from "@/content/authority";
import { textures } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, slug } from "@/components/ui/primitives";
import { SplitReveal, Reveal } from "@/components/motion/Reveal";
import { ParallaxSection } from "@/components/sections/Parallax";
import { Beliefs } from "@/components/sections/Beliefs";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "About",
  description: aboutPage.hero.body[0],
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { hero, why, beliefs, public: inPublic, building, dont, do: doBelieve, cta } = aboutPage;
  return (
    <>
      <PageHero label={hero.label} title={hero.title} body={hero.body} image={{ src: "/images/core-rest.webp", alt: "" }} glow="amber" />

      <section aria-labelledby={slug(why.title)} className="container-av section-y flex flex-col gap-8">
        <SectionHeading index="01" title={why.title} />
        <SplitReveal className="max-w-3xl text-h3 text-muted-gray">{why.body}</SplitReveal>
      </section>

      <ParallaxSection texture={textures.metal} className="section-y" labelledBy={slug(beliefs.title)}>
        <div className="container-av flex flex-col gap-12">
          <SectionHeading index="02" title={beliefs.title} />
          <Reveal as="ul" className="grid gap-5 md:grid-cols-2">
            {beliefs.items.map((b) => {
              const [lead, ...rest] = b.split(". ");
              return (
                <li key={b} data-reveal className="glass flex flex-col gap-3 p-8">
                  <p className="text-h3 font-semibold">{rest.length ? `${lead}.` : b}</p>
                  {rest.length > 0 && <p className="text-muted-gray">{rest.join(". ")}</p>}
                </li>
              );
            })}
          </Reveal>
        </div>
      </ParallaxSection>

      <section className="container-av section-y grid gap-14 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <SectionHeading index="03" title={inPublic.title} />
          <SplitReveal className="text-muted-gray">{inPublic.body}</SplitReveal>
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading index="04" title={building.title} />
          <SplitReveal className="text-muted-gray">{building.body}</SplitReveal>
        </div>
      </section>

      <Beliefs dont={dont} doBelieve={doBelieve} />

      <FinalCta title={cta.title} primary={cta.primary} core />
    </>
  );
}
