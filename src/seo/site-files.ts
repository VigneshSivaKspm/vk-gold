import { brandConfig } from "@/config/brand";
import { getAllRouteKeys, getLocalizedPath } from "@/lib/routes";
import { escapeHtml } from "@/lib/seo";

/**
 * Builds sitemap.xml from the route table, so new pages are listed automatically.
 * Keep it to the plain sitemap namespace with no stylesheet: browsers then show it
 * as an XML tree (adding XHTML-namespace elements would break that view).
 */
export function renderSitemap(lastModified = new Date()): string {
  const lastmod = lastModified.toISOString().slice(0, 10);
  const entries = getAllRouteKeys().map((route) => {
    const url = escapeHtml(`${brandConfig.siteUrl}${getLocalizedPath(route, "en")}`);
    const priority =
      route === "home" ? "1.0" : route === "calculator" || route === "services" ? "0.9" : "0.8";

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
