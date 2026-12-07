import type { MetadataRoute } from "next";
import { directoryBusinesses } from "@/data/directory";
import { portfolioData } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolioData.siteUrl.replace(/\/$/, "");
  return [
    {
      url: baseUrl,
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/discovery`,
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...directoryBusinesses.map((business) => ({
      url: `${baseUrl}/directory/${business.slug}`,
      lastModified: "2026-12-07",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
