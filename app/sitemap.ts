import type { MetadataRoute } from "next";
import { aare } from "@/content/camps";
import { programmes } from "@/content/programmes";
import { siteUrl } from "@/lib/site-url";

// Every public page. /studio and /api are excluded on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: new URL(path, base).toString(),
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/programmes", 0.9),
    ...programmes.map((p) => page(`/programmes/${p.slug}`, 0.8)),
    page("/camps", 0.8),
    page(`/camps/${aare.slug}`, 0.8, "weekly"),
    page("/about", 0.7),
  ];
}
