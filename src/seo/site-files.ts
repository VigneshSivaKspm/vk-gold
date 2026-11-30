import { brandConfig } from "@/config/brand";
import { getAllRouteKeys, getLocalizedPath } from "@/lib/routes";
import { escapeHtml } from "@/lib/seo";

export function renderRobots(): string {
  return [
    "User-Agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Host: ${brandConfig.siteUrl}`,
    `Sitemap: ${brandConfig.siteUrl}/sitemap.xml`,
    "",
  ].join("\n");
}

export function renderSitemap(lastModified = new Date()): string {
  const entries = getAllRouteKeys().map((route) => {
    const url = escapeHtml(`${brandConfig.siteUrl}${getLocalizedPath(route, "en")}`);
    const priority =
      route === "home" ? 1 : route === "calculator" || route === "services" ? 0.9 : 0.8;

    return [
      "  <url>",
      `    <loc>${url}</loc>`,
      `    <lastmod>${lastModified.toISOString()}</lastmod>`,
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
