import { useState } from "react";
import { ArrowRight, Banknote, Coins, FileSignature, RefreshCw, Scale } from "lucide-react";
import { getDictionary } from "@/i18n";
import { AmbientBackground } from "@/components/backgrounds/AmbientBackground";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/types";

const STAGE_ICONS = [Coins, FileSignature, Scale, RefreshCw, Banknote] as const;

export function SolutionSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.solution;
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeStage = t.stages[activeStageIdx] ?? t.stages[0];

  return (
    <section
      className="relative overflow-hidden border-y border-[#D5930F]/25 bg-[#F8F2E7] py-16 sm:py-20 lg:py-24"
    >
      <AmbientBackground variant="contour" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.heading}
          description={t.intro}
          align="center"
        />

        {/* Animated 5-Stage Connected Flow */}
        <div className="relative mt-12">
          {/* Desktop horizontal connecting track */}
          <div
            aria-hidden="true"
            className="absolute left-12 right-12 top-11 hidden h-[2px] bg-[#F9E29A] lg:block"
          >
            <Reveal
              variant="grow"
              className="h-full w-full bg-gradient-to-r from-[#7F5305] via-[#D5930F] to-[#126E47]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.stages.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx % STAGE_ICONS.length] ?? Coins;
              const isActive = idx === activeStageIdx;

              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  aria-pressed={isActive}
                  className={`group relative flex cursor-pointer flex-col items-start rounded-2xl border p-5 text-left transition-colors duration-200 ${
                    isActive
                      ? "border-[#7F5305] bg-[#FFFCF5] shadow-[0_20px_40px_-20px_rgba(74,47,4,0.28)]"
                      : "border-[#D5930F]/35 bg-[#FFFCF5]/80 hover:border-[#D5930F] hover:bg-[#FFFCF5]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? "border-[#7F5305] bg-[#7F5305] text-[#F9E29A]"
                          : "border-[#D5930F]/45 bg-[#F8F2E7] text-[#4A2F04] group-hover:bg-[#7F5305] group-hover:text-[#F9E29A]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-lg font-bold text-[#8B5A03]">
                      {stage.step}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#4A2F04]">
                    {stage.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#5E5751]">
                    {stage.plainTakeaway}
                  </p>

                  {idx < t.stages.length - 1 && (
                    <ArrowRight
                      className="mt-3 h-4 w-4 text-[#8B5A03] lg:hidden"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Plain-language focused stage drawer */}
        {activeStage && (
          <div
            key={activeStage.step}
            className="anim-fade-up mx-auto mt-8 max-w-4xl rounded-2xl border border-[#D5930F]/45 bg-[#FFFCF5] p-6 shadow-sm sm:p-7"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#8B5A03]">
                  {activeStage.step} · {activeStage.shortLabel}
                </div>
                <h3 className="mt-1 text-2xl font-semibold text-[#4A2F04]">
                  {activeStage.title}
                </h3>
              </div>
              <span className="self-start rounded-full border border-[#126E47]/30 bg-[#126E47]/10 px-3.5 py-1 text-xs font-semibold text-[#126E47] sm:self-center">
                {activeStage.plainTakeaway}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#201C1A] sm:text-base">
              {activeStage.description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
