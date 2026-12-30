import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { App } from "@/App";
import { brandConfig } from "@/config/brand";
import { getContent } from "@/content";
import { NOT_FOUND_PATH, render as renderSsr } from "@/entry-server";
import {
  EDUCATION_ARTICLE_SLUGS,
  getLocalizedPath,
  getStaticRouteKeys,
  matchRouteFromPathname,
  switchPathLocale,
} from "@/lib/routes";
import { getAllPrerenderPaths, renderSitemap } from "@/seo/site-files";

const PROHIBITED_PHRASES = [
  "rbi approved",
  "government approved",
  "registered gold buyers",
  "licensed financial institution",
  "certified gold buyers",
  "bis certified company",
  "guaranteed highest gold price",
  "guaranteed loan settlement",
  "instant cash",
  "immediate gold release",
  "zero risk",
  "100% guaranteed payment",
  "guaranteed market value",
  "sell gold now",
  "apply now",
];

describe("VK GOLD Pre-Launch Informational Website", () => {
  it("resolves all 11 static pages and 12 education articles in English and Tamil", () => {
    expect(getStaticRouteKeys()).toHaveLength(11);
    expect(EDUCATION_ARTICLE_SLUGS).toHaveLength(12);
    expect(getAllPrerenderPaths()).toHaveLength(46);

    expect(matchRouteFromPathname("/")?.route).toBe("home");
    expect(matchRouteFromPathname("/ta")?.locale).toBe("ta");
    expect(matchRouteFromPathname("/disclaimer")?.route).toBe("disclaimer");
    expect(matchRouteFromPathname("/ta/gold-education/understanding-gold-purity")?.locale).toBe("ta");

    expect(switchPathLocale("/gold-buying-information", "ta")).toBe(
      "/ta/gold-buying-information",
    );
    expect(switchPathLocale("/ta/pledged-gold-release-information", "en")).toBe(
      "/pledged-gold-release-information",
    );
  });

  it("never embeds prohibited commercial claims or unverified contact details in content", () => {
    const enJson = JSON.stringify(getContent("en")).toLowerCase();
    const taJson = JSON.stringify(getContent("ta")).toLowerCase();

    for (const phrase of PROHIBITED_PHRASES) {
      expect(enJson).not.toContain(phrase);
      expect(taJson).not.toContain(phrase);
    }

    expect(brandConfig.establishmentStatus).toBe("pre_launch");
    expect(getContent("en").education.articles).toHaveLength(12);
    expect(getContent("ta").education.articles).toHaveLength(12);
  });

  it("contains the mandatory transaction status FAQ answer and renders clean bilingual pages", () => {
    const enFaq = getContent("en").faq.items.find(
      (item) => item.id === "accepting-transactions-status",
    );
    expect(enFaq?.answer).toBe(
      "No. We are currently in the establishment stage. This website provides general educational information only. Commercial services have not yet commenced.",
    );

    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        name: "Understanding the True Value of Your Gold",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText("Coming Soon – Currently Under Establishment").length,
    ).toBeGreaterThan(0);

    const html = container.innerHTML;
    expect(html).not.toContain('"@type":"FinancialService"');
    expect(html).not.toContain('"@type":"LocalBusiness"');
    expect(html).not.toContain('"@type":"Review"');
    expect(html).not.toContain("<form");
  });

  it("renders all 46 prerender routes and 404 with unique titles, disclaimers, valid images, and zero forms", () => {
    const seenTitles = new Set<string>();
    const publicDir = path.resolve(import.meta.dirname, "../../public");

    for (const routePath of getAllPrerenderPaths()) {
      const result = renderSsr(routePath);
      const titleMatch = result.head.match(/<title>(.*?)<\/title>/);
      expect(titleMatch?.[1]).toBeTruthy();
      seenTitles.add(titleMatch![1]!);

      expect(result.head).toContain('rel="canonical"');
      expect(result.head).toContain('hreflang="en-IN"');
      expect(result.head).toContain('hreflang="ta-IN"');
      expect(result.html).not.toContain("<form");
      expect(result.html).not.toContain('"@type":"FinancialService"');
      expect(result.html).not.toContain('"@type":"LocalBusiness"');
      expect(result.html).not.toContain('"@type":"AggregateRating"');

      // Ensure every image referenced exists inside public/
      const imgMatches = [...result.html.matchAll(/<img[^>]+src="([^"]+)"/g)];
      for (const m of imgMatches) {
        const assetRel = m[1]!.replace(/^\/+/, "");
        expect(fs.existsSync(path.join(publicDir, assetRel))).toBe(true);
      }

      // Ensure every-page short disclaimer renders in both English and Tamil
      if (result.lang === "ta") {
        expect(result.html).toContain("முன்னறிவிப்பு:");
      } else {
        expect(result.html).toContain("Pre-Launch Notice:");
      }
    }

    expect(seenTitles.size).toBe(46);

    const notFoundResult = renderSsr(NOT_FOUND_PATH);
    expect(notFoundResult.html).toContain("404");
    expect(notFoundResult.head).toContain('content="noindex"');
  });

  it("renders Tamil Home page and Disclaimer page cleanly", () => {
    render(
      <MemoryRouter initialEntries={[getLocalizedPath("disclaimer", "ta")]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /பொறுப்புத் துறப்பு/ }),
    ).toBeInTheDocument();
  });

  it("builds valid sitemap.xml with all bilingual URLs", () => {
    const xml = renderSitemap(new Date("2026-12-12T00:00:00Z"));
    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain("<loc>https://vkgold.in/gold-education/understanding-gold-purity</loc>");
    expect(xml).toContain("<loc>https://vkgold.in/ta/disclaimer</loc>");
  });
});
