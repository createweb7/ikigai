import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// One-page site: a single URL. /studio and /api are excluded on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", siteUrl()).toString(), changeFrequency: "weekly", priority: 1 }];
}
