import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Export estático: Next genera /sitemap.xml en el build.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${SITE.url}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
