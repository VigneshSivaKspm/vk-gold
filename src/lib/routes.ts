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

export function getLocalizedPath(route: RouteKey, _locale: Locale = "en"): string {
  void _locale;
  return ROUTE_PATHS[route];
}

export function getAllRouteKeys(): RouteKey[] {
  return Object.keys(ROUTE_PATHS) as RouteKey[];
}
