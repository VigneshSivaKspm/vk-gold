import { getDictionary } from "@/i18n";
import { buildNotFoundMetadata, buildPageMetadata, type PageMetadata } from "@/lib/seo";
import { matchRoute, ROUTES } from "@/routes";

export function getMetadataForPath(pathname: string): PageMetadata {
  const match = matchRoute(pathname);
  if (!match) return buildNotFoundMetadata();
  const { route, locale } = match;
  return buildPageMetadata({ route, locale, ...ROUTES[route].seo(getDictionary(locale)) });
}
