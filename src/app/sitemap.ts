import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://sheetalsgajjar.com",
      lastModified: new Date("2026-12-09"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
