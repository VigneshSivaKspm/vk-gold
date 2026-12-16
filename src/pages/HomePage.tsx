import { OrganizationSchema, WebSiteSchema } from "@/components/seo/StructuredData";
import {
  HomeHero,
  HomeIntroSection,
  HomeOldGoldSection,
  HomePledgedSection,
  HomeValueSection,
} from "@/components/home/HomeTopSections";
import {
  HomeAwarenessSection,
  HomeContactSection,
  HomeFactorsSection,
  HomeFaqSection,
  HomePuritySection,
  HomeVisionSection,
} from "@/components/home/HomeBottomSections";
import type { Locale } from "@/types";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <OrganizationSchema locale={locale} />
      <WebSiteSchema locale={locale} />

      <HomeHero locale={locale} />
      <HomeIntroSection locale={locale} />
      <HomeValueSection locale={locale} />
      <HomeOldGoldSection locale={locale} />
      <HomePledgedSection locale={locale} />
      <HomePuritySection locale={locale} />
      <HomeFactorsSection locale={locale} />
      <HomeAwarenessSection locale={locale} />
      <HomeVisionSection locale={locale} />
      <HomeFaqSection locale={locale} />
      <HomeContactSection locale={locale} />
    </>
  );
}
