import { AlertTriangle } from "lucide-react";
import { getDictionary } from "@/i18n";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import type { Locale } from "@/types";

export function LegalPageView({
  locale,
  kind,
}: {
  locale: Locale;
  kind: "privacy" | "terms";
}) {
  const dict = getDictionary(locale);
  const content =
    kind === "privacy" ? dict.pages.privacyPage : dict.pages.termsPage;
  const route = kind === "privacy" ? "privacy" : "terms";
  const currentLabel =
    kind === "privacy" ? dict.nav.privacy : dict.nav.terms;

  return (
    <>
      <InnerPageHero
        locale={locale}
        route={route}
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        currentLabel={currentLabel}
      />

      <section className="bg-[#FFFCF5] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Mandatory Pre-Launch Business & Legal Counsel Review Banner */}
          <div className="mb-10 flex items-start gap-3.5 rounded-3xl border border-[#855E13]/45 bg-[#F8F2E7] p-6 text-sm text-[#420F1D]">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#855E13]"
              aria-hidden="true"
            />
            <div>
              <div className="font-bold">{content.reviewBannerTitle}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5E5751] sm:text-sm">
                {content.reviewBannerBody}
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {content.sections.map((section) => (
              <div
                key={section.title}
                className="rounded-2xl border border-[#C49A45]/30 bg-[#FFFCF5] p-6"
              >
                <h2 className="font-serif text-xl font-semibold text-[#420F1D] sm:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#5E5751] sm:text-base">
                  {section.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
