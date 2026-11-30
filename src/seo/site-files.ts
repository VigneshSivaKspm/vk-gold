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
  const entries = getAllRouteKeys().flatMap((route) => {
    const enUrl = escapeHtml(`${brandConfig.siteUrl}${getLocalizedPath(route, "en")}`);
    const taUrl = escapeHtml(`${brandConfig.siteUrl}${getLocalizedPath(route, "ta")}`);
    const priority =
      route === "home" ? 1 : route === "calculator" || route === "services" ? 0.9 : 0.8;

    return [
      { url: enUrl, priority },
      { url: taUrl, priority: Number((priority - 0.05).toFixed(2)) },
    ].map((entry) =>
      [
        "  <url>",
        `    <loc>${entry.url}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
        `    <xhtml:link rel="alternate" hreflang="ta" href="${taUrl}" />`,
        `    <lastmod>${lastModified.toISOString()}</lastmod>`,
        "    <changefreq>weekly</changefreq>",
        `    <priority>${entry.priority}</priority>`,
        "  </url>",
      ].join("\n"),
    );
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}
