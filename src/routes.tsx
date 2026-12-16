import type { ReactNode } from "react";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { EducationArticlePage } from "@/pages/EducationArticlePage";
import { FaqPage } from "@/pages/FaqPage";
import { GoldBuyingPage } from "@/pages/GoldBuyingPage";
import { GoldEducationPage } from "@/pages/GoldEducationPage";
import { HomePage } from "@/pages/HomePage";
import { HowItWorksPage } from "@/pages/HowItWorksPage";
import { DisclaimerPage, LegalPolicyPage } from "@/pages/LegalPages";
import { PledgedReleasePage } from "@/pages/PledgedReleasePage";
import type { EducationArticleSlug } from "@/lib/routes";
import type { Locale, RouteKey } from "@/types";

export function renderRouteView(options: {
  route: RouteKey;
  locale: Locale;
  slug?: EducationArticleSlug;
}): ReactNode {
  const { route, locale, slug } = options;

  switch (route) {
    case "home":
      return <HomePage locale={locale} />;
    case "about":
      return <AboutPage locale={locale} />;
    case "goldBuying":
      return <GoldBuyingPage locale={locale} />;
    case "pledgedRelease":
      return <PledgedReleasePage locale={locale} />;
    case "howItWorks":
      return <HowItWorksPage locale={locale} />;
    case "education":
      return <GoldEducationPage locale={locale} />;
    case "educationArticle":
      return slug ? <EducationArticlePage locale={locale} slug={slug} /> : <GoldEducationPage locale={locale} />;
    case "faq":
      return <FaqPage locale={locale} />;
    case "contact":
      return <ContactPage locale={locale} />;
    case "privacy":
      return <LegalPolicyPage locale={locale} kind="privacy" />;
    case "terms":
      return <LegalPolicyPage locale={locale} kind="terms" />;
    case "disclaimer":
      return <DisclaimerPage locale={locale} />;
  }
}
