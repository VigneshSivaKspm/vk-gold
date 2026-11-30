import { getDictionary } from "@/i18n";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { FaqSchema } from "@/components/seo/StructuredData";
import type { Locale } from "@/types";

export function FaqPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.pages.faqPage;

  return (
    <>
      <FaqSchema items={dict.home.faq.items} />

      <InnerPageHero
        locale={locale}
        route="faq"
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        currentLabel={dict.nav.faq}
      />

      <FaqSection locale={locale} searchable={true} showAllLink={false} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
