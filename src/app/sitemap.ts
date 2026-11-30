import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    ...projects
      .filter((p) => p.details)
      .map((p) => ({ url: `${siteConfig.url}/projects/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
