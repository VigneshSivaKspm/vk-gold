import { getDictionary } from "@/i18n";
import { getLocaleFromPathname } from "@/lib/routes";
import { buildNotFoundMetadata, buildPageMetadata, type PageMetadata } from "@/lib/seo";
import { matchRoute, ROUTES } from "@/routes";
import type { Locale } from "@/types";

export function requiredLocales(pathname: string): Locale[] {
  // The 404 screen is bilingual; every other page needs only its own language.
  return matchRoute(pathname) ? [getLocaleFromPathname(pathname)] : ["en", "ta"];
}

export function getMetadataForPath(pathname: string): PageMetadata {
  const match = matchRoute(pathname);
  if (!match) return buildNotFoundMetadata();
  const { route, locale } = match;
  return buildPageMetadata({ route, locale, ...ROUTES[route].seo(getDictionary(locale)) });
}
