import { getConsultationCtaLabel } from "@/config/brand";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { AmbientBackground } from "@/components/backgrounds/AmbientBackground";
import { useConsultationModal } from "@/components/providers/AppProviders";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/types";

export function FinalCtaSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.finalCta;
  const { openModal } = useConsultationModal();
  const ctaLabel = getConsultationCtaLabel(locale);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#420F1D] via-[#3A0D19] to-[#300B15] py-16 text-[#FFFCF5] sm:py-20 lg:py-24">
      <AmbientBackground variant="burgundy" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.heading}
          description={t.description}
          align="center"
          theme="burgundy"
        />

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticButton
            variant="ivory"
            size="lg"
            onClick={() => openModal({ preselectedService: "general_consultation" })}
          >
            {ctaLabel}
          </MagneticButton>

          <MagneticButton
            variant="ghost"
            size="lg"
            href={getLocalizedPath("calculator", locale)}
            className="border border-[#E7D1A2]/45 text-[#FFFCF5] hover:bg-[#300B15]"
          >
            {dict.nav.calculator}
          </MagneticButton>
        </div>

        <p className="mx-auto mt-7 max-w-2xl text-xs leading-relaxed text-[#E7D1A2]/85">
          {t.disclosure}
        </p>
      </div>
    </section>
  );
}
