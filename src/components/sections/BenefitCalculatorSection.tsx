import { getDictionary } from "@/i18n";
import { BenefitCalculator } from "@/components/calculator/BenefitCalculator";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/types";

export function BenefitCalculatorSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.calculatorSection;

  return (
    <section
      id="calculator"
      className="relative scroll-mt-24 border-y border-[#D5930F]/25 bg-[#F8F2E7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.heading}
          description={t.intro}
          badgeSlot={
            <span className="rounded-full border border-[#8B5A03]/35 bg-[#FFFCF5] px-3 py-1 text-xs font-semibold text-[#8B5A03]">
              {t.illustrativeBadge}
            </span>
          }
        />

        <div className="mt-10">
          <BenefitCalculator locale={locale} />
        </div>
      </div>
    </section>
  );
}
