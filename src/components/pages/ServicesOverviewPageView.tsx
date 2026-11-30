import { CheckCircle2 } from "lucide-react";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { Locale } from "@/types";

export function ServicesOverviewPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.pages.servicesOverview;

  return (
    <>
      <InnerPageHero
        locale={locale}
        route="services"
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        currentLabel={dict.nav.services}
      />

      <section className="bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold text-[#420F1D]">
              {t.comparisonTitle}
            </h2>
            <p className="mt-3 text-base text-[#5E5751]">{t.comparisonSubtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.detailedServices.map((service, idx) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-3xl border border-[#C49A45]/40 bg-gradient-to-br from-[#FFFCF5] to-[#F8F2E7]/85 p-6 shadow-sm sm:p-8"
              >
                <div>
                  <span className="inline-flex rounded-full border border-[#C49A45]/45 bg-[#FFFCF5] px-3 py-1 text-xs font-bold text-[#855E13]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#420F1D]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E5751]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs font-medium text-[#201C1A] sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#126E47]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[#C49A45]/25 pt-5">
                  <MagneticButton
                    variant="burgundy"
                    size="md"
                    href={getLocalizedPath(service.routeKey, locale)}
                  >
                    {service.ctaLabel}
                  </MagneticButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SolutionSection locale={locale} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
