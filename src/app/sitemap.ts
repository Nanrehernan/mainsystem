import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { verticals } from "@/data/verticals";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/proyectos`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/contacto`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const verticalRoutes: MetadataRoute.Sitemap = verticals.map((vertical) => ({
    url: `${siteConfig.url}/soluciones/${vertical.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...verticalRoutes];
}
