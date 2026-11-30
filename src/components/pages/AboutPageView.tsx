import { AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { Locale } from "@/types";

export function AboutPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.pages.about;

  return (
    <>
      <InnerPageHero
        locale={locale}
        route="about"
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        currentLabel={dict.nav.about}
        extraSlot={
          <MagneticButton
            variant="burgundy"
            size="md"
            href={getLocalizedPath("services", locale)}
          >
            {dict.home.services.exploreAll}
          </MagneticButton>
        }
      />

      {/* Mission & Purpose */}
      <section className="bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl font-semibold text-[#420F1D]">
                {t.missionTitle}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5E5751]">
                {t.missionParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* What We Are NOT Clarity Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#420F1D]/25 bg-[#F8F2E7] p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#420F1D]">
                  <ShieldAlert className="h-5 w-5 text-[#855E13]" aria-hidden="true" />
                  <span>{t.whatWeAreNotTitle}</span>
                </div>
                <p className="mt-2.5 text-sm text-[#5E5751]">{t.whatWeAreNotBody}</p>
                <ul className="mt-4 space-y-3">
                  {t.whatWeAreNotPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-[#C49A45]/30 bg-[#FFFCF5] p-3 text-xs leading-relaxed text-[#201C1A] sm:text-sm"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#420F1D]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* What VK GOLD Specializes In */}
          <div className="mt-16">
            <h2 className="font-serif text-3xl font-semibold text-[#420F1D]">
              {t.whatWeDoTitle}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.whatWeDoCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-3xl border border-[#C49A45]/35 bg-[#F8F2E7]/65 p-6 shadow-xs"
                >
                  <h3 className="font-serif text-xl font-semibold text-[#420F1D]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E5751]">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Guiding Principles */}
          <div className="mt-16 rounded-3xl border border-[#C49A45]/40 bg-[#F8F2E7] p-6 sm:p-10">
            <h2 className="font-serif text-3xl font-semibold text-[#420F1D]">
              {t.valuesTitle}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.values.map((val) => (
                <div
                  key={val.title}
                  className="rounded-2xl border border-[#C49A45]/35 bg-[#FFFCF5] p-5"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#420F1D]">
                    <CheckCircle2 className="h-4 w-4 text-[#126E47]" aria-hidden="true" />
                    <span>{val.title}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5E5751] sm:text-sm">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} />
    </>
  );
}
