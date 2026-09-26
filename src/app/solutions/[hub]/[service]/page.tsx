import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { details } from "@/content/details";
import { hubs } from "@/content/hubs";
import { solutionImages, textures } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading, slug } from "@/components/ui/primitives";
import { SplitReveal } from "@/components/motion/Reveal";
import { CheckList } from "@/components/sections/CheckList";
import { ScrubChain } from "@/components/sections/ScrubChain";
import { ParallaxSection } from "@/components/sections/Parallax";
import { FinalCta } from "@/components/sections/FinalCta";

export const dynamicParams = false;
export function generateStaticParams() {
  return details.map((d) => ({ hub: d.hub, service: d.slug }));
}

const find = async (params: PageProps<"/solutions/[hub]/[service]">["params"]) => {
  const { hub, service } = await params;
  return details.find((d) => d.hub === hub && d.slug === service);
};

export async function generateMetadata({ params }: PageProps<"/solutions/[hub]/[service]">): Promise<Metadata> {
  const d = await find(params);
  if (!d) return {};
  return { title: d.label, description: d.intro[0], alternates: { canonical: `/solutions/${d.hub}/${d.slug}` } };
}

// Each detail page reuses its hub's image with a different crop.
const crops = ["20% 40%", "80% 50%", "50% 20%", "35% 75%", "65% 30%"];

export default async function DetailPage({ params }: PageProps<"/solutions/[hub]/[service]">) {
  const d = await find(params);
  if (!d) notFound();
  const hub = hubs[d.hub];
  const siblings = details.filter((x) => x.hub === d.hub);
  const crop = crops[siblings.indexOf(d) % crops.length];

  // Merge a titled text block with an immediately following untitled chain.
  const blocks = d.blocks.reduce<{ block: (typeof d.blocks)[number]; chain?: string[] }[]>((acc, b) => {
    if (b.type === "chain" && !b.title && acc.length) acc[acc.length - 1].chain = b.steps;
    else acc.push({ block: b });
    return acc;
  }, []);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Solutions", href: "/solutions" },
          { label: hub.label, href: `/solutions/${hub.key}` },
        ]}
        label={d.label}
        title={d.title}
        body={d.intro}
        cta={d.cta}
        image={solutionImages[d.hub]}
        imagePosition={crop}
      />

      {blocks.map(({ block: b, chain }, i) => {
        const index = String(i + 1).padStart(2, "0");
        if (b.type === "list") {
          return (
            <section key={i} aria-labelledby={slug(b.title)} className="container-av section-y flex flex-col gap-10">
              <SectionHeading index={index} title={b.title} body={b.lead} />
              <CheckList items={b.items} />
            </section>
          );
        }
        if (b.type === "chain") {
          return (
            <ParallaxSection key={i} texture={textures.metal} className="section-y" labelledBy={slug(b.title)}>
              <div className="container-av flex flex-col gap-10">
                <SectionHeading index={index} title={b.title} />
                <ScrubChain steps={b.steps} />
              </div>
            </ParallaxSection>
          );
        }
        return (
          <section key={i} aria-labelledby={slug(b.title)} className="container-av section-y flex flex-col gap-8">
            <SectionHeading index={index} title={b.title} />
            <SplitReveal className="max-w-3xl text-h3 text-muted-gray">{b.body}</SplitReveal>
            {chain && <ScrubChain steps={chain} />}
          </section>
        );
      })}

      <FinalCta title={d.title} primary={d.closingCta ?? d.cta} core />
    </>
  );
}
