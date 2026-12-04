import type { MetadataRoute } from "next";

const SITE_URL = "https://portfolio.keerthanpoojary.tech";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-04");
  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/Keerthan_Poojary_Resume.pdf`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/llms.txt`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];
}
