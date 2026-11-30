import {
  CalendarClock,
  Compass,
  Eye,
  FileCheck,
  HeartHandshake,
  Shield,
  Sparkles,
} from "lucide-react";
import { getDictionary } from "@/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Locale } from "@/types";

const PILLAR_ICONS = [
  HeartHandshake,
  Eye,
  Shield,
  FileCheck,
  CalendarClock,
  Compass,
  Sparkles,
] as const;

const PILLAR_SPANS = [
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-12",
] as const;

export function WhyChooseSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.whyChoose;

  return (
    <section className="relative bg-[#FFFCF5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.heading}
          description={t.intro}
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {t.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length] ?? Shield;
            const spanClass = PILLAR_SPANS[idx % PILLAR_SPANS.length] ?? "lg:col-span-4";
            const isFullWidthBanner = idx === 6;

            return (
              <Reveal key={pillar.id} delay={idx * 0.04} className={spanClass}>
                <TiltCard
                  className={`h-full rounded-3xl border p-6 ${
                    idx === 0
                      ? "border-[#C49A45]/55 bg-gradient-to-br from-[#F8F2E7] to-[#FFFCF5]"
                      : isFullWidthBanner
                        ? "border-[#C49A45]/45 bg-gradient-to-r from-[#F8F2E7] via-[#FFFCF5] to-[#F8F2E7]"
                        : "border-[#C49A45]/30 bg-[#FFFCF5] hover:border-[#C49A45]/65"
                  }`}
                >
                  <div
                    className={`flex h-full flex-col justify-between gap-4 ${
                      isFullWidthBanner ? "lg:flex-row lg:items-center" : ""
                    }`}
                  >
                    <div className={isFullWidthBanner ? "max-w-3xl" : ""}>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C49A45]/45 bg-[#F8F2E7] text-[#420F1D]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-[#C49A45]/35 bg-[#FFFCF5] px-3 py-0.5 text-[11px] font-semibold text-[#855E13]">
                          {pillar.accentLabel}
                        </span>
                      </div>

                      <h3 className="mt-4 font-serif text-xl font-semibold text-[#420F1D]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5E5751]">
                        {pillar.description}
                      </p>
                    </div>

                    {isFullWidthBanner && (
                      <div className="hidden items-center gap-2 rounded-2xl border border-[#C49A45]/35 bg-[#FFFCF5] px-4 py-3 text-xs font-semibold text-[#420F1D] lg:flex">
                        <span className="h-2 w-2 rounded-full bg-[#126E47]" />
                        <span>English & தமிழ் Consultation</span>
                      </div>
                    )}
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
