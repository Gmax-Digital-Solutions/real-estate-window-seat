import type { MetadataRoute } from "next";
import { isDemo, siteUrl } from "@/config/env";

export default function robots(): MetadataRoute.Robots {
  // The demo can be crawled, so its "noindex" tag is seen.
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(isDemo ? {} : { sitemap: `${siteUrl}/sitemap.xml` }),
  };
}
