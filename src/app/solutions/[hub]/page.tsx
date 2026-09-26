import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hubs, type Hub } from "@/content/hubs";
import { detailsByHub } from "@/content/details";
import { solutionImages, textures } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, slug } from "@/components/ui/primitives";
import { SplitReveal } from "@/components/motion/Reveal";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { AlignChips } from "@/components/sections/AlignChips";
import { ScrubChain } from "@/components/sections/ScrubChain";
import { Conveyor } from "@/components/sections/Conveyor";
import { PinnedTrack } from "@/components/sections/PinnedTrack";
import { CheckList } from "@/components/sections/CheckList";
import { ParallaxSection } from "@/components/sections/Parallax";
import { FinalCta } from "@/components/sections/FinalCta";

// Hub service cards that have a dedicated page (Final Service Architecture).
const serviceLinks: Record<string, string> = {
  "Social Media Marketing": "social-media-marketing",
  "Meta Ads": "meta-ads",
  "Google Ads": "google-ads",
  SEO: "seo",
  "AI Chatbots": "ai-chatbots",
  "AI Agents": "ai-agents",
  "Voice AI": "voice-ai",
  "Workflow & Business Automation": "workflow-automation",
  "Business Websites": "website-development",
  "E-Commerce": "ecommerce-development",
  Shopify: "shopify",
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(hubs).map((hub) => ({ hub }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[hub]">): Promise<Metadata> {
  const hub = hubs[(await params).hub as Hub["key"]];
  if (!hub) return {};
  return { title: hub.label, description: hub.hero.body[0], alternates: { canonical: `/solutions/${hub.key}` } };
}

export default async function HubPage({ params }: PageProps<"/solutions/[hub]">) {
  const hub = hubs[(await params).hub as Hub["key"]];
  if (!hub) notFound();
  const { hero, problem, journey, services, approach, feature, who, closing } = hub;
  const img = solutionImages[hub.key];
  const children = detailsByHub(hub.key);
  let n = 0;
  const idx = () => String(++n).padStart(2, "0");

  const problemSection = (
    <section aria-labelledby={slug(problem.title)} className="container-av section-y flex flex-col gap-12">
      <SectionHeading index={idx()} label={problem.label} title={problem.title} body={problem.body} />
      {problem.chain && <ScrubChain steps={problem.chain} />}
      {problem.list && <AlignChips items={problem.list} />}
      {problem.closing && (
        <SplitReveal className="max-w-3xl text-h2 font-semibold text-balance">
          {problem.closing}
        </SplitReveal>
      )}
    </section>
  );

  const servicesSection = (
    <section aria-labelledby={slug(services.title)} className="container-av section-y flex flex-col gap-12">
      <SectionHeading index={idx()} title={services.title} />
      <ServiceGrid
        items={services.items.map((s) => {
          const child = serviceLinks[s.title];
          return { ...s, href: child ? `/solutions/${hub.key}/${child}` : undefined };
        })}
      />
      {services.note && <p className="max-w-3xl text-muted-gray">{services.note}</p>}
    </section>
  );

  return (
    <>
      <PageHero
        crumbs={[{ label: "Solutions", href: "/solutions" }]}
        label={hub.label}
        title={hero.title}
        body={hero.body}
        cta={hero.cta}
        image={img}
        glow={hub.key === "lead-generation" || hub.key === "digital-marketing" ? "amber" : "blue"}
      />

      {journey ? (
        <>
          <ParallaxSection texture={textures.metal} className="section-y" labelledBy={slug(journey.title)}>
            <div className="container-av grid gap-14 lg:grid-cols-[1fr_1.4fr]">
              <SectionHeading index={idx()} title={journey.title} className="lg:sticky lg:top-32 lg:self-start" />
              <Conveyor steps={journey.steps} />
            </div>
          </ParallaxSection>
          {servicesSection}
          {problemSection}
        </>
      ) : (
        <>
          {problemSection}
          {servicesSection}
        </>
      )}

      {approach &&
        (approach.flow === "track" ? (
          <PinnedTrack steps={approach.steps} heading={<SectionHeading index={idx()} title={approach.title} />} />
        ) : (
          <ParallaxSection texture={textures.metal} className="section-y" labelledBy={slug(approach.title)}>
            <div className="container-av grid gap-14 lg:grid-cols-[1fr_1.4fr]">
              <SectionHeading index={idx()} title={approach.title} className="lg:sticky lg:top-32 lg:self-start" />
              <Conveyor steps={approach.steps} />
            </div>
          </ParallaxSection>
        ))}

      {feature && (
        <ParallaxSection texture={textures.glass} className="section-y" labelledBy={slug(feature.title)}>
          <div className="container-av flex flex-col gap-10">
            <SectionHeading index={idx()} label={feature.label} title={feature.title} body={feature.body} />
            {feature.list && <CheckList items={feature.list} />}
          </div>
        </ParallaxSection>
      )}

      <section aria-labelledby={slug(who.title)} className="container-av section-y flex flex-col gap-10">
        <SectionHeading index={idx()} title={who.title} body={who.lead} />
        <CheckList items={who.list} />
      </section>

      {hub.key === "lead-generation" && children.length > 0 && (
        <section className="container-av pb-[var(--section-y)]">
          <ServiceGrid items={children.map((d) => ({ title: d.label, body: d.title, href: `/solutions/${hub.key}/${d.slug}` }))} />
        </section>
      )}

      <FinalCta title={closing.title} subtitle={closing.subtitle} primary={closing.cta} core />
    </>
  );
}
