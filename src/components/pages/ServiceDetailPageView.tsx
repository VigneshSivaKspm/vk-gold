import { AlertCircle, CheckCircle2 } from "lucide-react";
import { brandConfig, getConsultationCtaLabel } from "@/config/brand";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { useConsultationModal } from "@/components/providers/AppProviders";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ServiceSchema } from "@/components/seo/StructuredData";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { EnquiryServiceType, Locale, RouteKey } from "@/types";

interface ServiceDetailPageViewProps {
  locale: Locale;
  serviceKey: "redemption" | "rePledging" | "transferAssistance";
  routeKey: RouteKey;
  enquiryService: EnquiryServiceType;
}

export function ServiceDetailPageView({
  locale,
  serviceKey,
  routeKey,
  enquiryService,
}: ServiceDetailPageViewProps) {
  const dict = getDictionary(locale);
  const content = dict.pages[serviceKey];
  const { openModal } = useConsultationModal();

  const breadcrumbLabel =
    serviceKey === "redemption"
      ? dict.nav.servicesMenu.redemption.title
      : serviceKey === "rePledging"
        ? dict.nav.servicesMenu.rePledging.title
        : dict.nav.servicesMenu.transferAssistance.title;

  return (
    <>
      <ServiceSchema
        name={content.hero.title}
        description={content.seoDescription}
        url={`${brandConfig.siteUrl}${getLocalizedPath(routeKey, locale)}`}
        locale={locale}
      />

      <InnerPageHero
        locale={locale}
        route={routeKey}
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        parentRoute="services"
        parentLabel={dict.nav.services}
        currentLabel={breadcrumbLabel}
        extraSlot={
          <div className="flex flex-wrap gap-3">
            <MagneticButton
              variant="burgundy"
              size="md"
              onClick={() => openModal({ preselectedService: enquiryService })}
            >
              {getConsultationCtaLabel(locale)}
            </MagneticButton>
            <MagneticButton
              variant="gold"
              size="md"
              href={getLocalizedPath("calculator", locale)}
            >
              {dict.nav.calculator}
            </MagneticButton>
          </div>
        }
      />

      <section className="bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Overview & Who Benefits */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#420F1D]">
                  {content.overviewTitle}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#5E5751]">
                  {content.overviewParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#C49A45]/35 bg-[#F8F2E7] p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-[#420F1D]">
                  {content.whoBenefitsTitle}
                </h3>
                <ul className="mt-4 space-y-3">
                  {content.whoBenefitsList.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#201C1A]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#126E47]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Process Steps & Responsible Considerations */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#C49A45]/45 bg-[#FFFCF5] p-6 shadow-sm sm:p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#420F1D]">
                  {content.processTitle}
                </h3>
                <div className="mt-5 space-y-4">
                  {content.processSteps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="rounded-2xl border border-[#C49A45]/25 bg-[#F8F2E7]/65 p-4"
                    >
                      <div className="text-xs font-bold uppercase tracking-wider text-[#855E13]">
                        0{idx + 1} · {step.title}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5E5751] sm:text-sm">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#420F1D]/20 bg-[#F8F2E7] p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[#420F1D]">
                  <AlertCircle className="h-4 w-4 text-[#855E13]" aria-hidden="true" />
                  <span>{content.considerationsTitle}</span>
                </div>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#5E5751]">
                  {content.considerationsList.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} />
    </>
  );
}
