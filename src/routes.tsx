import type { ReactNode } from "react";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { CalculatorPageView } from "@/components/pages/CalculatorPageView";
import { ContactPageView } from "@/components/pages/ContactPageView";
import { FaqPageView } from "@/components/pages/FaqPageView";
import { HomePageView } from "@/components/pages/HomePageView";
import { HowItWorksPageView } from "@/components/pages/HowItWorksPageView";
import { LegalPageView } from "@/components/pages/LegalPageView";
import { ServiceDetailPageView } from "@/components/pages/ServiceDetailPageView";
import { ServicesOverviewPageView } from "@/components/pages/ServicesOverviewPageView";
import type { SiteDictionary } from "@/i18n";
import { getAllRouteKeys, getLocalizedPath } from "@/lib/routes";
import type { EnquiryServiceType, Locale, RouteKey } from "@/types";

interface RouteDefinition {
  seo: (dict: SiteDictionary) => { title: string; description: string };
  render: (locale: Locale) => ReactNode;
}

type PageSeoKey = Exclude<keyof SiteDictionary["pages"], "notFound">;

function pageSeo(key: PageSeoKey): RouteDefinition["seo"] {
  return (dict) => ({
    title: dict.pages[key].seoTitle,
    description: dict.pages[key].seoDescription,
  });
}

function serviceDetail(
  serviceKey: "redemption" | "rePledging" | "transferAssistance",
  enquiryService: EnquiryServiceType,
): RouteDefinition {
  return {
    seo: pageSeo(serviceKey),
    render: (locale) => (
      <ServiceDetailPageView
        locale={locale}
        serviceKey={serviceKey}
        routeKey={serviceKey}
        enquiryService={enquiryService}
      />
    ),
  };
}

export const ROUTES: Record<RouteKey, RouteDefinition> = {
  home: {
    seo: (dict) => ({ title: dict.seo.homeTitle, description: dict.seo.homeDescription }),
    render: (locale) => <HomePageView locale={locale} />,
  },
  about: { seo: pageSeo("about"), render: (locale) => <AboutPageView locale={locale} /> },
  services: {
    seo: pageSeo("servicesOverview"),
    render: (locale) => <ServicesOverviewPageView locale={locale} />,
  },
  redemption: serviceDetail("redemption", "redemption"),
  rePledging: serviceDetail("rePledging", "re_pledging"),
  transferAssistance: serviceDetail("transferAssistance", "transfer_assistance"),
  howItWorks: {
    seo: pageSeo("howItWorksPage"),
    render: (locale) => <HowItWorksPageView locale={locale} />,
  },
  calculator: {
    seo: pageSeo("calculatorPage"),
    render: (locale) => <CalculatorPageView locale={locale} />,
  },
  faq: { seo: pageSeo("faqPage"), render: (locale) => <FaqPageView locale={locale} /> },
  contact: { seo: pageSeo("contactPage"), render: (locale) => <ContactPageView locale={locale} /> },
  privacy: {
    seo: pageSeo("privacyPage"),
    render: (locale) => <LegalPageView locale={locale} kind="privacy" />,
  },
  terms: {
    seo: pageSeo("termsPage"),
    render: (locale) => <LegalPageView locale={locale} kind="terms" />,
  },
};

export function matchRoute(pathname: string): { route: RouteKey; locale: Locale } | null {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  for (const route of getAllRouteKeys()) {
    for (const locale of ["en", "ta"] as const) {
      if (getLocalizedPath(route, locale) === normalized) {
        return { route, locale };
      }
    }
  }
  return null;
}
