import type { Locale, RouteKey } from "@/types";

export const STATIC_ROUTE_PATHS: Record<Exclude<RouteKey, "educationArticle">, string> = {
  home: "/",
  about: "/about",
  goldBuying: "/gold-buying-information",
  pledgedRelease: "/pledged-gold-release-information",
  howItWorks: "/how-it-works",
  education: "/gold-education",
  faq: "/faq",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
  disclaimer: "/disclaimer",
};

export const EDUCATION_ARTICLE_BASE = "/gold-education";

export const EDUCATION_ARTICLE_SLUGS = [
  "understanding-gold-purity",
  "what-is-916-hallmark-gold",
  "difference-between-22k-and-24k-gold",
  "how-gold-prices-are-determined",
  "understanding-gold-loan-interest",
  "what-happens-when-a-gold-loan-is-not-repaid",
  "understanding-gold-auctions",
  "how-old-gold-is-valued",
  "importance-of-gold-purchase-receipts",
  "understanding-gold-weight-deductions",
  "how-to-avoid-gold-buying-scams",
  "selling-gold-vs-redeeming-pledged-gold",
] as const;

export type EducationArticleSlug = (typeof EDUCATION_ARTICLE_SLUGS)[number];

export function isEducationArticleSlug(slug: string): slug is EducationArticleSlug {
  return (EDUCATION_ARTICLE_SLUGS as readonly string[]).includes(slug);
}

export function getLocalizedPath(
  route: RouteKey,
  locale: Locale = "en",
  slug?: string,
): string {
  const basePath =
    route === "educationArticle"
      ? `${EDUCATION_ARTICLE_BASE}/${slug ?? EDUCATION_ARTICLE_SLUGS[0]}`
      : STATIC_ROUTE_PATHS[route];

  if (locale === "ta") {
    return basePath === "/" ? "/ta" : `/ta${basePath}`;
  }
  return basePath;
}

export function getStaticRouteKeys(): Array<Exclude<RouteKey, "educationArticle">> {
  return Object.keys(STATIC_ROUTE_PATHS) as Array<Exclude<RouteKey, "educationArticle">>;
}

export function getLocaleFromPathname(pathname: string): Locale {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized === "/ta" || normalized.startsWith("/ta/") ? "ta" : "en";
}

export function matchRouteFromPathname(pathname: string): {
  route: RouteKey;
  locale: Locale;
  slug?: EducationArticleSlug;
} | null {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const locale = getLocaleFromPathname(normalized);
  const stripped =
    locale === "ta" ? normalized.slice(3) || "/" : normalized;

  for (const key of getStaticRouteKeys()) {
    if (STATIC_ROUTE_PATHS[key] === stripped) {
      return { route: key, locale };
    }
  }

  const articlePrefix = `${EDUCATION_ARTICLE_BASE}/`;
  if (stripped.startsWith(articlePrefix)) {
    const slug = stripped.slice(articlePrefix.length);
    if (isEducationArticleSlug(slug)) {
      return { route: "educationArticle", locale, slug };
    }
  }

  return null;
}

export function switchPathLocale(pathname: string, targetLocale: Locale): string {
  const match = matchRouteFromPathname(pathname);
  if (!match) {
    return targetLocale === "ta" ? "/ta" : "/";
  }
  return getLocalizedPath(match.route, targetLocale, match.slug);
}
