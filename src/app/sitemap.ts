import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { hubs } from "@/content/hubs";
import { details } from "@/content/details";

// Legal pages are excluded while they are noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/solutions",
    ...Object.keys(hubs).map((h) => `/solutions/${h}`),
    ...details.map((d) => `/solutions/${d.hub}/${d.slug}`),
    "/approach",
    "/about",
    "/growth-audit",
    "/insights",
    "/contact",
  ];
  return paths.map((p) => ({ url: new URL(p, siteUrl).toString(), changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
