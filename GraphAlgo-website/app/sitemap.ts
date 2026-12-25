import type { MetadataRoute } from "next";
import { algorithms } from "@/content/algorithms";
import { docPages } from "@/content/docs";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl || "https://dharti-raval.github.io/GraphAlgo-website";

  const staticRoutes = [
    "/",
    "/features/",
    "/docs/",
    "/algorithms/",
    "/matrices/",
    "/examples/",
    "/installation/",
    "/roadmap/",
    "/about/",
    "/contact/",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      changeFrequency: "weekly" as const,
      priority: route === "/" ? 1 : 0.8,
    })),
    ...docPages.map((doc) => ({
      url: `${base}/docs/${doc.slug}/`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...algorithms.map((alg) => ({
      url: `${base}/algorithms/${alg.slug}/`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
