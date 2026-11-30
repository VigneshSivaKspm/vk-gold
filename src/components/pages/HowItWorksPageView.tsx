import { CheckCircle2, Lock } from "lucide-react";
import { getDictionary } from "@/i18n";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import type { Locale } from "@/types";

export function HowItWorksPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.pages.howItWorksPage;

  return (
    <>
      <InnerPageHero
        locale={locale}
        route="howItWorks"
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        currentLabel={dict.nav.howItWorks}
      />

      <HowItWorksSection locale={locale} showGuideCta={false} />

      <section className="border-t border-[#C49A45]/25 bg-[#F8F2E7] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#C49A45]/45 bg-[#FFFCF5] p-6 shadow-sm sm:p-10">
            <h2 className="font-serif text-2xl font-semibold text-[#420F1D] sm:text-3xl">
              {t.checklistTitle}
            </h2>
            <p className="mt-2 text-sm text-[#5E5751]">{t.checklistSubtitle}</p>

            <ul className="mt-6 space-y-3.5">
              {t.checklistItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#C49A45]/25 bg-[#F8F2E7]/65 p-4 text-sm text-[#201C1A]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#126E47]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#420F1D]/25 bg-[#F8F2E7] p-4 text-xs leading-relaxed text-[#420F1D]">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#855E13]" aria-hidden="true" />
              <span>{t.privacyReminder}</span>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} />
    </>
  );
}
