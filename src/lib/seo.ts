import { brandConfig } from "@/config/brand";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale, RouteKey } from "@/types";

const KEYWORDS = [
  "gold loan redemption",
  "gold loan re-pledge",
  "gold loan transfer assistance",
  "gold loan interest reduction",
  "redeem pledged gold",
  "additional cash against pledged gold",
  "தங்க நகை மறு அடகு",
  "அடகு நகை மீட்பு",
  "குறைந்த வட்டி நகை கடன்",
  "VK GOLD",
];

export interface HeadTag {
  tag: "meta" | "link";
  attrs: Record<string, string>;
}

export interface PageMetadata {
  title: string;
  tags: HeadTag[];
}

function meta(key: "name" | "property", name: string, content: string): HeadTag {
  return { tag: "meta", attrs: { [key]: name, content } };
}

function link(rel: string, href: string, hreflang?: string): HeadTag {
  return { tag: "link", attrs: { rel, href, ...(hreflang ? { hreflang } : {}) } };
}

export function buildPageMetadata(options: {
  route: RouteKey;
  locale: Locale;
  title: string;
  description: string;
}): PageMetadata {
  const { route, locale, title, description } = options;
  const dict = getDictionary(locale);
  const enUrl = `${brandConfig.siteUrl}${getLocalizedPath(route, "en")}`;
  const taUrl = `${brandConfig.siteUrl}${getLocalizedPath(route, "ta")}`;
  const canonicalUrl = locale === "ta" ? taUrl : enUrl;

  return {
    title,
    tags: [
      meta("name", "description", description),
      meta("name", "keywords", KEYWORDS.join(",")),
      link("canonical", canonicalUrl),
      link("alternate", enUrl, "en"),
      link("alternate", taUrl, "ta"),
      link("alternate", enUrl, "x-default"),
      meta("property", "og:type", "website"),
      meta("property", "og:site_name", dict.brandName),
      meta("property", "og:locale", locale === "ta" ? "ta_IN" : "en_IN"),
      meta("property", "og:locale:alternate", locale === "ta" ? "en_IN" : "ta_IN"),
      meta("property", "og:title", title),
      meta("property", "og:description", description),
      meta("property", "og:url", canonicalUrl),
      meta("name", "twitter:card", "summary_large_image"),
      meta("name", "twitter:title", title),
      meta("name", "twitter:description", description),
    ],
  };
}

export function buildNotFoundMetadata(): PageMetadata {
  return {
    title: "404 — Page Not Found | VK GOLD",
    tags: [
      meta("name", "description", "The requested VK GOLD page could not be found."),
      meta("name", "robots", "noindex"),
    ],
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderHeadHtml({ title, tags }: PageMetadata): string {
  const rendered = tags.map(({ tag, attrs }) => {
    const serialized = Object.entries(attrs)
      .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
      .join(" ");
    return `<${tag} ${serialized} data-seo />`;
  });
  return [`<title>${escapeHtml(title)}</title>`, ...rendered].join("\n    ");
}

/** Keeps the document head in sync during client-side navigation. */
export function applyPageMetadata({ title, tags }: PageMetadata): void {
  document.title = title;
  document.head.querySelectorAll("[data-seo]").forEach((node) => node.remove());
  for (const { tag, attrs } of tags) {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs)) {
      element.setAttribute(name, value);
    }
    element.setAttribute("data-seo", "");
    document.head.appendChild(element);
  }
}
