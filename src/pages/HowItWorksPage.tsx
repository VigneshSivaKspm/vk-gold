import { BookOpenCheck, Calculator, FileCheck2, FileSearch, HandCoins, Scale, UserCheck } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { ComplianceNotice } from "@/components/ui/ComplianceNotice";
import { LuxuryReveal } from "@/components/ui/MotionPrimitives";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

const STEP_ICONS = [
  UserCheck,
  FileSearch,
  Calculator,
  Scale,
  HandCoins,
  BookOpenCheck,
  FileCheck2,
];

export function HowItWorksPage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const page = content.pages.howItWorks;
  const pageUrl = `${brandConfig.siteUrl}${getLocalizedPath("howItWorks", locale)}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: content.navigation.nav.howItWorks, url: pageUrl },
        ]}
      />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[{ label: content.navigation.nav.howItWorks }]}
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        statusBadge={content.navigation.statusBadge}
      />

      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Mandatory Educational-Only Process Label */}
          <LuxuryReveal>
            <ComplianceNotice
              title={page.mandatoryLabel}
              body={page.mandatorySubnote}
              tone="navy"
              className="mb-12"
            />
          </LuxuryReveal>

          {/* Illustrated 7-Step Vertical Educational Timeline */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-6 top-6 hidden w-px bg-[#C9A227]/45 sm:block"
            />

            <ol className="space-y-6">
              {page.steps.map((item, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length]!;
                return (
                  <LuxuryReveal key={item.step} delay={idx * 0.04}>
                    <li className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-7">
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#C9A227] bg-[#081B33] text-[#E8D4A2] shadow-md">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="flex-1 rounded-2xl border border-[#C9A227]/30 bg-[#FFFFFF] p-6 shadow-[0_16px_40px_-24px_rgba(8,27,51,0.12)]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9A7414]">
                            {item.step}
                          </span>
                        </div>
                        <h2 className="mt-1.5 font-display text-xl font-semibold text-[#081B33] sm:text-2xl">
                          {item.title}
                        </h2>
                        <p className="mt-1.5 text-sm font-medium text-[#081B33]/85">
                          {item.summary}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  </LuxuryReveal>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
