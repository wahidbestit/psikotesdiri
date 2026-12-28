import type { MetadataRoute } from "next";
import { ARTICLES } from "@/content/articles";
import { PROFESSIONALS } from "@/content/professionals";
import { SITE } from "@/content/site";
import { TESTS } from "@/content/tests";

const BASE_URL = `https://${SITE.domain}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = (
    [
      { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
      { url: `${BASE_URL}/tes`, changeFrequency: "weekly", priority: 0.9 },
      { url: `${BASE_URL}/konseling`, changeFrequency: "weekly", priority: 0.9 },
      { url: `${BASE_URL}/artikel`, changeFrequency: "weekly", priority: 0.8 },
      { url: `${BASE_URL}/komunitas`, changeFrequency: "daily", priority: 0.7 },
      { url: `${BASE_URL}/tentang`, changeFrequency: "monthly", priority: 0.5 },
    ] as const
  ).map((entry) => ({ ...entry, lastModified: now }));

  const testRoutes: MetadataRoute.Sitemap = TESTS.map((test) => ({
    url: `${BASE_URL}/tes/${test.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${BASE_URL}/artikel/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const professionalRoutes: MetadataRoute.Sitemap = PROFESSIONALS.map((professional) => ({
    url: `${BASE_URL}/konseling/${professional.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...testRoutes, ...articleRoutes, ...professionalRoutes];
}
