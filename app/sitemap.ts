import type { MetadataRoute } from "next";
import { PAGES, absoluteUrl } from "@/lib/seo";

// Approved indexable production pages only (eight permanent pages).
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01");
  return Object.values(PAGES).map((page) => ({
    url: absoluteUrl(page.path),
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
