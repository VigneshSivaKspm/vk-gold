import { brandConfig } from "@/config/brand";
import {
  EDUCATION_ARTICLE_SLUGS,
  getLocalizedPath,
  getStaticRouteKeys,
} from "@/lib/routes";
import { escapeHtml } from "@/lib/seo";
import type { Locale } from "@/types";

export function getAllPrerenderPaths(): string[] {
  const locales: Locale[] = ["en", "ta"];
  const paths: string[] = [];

  for (const locale of locales) {
    for (const route of getStaticRouteKeys()) {
      paths.push(getLocalizedPath(route, locale));
    }
    for (const slug of EDUCATION_ARTICLE_SLUGS) {
      paths.push(getLocalizedPath("educationArticle", locale, slug));
    }
  }

  return paths;
}

export function renderSitemap(lastModified = new Date()): string {
  const lastmod = lastModified.toISOString().slice(0, 10);
  const paths = getAllPrerenderPaths();

  const entries = paths.map((routePath) => {
    const url = escapeHtml(`${brandConfig.siteUrl}${routePath}`);
    const priority =
      routePath === "/" || routePath === "/ta"
        ? "1.0"
        : routePath.includes("gold-education") ||
            routePath.includes("gold-buying") ||
            routePath.includes("pledged-gold")
          ? "0.9"
          : "0.8";

    return [
      "  <url>",
      `    <loc>${url}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      "    <changefreq>weekly</changefreq>",
      `    <priority>${priority}</priority>`,
      "  </url>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}
