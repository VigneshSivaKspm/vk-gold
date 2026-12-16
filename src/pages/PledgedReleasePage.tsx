import { CheckCircle2, ArrowLeftRight } from "lucide-react";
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
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

export function PledgedReleasePage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const page = content.pages.pledgedRelease;
  const pageUrl = `${brandConfig.siteUrl}${getLocalizedPath("pledgedRelease", locale)}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: content.navigation.nav.pledgedRelease, url: pageUrl },
        ]}
      />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[{ label: content.navigation.nav.pledgedRelease }]}
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        statusBadge={content.navigation.statusBadge}
      />

      {/* Contrast Panel: Redemption vs Permanent Sale */}
      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <LuxuryReveal className="lg:col-span-5">
              <LuxuryImage
                src="/images/pledged-gold-case.jpg"
                alt={page.imageAlt}
                aspectClass="aspect-[4/3]"
              />
            </LuxuryReveal>

            <LuxuryReveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-3xl border border-[#C9A227]/35 bg-[#FFFFFF] p-6 shadow-[0_20px_48px_-24px_rgba(8,27,51,0.14)] sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7414]">
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                  <span>{page.distinction.title}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {page.distinction.subtitle}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-[#C9A227]/35 bg-[#081B33] p-5 text-[#FFFFFF]">
                    <span className="inline-block rounded-full border border-[#C9A227]/50 bg-[#0E2747] px-3 py-0.5 text-[11px] font-semibold text-[#E8D4A2]">
                      {page.distinction.redeemTag}
                    </span>
                    <h2 className="mt-3 font-display text-lg font-semibold">
                      {page.distinction.redeemTitle}
                    </h2>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#E8D4A2]/90 sm:text-[13px]">
                      {page.distinction.redeemPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A227]"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#C9A227]/35 bg-[#FAF8F3] p-5 text-[#081B33]">
                    <span className="inline-block rounded-full border border-[#081B33]/25 bg-[#FFFFFF] px-3 py-0.5 text-[11px] font-semibold text-[#081B33]">
                      {page.distinction.sellTag}
                    </span>
                    <h2 className="mt-3 font-display text-lg font-semibold">
                      {page.distinction.sellTitle}
                    </h2>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                      {page.distinction.sellPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A7414]"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </LuxuryReveal>
          </div>
        </div>
      </section>

      {/* 11 Educational Topics on Pledged Gold */}
      <section className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LuxuryStaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {page.topics.map((topic, idx) => (
              <LuxuryStaggerItem
                key={topic.number}
                className={idx === 10 ? "md:col-span-2" : undefined}
              >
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
