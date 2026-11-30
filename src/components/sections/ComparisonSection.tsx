import { Info, Sparkles } from "lucide-react";
import { getDictionary } from "@/i18n";
import { formatINR } from "@/lib/calculator";
import { AnimatedNumber } from "@/components/motion/ScrollAndNumber";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/types";

export function ComparisonSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.comparison;

  return (
    <section className="relative border-y border-[#C49A45]/25 bg-[#F8F2E7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.heading}
          description={t.intro}
          badgeSlot={
            <span className="rounded-full border border-[#420F1D]/25 bg-[#FFFCF5] px-3 py-1 text-xs font-semibold text-[#420F1D]">
              {t.exampleBadge}
            </span>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Animated Horizontal Bar Comparison Card */}
          <div className="rounded-3xl border border-[#C49A45]/45 bg-[#FFFCF5] p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="space-y-7">
              {/* Bar 1: Existing Loan Settlement */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#5E5751]">
                    {t.existingLabel}
                  </span>
                  <AnimatedNumber
                    value={80000}
                    formatter={(v) => formatINR(v)}
                    className="font-serif text-2xl font-bold tabular-nums text-[#201C1A]"
                  />
                </div>
                <div className="mt-2.5 h-6 w-full overflow-hidden rounded-full bg-[#F8F2E7] p-1 ring-1 ring-[#C49A45]/30">
                  <Reveal variant="grow" delay={0} className="w-[66.6%] h-full rounded-full bg-[#420F1D]" />
                </div>
              </div>

              {/* Bar 2: Estimated New Eligible Loan */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#420F1D]">
                    {t.newLoanLabel}
                  </span>
                  <AnimatedNumber
                    value={120000}
                    formatter={(v) => formatINR(v)}
                    className="font-serif text-2xl font-bold tabular-nums text-[#420F1D]"
                  />
                </div>
                <div className="mt-2.5 h-6 w-full overflow-hidden rounded-full bg-[#F8F2E7] p-1 ring-1 ring-[#C49A45]/30">
                  <Reveal variant="grow" delay={0.12} className="w-full h-full rounded-full bg-gradient-to-r from-[#420F1D] via-[#855E13] to-[#C49A45]" />
                </div>
              </div>

              {/* Highlight Bar 3: Illustrative Additional Cash Before Charges */}
              <div className="rounded-2xl border border-[#126E47]/30 bg-[#F4FBF7] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#126E47]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    {t.additionalBeforeChargesLabel}
                  </span>
                  <AnimatedNumber
                    value={40000}
                    formatter={(v) => formatINR(v)}
                    className="font-serif text-3xl font-bold tabular-nums text-[#126E47]"
                  />
                </div>
                <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-[#E6F4EC]">
                  <Reveal variant="grow" delay={0.24} className="w-[33.4%] h-full rounded-full bg-[#126E47]" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Breakdown & Honest Disclosure Card */}
          <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-[#C49A45]/45 bg-[#FFFCF5] p-6 shadow-sm sm:p-8">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#420F1D]">
                {t.breakdownTitle}
              </h3>

              <ul className="mt-5 space-y-4">
                {t.breakdownPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#201C1A]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C49A45]/50 bg-[#F8F2E7] text-xs font-bold text-[#420F1D]">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#C49A45]/40 bg-[#F8F2E7] p-4 text-xs leading-relaxed text-[#5E5751]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#855E13]" aria-hidden="true" />
              <span>{t.disclaimer}</span>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
