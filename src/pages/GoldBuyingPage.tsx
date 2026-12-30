import { brandConfig } from "@/config/brand";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { ComplianceNotice } from "@/components/ui/ComplianceNotice";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import {
  LuxuryReveal,
  LuxuryStaggerGroup,
  LuxuryStaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

export function GoldBuyingPage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const page = content.pages.goldBuying;
  const pageUrl = `${brandConfig.siteUrl}${getLocalizedPath("goldBuying", locale)}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: content.navigation.nav.goldBuying, url: pageUrl },
        ]}
      />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[{ label: content.navigation.nav.goldBuying }]}
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        statusBadge={content.navigation.statusBadge}
      />

      {/* Visual Purity Comparison Section */}
      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <LuxuryReveal className="lg:col-span-7">
              <SectionHeader
                eyebrow={page.purityComparison.eyebrow}
                title={page.purityComparison.title}
                subtitle={page.purityComparison.subtitle}
              />

              <div className="mt-8 space-y-5">
                {page.purityComparison.grades.map((grade) => (
                  <div
                    key={grade.karat}
                    className="rounded-2xl border border-[#C9A227]/35 bg-[#FFFFFF] p-6 shadow-[0_14px_34px_-22px_rgba(8,27,51,0.14)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-[#081B33]">
                          {grade.karat}
                        </h3>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                          BIS {grade.fineness} · {grade.hallmarkCode}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-bold text-[#081B33]">
                          {grade.pureGoldPercent}%
                        </span>
                        <span className="block text-[11px] text-[#4B5563]">
                          +{grade.alloyPercent}% alloy
                        </span>
                      </div>
                    </div>

                    {/* Visual Dual Bar: Pure Gold vs Alloy */}
                    <div
                      className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-[#081B33]/12"
                      aria-hidden="true"
                    >
                      <div
                        className="h-full bg-[#C9A227]"
                        style={{ width: `${grade.pureGoldPercent}%` }}
                      />
                    </div>

                    <p className="mt-3 text-sm font-medium text-[#081B33]">
                      {grade.summary}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                      {grade.typicalUse}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#4B5563]">
                {page.purityComparison.disclaimerNote}
              </p>
            </LuxuryReveal>

            <LuxuryReveal delay={0.1} className="lg:col-span-5">
              <LuxuryImage
                src="/images/gold-purity-bangles.jpg"
                alt={page.imageAlt}
                aspectClass="aspect-[4/3]"
              />
            </LuxuryReveal>
          </div>
        </div>
      </section>

      {/* 12 Comprehensive Gold Valuation Topics */}
      <section className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LuxuryStaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {page.topics.map((topic) => (
              <LuxuryStaggerItem key={topic.number}>
                <article className="flex h-full flex-col rounded-2xl border border-[#C9A227]/30 bg-[#FAF8F3] p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#081B33] font-display text-xs font-bold text-[#E8D4A2]">
                      {topic.number}
                    </span>
                    <h2 className="font-display text-xl font-semibold text-[#081B33]">
                      {topic.title}
                    </h2>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
                    {topic.body}
                  </p>
                </article>
              </LuxuryStaggerItem>
            ))}
          </LuxuryStaggerGroup>

          <LuxuryReveal delay={0.08} className="mt-10">
            <ComplianceNotice
              title={page.noticeBannerTitle}
              body={page.noticeBannerBody}
              tone="navy"
            />
          </LuxuryReveal>
        </div>
      </section>
    </>
  );
}
