import type { Metadata } from "next";
import { auditPage } from "@/content/authority";
import { textures } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, slug } from "@/components/ui/primitives";
import { ScanPanels } from "@/components/sections/ScanPanels";
import { CheckList } from "@/components/sections/CheckList";
import { ScrubChain } from "@/components/sections/ScrubChain";
import { ParallaxSection } from "@/components/sections/Parallax";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Digital Growth Audit",
  description: auditPage.hero.body[1],
  alternates: { canonical: "/growth-audit" },
};

export default function AuditPage() {
  const { hero, areas, get, framework, who, cta } = auditPage;
  return (
    <>
      <PageHero label={hero.label} title={hero.title} body={hero.body} cta={hero.cta} image={{ src: textures.hero, alt: "" }} />

      <section aria-labelledby={slug(areas.title)} className="container-av section-y flex flex-col gap-12">
        <SectionHeading index="01" title={areas.title} />
        <ScanPanels items={areas.items} />
      </section>

      <ParallaxSection texture={textures.metal} className="section-y" labelledBy={slug(get.title)}>
        <div className="container-av grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-10">
            <SectionHeading index="02" title={get.title} />
            <CheckList items={get.items} columns={1} />
          </div>
          <div className="flex flex-col gap-10">
            <SectionHeading index="03" title={framework.title} />
            <ScrubChain steps={framework.steps} />
          </div>
        </div>
      </ParallaxSection>

      <section aria-labelledby={slug(who.title)} className="container-av section-y flex flex-col gap-10">
        <SectionHeading index="04" title={who.title} body={who.lead} />
        <CheckList items={who.items} />
      </section>

      <FinalCta title={cta.title} primary={cta.primary} core />
    </>
  );
}
