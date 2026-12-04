import type { MetadataRoute } from "next";
import { PORTFOLIOS } from "@/lib/portfolio-data";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...PORTFOLIOS.map((project) => ({
      url: `${SITE_URL}/portfolio/${project.slug}`,
      priority: 0.7,
    })),
  ];
}
