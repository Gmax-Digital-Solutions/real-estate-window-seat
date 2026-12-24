import type { MetadataRoute } from "next";
import { isDemo, siteUrl } from "@/config/env";
import { site } from "@/config/site";
import { houses } from "@/content/houses";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isDemo) return [];
  const pages = [
    "",
    ...site.nav.map((l) => l.href),
    ...houses.map((h) => `/houses/${h.id}`),
    ...(site.book.url ? [] : ["/come-and-look"]),
    "/privacy",
  ];
  return pages.map((path) => ({ url: `${siteUrl}${path}` }));
}
