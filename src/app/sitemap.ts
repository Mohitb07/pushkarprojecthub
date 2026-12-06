import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolioData.siteUrl.replace(/\/$/, "");
  return [
    {
      url: baseUrl,
      lastModified: "2026-12-06",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
