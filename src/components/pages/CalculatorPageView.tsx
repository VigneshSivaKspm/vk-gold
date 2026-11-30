import { getDictionary } from "@/i18n";
import { BenefitCalculator } from "@/components/calculator/BenefitCalculator";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import type { Locale } from "@/types";

export function CalculatorPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.pages.calculatorPage;

  return (
    <>
      <InnerPageHero
        locale={locale}
        route="calculator"
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        currentLabel={dict.nav.calculator}
      />

      <section className="bg-[#FFFCF5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BenefitCalculator locale={locale} />

          <div className="mt-14">
            <h2 className="font-serif text-2xl font-semibold text-[#420F1D] sm:text-3xl">
              {t.guideTitle}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.guideCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-3xl border border-[#C49A45]/35 bg-[#F8F2E7]/75 p-6"
                >
                  <h3 className="text-base font-bold text-[#420F1D]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E5751]">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ComparisonSection locale={locale} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
