import { describe, expect, it } from "vitest";
import robots from "../../../public/robots.txt?raw";
import { brandConfig } from "@/config/brand";
import { getMetadataForPath } from "@/lib/page-metadata";
import { getAllRouteKeys, getLocalizedPath } from "@/lib/routes";
import { renderSitemap } from "@/seo/site-files";

const urls = getAllRouteKeys().map((route) => `${brandConfig.siteUrl}${getLocalizedPath(route)}`);

describe("SEO files and metadata", () => {
  it("builds a well-formed sitemap listing every page once", () => {
    const xml = renderSitemap(new Date("2026-01-15T10:00:00Z"));
    const doc = new DOMParser().parseFromString(xml, "application/xml");

    expect(doc.getElementsByTagName("parsererror")).toHaveLength(0);
    expect(doc.documentElement.namespaceURI).toBe("http://www.sitemaps.org/schemas/sitemap/0.9");
    expect(Array.from(doc.getElementsByTagName("loc"), (node) => node.textContent)).toEqual(urls);
    expect(doc.getElementsByTagName("lastmod")[0]?.textContent).toBe("2026-01-15");
  });

  it("points robots.txt at the sitemap on the configured domain", () => {
    expect(robots).toContain(`Sitemap: ${brandConfig.siteUrl}/sitemap.xml`);
    expect(robots).toMatch(/^Disallow: \/api\/\r?$/m);
    expect(robots).not.toMatch(/^Disallow: \/\r?$/m);
  });

  it("gives each page a unique, search-sized title and a matching canonical URL", () => {
    const titles = new Set<string>();

    for (const route of getAllRouteKeys()) {
      const path = getLocalizedPath(route);
      const { title, tags } = getMetadataForPath(path);
      titles.add(title);

      expect(title.length).toBeLessThanOrEqual(60);
      expect(tags.find((tag) => tag.attrs.rel === "canonical")?.attrs.href).toBe(
        `${brandConfig.siteUrl}${path}`,
      );
      expect(tags.find((tag) => tag.attrs.property === "og:image")?.attrs.content).toMatch(
        /^https:\/\/.+\.png$/,
      );
    }

    expect(titles.size).toBe(getAllRouteKeys().length);
  });
});
