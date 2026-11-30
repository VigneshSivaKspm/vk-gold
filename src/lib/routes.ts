import type { Locale, RouteKey } from "@/types";

export const ROUTE_PATHS: Record<RouteKey, string> = {
  home: "/",
  about: "/about",
  services: "/services",
  redemption: "/services/gold-loan-redemption",
  rePledging: "/services/gold-loan-re-pledging",
  transferAssistance: "/services/gold-loan-transfer-assistance",
  howItWorks: "/how-it-works",
  calculator: "/calculator",
  faq: "/faq",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
};

export function getLocalizedPath(route: RouteKey, locale: Locale): string {
  const basePath = ROUTE_PATHS[route];
  if (locale === "en") return basePath;
  return basePath === "/" ? "/ta" : `/ta${basePath}`;
}

export function getLocaleFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return "en";
  if (pathname === "/ta" || pathname.startsWith("/ta/")) {
    return "ta";
  }
  return "en";
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const normalized = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const isCurrentlyTamil = normalized === "/ta" || normalized.startsWith("/ta/");

  if (targetLocale === "ta") {
    if (isCurrentlyTamil) return normalized;
    return normalized === "/" ? "/ta" : `/ta${normalized}`;
  }

  if (!isCurrentlyTamil) return normalized || "/";
  const stripped = normalized.slice(3);
  return stripped.length > 0 ? stripped : "/";
}

export function getAllRouteKeys(): RouteKey[] {
  return Object.keys(ROUTE_PATHS) as RouteKey[];
}
