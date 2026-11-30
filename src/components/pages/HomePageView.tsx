import { getDictionary } from "@/i18n";
import { FaqSchema, OrganizationSchema } from "@/components/seo/StructuredData";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStripSection } from "@/components/sections/TrustStripSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { ServicesBentoSection } from "@/components/sections/ServicesBentoSection";
import { BenefitCalculatorSection } from "@/components/sections/BenefitCalculatorSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { SecurityTrustSection } from "@/components/sections/SecurityTrustSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import type { Locale } from "@/types";

export function HomePageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <>
      <OrganizationSchema locale={locale} />
      <FaqSchema items={dict.home.faq.items} />

      <HeroSection locale={locale} />
      <TrustStripSection locale={locale} />
      <ProblemSection locale={locale} />
      <SolutionSection locale={locale} />
      <ServicesBentoSection locale={locale} />
      <BenefitCalculatorSection locale={locale} />
      <HowItWorksSection locale={locale} />
      <ComparisonSection locale={locale} />
      <WhyChooseSection locale={locale} />
      <SecurityTrustSection locale={locale} />
      <TestimonialsSection locale={locale} />
      <FaqSection locale={locale} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
