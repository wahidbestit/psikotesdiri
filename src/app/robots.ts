import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard", "/checkout", "/hasil/", "/masuk", "/daftar"],
      },
    ],
    sitemap: `https://${SITE.domain}/sitemap.xml`,
  };
}
