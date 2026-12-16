import { brandConfig } from "@/config/brand";
import { getContent } from "@/content";
import { getLocalizedPath, type EducationArticleSlug } from "@/lib/routes";
import type { Locale, RouteKey } from "@/types";

export const SHARE_IMAGE_PATH = "/images/hero-south-indian-gold.jpg";
export const LOGO_ICON_PATH = "/logo/android-chrome-512x512.png";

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

function link(attrs: Record<string, string>): HeadTag {
  return { tag: "link", attrs };
}

export function buildPageMetadata(options: {
  route: RouteKey;
  locale: Locale;
  title: string;
  description: string;
  slug?: EducationArticleSlug;
  ogType?: "website" | "article";
  imagePath?: string;
}): PageMetadata {
  const {
    route,
    locale,
    title,
    description,
    slug,
    ogType = "website",
    imagePath = SHARE_IMAGE_PATH,
  } = options;

  const content = getContent(locale);
  const canonicalUrl = `${brandConfig.siteUrl}${getLocalizedPath(route, locale, slug)}`;
  const enUrl = `${brandConfig.siteUrl}${getLocalizedPath(route, "en", slug)}`;
  const taUrl = `${brandConfig.siteUrl}${getLocalizedPath(route, "ta", slug)}`;
  const shareImage = `${brandConfig.siteUrl}${imagePath}`;

  return {
    title,
    tags: [
      meta("name", "description", description),
      meta("name", "keywords", content.navigation.seo.defaultKeywords.join(", ")),
      meta("name", "robots", "index, follow, max-image-preview:large"),
      link({ rel: "canonical", href: canonicalUrl }),
      link({ rel: "alternate", hreflang: "en-IN", href: enUrl }),
      link({ rel: "alternate", hreflang: "ta-IN", href: taUrl }),
      link({ rel: "alternate", hreflang: "x-default", href: enUrl }),
      meta("property", "og:type", ogType),
      meta("property", "og:site_name", content.navigation.seo.siteName),
      meta("property", "og:locale", locale === "ta" ? "ta_IN" : "en_IN"),
      meta("property", "og:locale:alternate", locale === "ta" ? "en_IN" : "ta_IN"),
      meta("property", "og:title", title),
      meta("property", "og:description", description),
      meta("property", "og:url", canonicalUrl),
      meta("property", "og:image", shareImage),
      meta("property", "og:image:alt", `${brandConfig.brandName} — ${title}`),
      meta("name", "twitter:card", "summary_large_image"),
      meta("name", "twitter:title", title),
      meta("name", "twitter:description", description),
      meta("name", "twitter:image", shareImage),
    ],
  };
}

export function buildNotFoundMetadata(locale: Locale = "en"): PageMetadata {
  const content = getContent(locale);
  return {
    title: content.pages.notFound.seoTitle,
    tags: [
      meta("name", "description", content.pages.notFound.seoDescription),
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

/** Keeps document head tags synchronised during client-side routing. */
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
