import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { LuxuryReveal } from "@/components/ui/MotionPrimitives";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

export function LegalPolicyPage({
  locale,
  kind,
}: {
  locale: Locale;
  kind: "privacy" | "terms";
}) {
  const content = getContent(locale);
  const page = kind === "privacy" ? content.pages.privacy : content.pages.terms;
  const route = kind === "privacy" ? "privacy" : "terms";
  const label = kind === "privacy" ? content.navigation.nav.privacy : content.navigation.nav.terms;
  const pageUrl = `${brandConfig.siteUrl}${getLocalizedPath(route, locale)}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: label, url: pageUrl },
        ]}
      />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[{ label }]}
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        statusBadge={content.navigation.statusBadge}
      />

      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-2xl border border-[#C9A227]/35 bg-[#FFFFFF] px-5 py-3.5 text-xs font-semibold tracking-wide text-[#081B33]">
            {page.effectiveNote}
          </div>

          <div className="space-y-6">
            {page.sections.map((section) => (
              <LuxuryReveal key={section.title}>
                <article className="rounded-2xl border border-[#C9A227]/30 bg-[#FFFFFF] p-6 shadow-xs sm:p-8">
                  <h2 className="font-display text-xl font-semibold text-[#081B33] sm:text-2xl">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {section.body.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function DisclaimerPage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const page = content.pages.disclaimer;
  const pageUrl = `${brandConfig.siteUrl}${getLocalizedPath("disclaimer", locale)}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: content.navigation.nav.disclaimer, url: pageUrl },
        ]}
      />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[{ label: content.navigation.nav.disclaimer }]}
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        statusBadge={content.navigation.statusBadge}
      />

      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <LuxuryReveal>
            <div className="rounded-3xl border-2 border-[#C9A227]/60 bg-[#081B33] p-7 text-[#FFFFFF] shadow-[0_24px_60px_-24px_rgba(8,27,51,0.45)] sm:p-10">
              <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C9A227]">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                <span>{page.heroTitle}</span>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#FAF8F3] sm:text-lg">
                {page.exactNoticeParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? "font-semibold text-[#E8D4A2]" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </LuxuryReveal>

          <LuxuryReveal delay={0.08}>
            <div className="mt-8 rounded-3xl border border-[#C9A227]/30 bg-[#FFFFFF] p-7 shadow-xs sm:p-9">
              <h2 className="font-display text-2xl font-semibold text-[#081B33]">
                {page.clarificationsTitle}
              </h2>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                {page.clarifications.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[#C9A227]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </LuxuryReveal>
        </div>
      </section>
    </>
  );
}
