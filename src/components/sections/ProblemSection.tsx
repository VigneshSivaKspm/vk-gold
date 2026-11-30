import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { AlertCircle, ArrowRight, Layers } from "lucide-react";
import { getDictionary } from "@/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/types";

export function ProblemSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.problem;
  const [selectedId, setSelectedId] = useState<string>(t.items[0]?.id ?? "high-interest");

  const activeItem =
    t.items.find((item) => item.id === selectedId) ?? t.items[0];

  return (
    <section className="relative bg-[#FFFCF5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.heading}
          description={t.intro}
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Situation Selector List */}
          <div className="space-y-3 lg:col-span-6">
            {t.items.map((item, idx) => {
              const isSelected = item.id === activeItem?.id;
              return (
                <Reveal key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-colors duration-200 sm:p-5 ${
                    isSelected
                      ? "border-[#420F1D] bg-[#F8F2E7] shadow-[0_12px_30px_-18px_rgba(66,15,29,0.28)]"
                      : "border-[#C49A45]/30 bg-[#FFFCF5] hover:border-[#C49A45]/70 hover:bg-[#F8F2E7]/50"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                        isSelected
                          ? "bg-[#420F1D] text-[#E7D1A2]"
                          : "border border-[#C49A45]/45 bg-[#F8F2E7] text-[#420F1D]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <div className="text-base font-semibold text-[#420F1D]">
                        {item.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#5E5751]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? "translate-x-0.5 text-[#420F1D]"
                        : "text-[#855E13] opacity-60 group-hover:translate-x-0.5 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                </button>
                </Reveal>
              );
            })}
          </div>

          {/* Right Dynamic Diagnostic Card */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            {activeItem && (
                <div
                  key={activeItem.id}
                  className="anim-fade-up rounded-3xl border border-[#C49A45]/45 bg-gradient-to-br from-[#F8F2E7] to-[#FFFCF5] p-6 shadow-[0_24px_50px_-24px_rgba(66,15,29,0.2)] sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C49A45]/25 pb-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#855E13]">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      {t.diagnosticLabel}
                    </span>
                    <span className="rounded-full border border-[#420F1D]/20 bg-[#420F1D]/8 px-3 py-1 text-xs font-semibold text-[#420F1D]">
                      {activeItem.impactTag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#420F1D]">
                    {activeItem.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#201C1A] sm:text-base">
                    {activeItem.detail}
                  </p>

                  {/* Calm Editorial Comparison Diagram */}
                  <div className="mt-6 rounded-2xl border border-[#C49A45]/30 bg-[#FFFCF5] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#420F1D]">
                      <AlertCircle className="h-4 w-4 text-[#855E13]" aria-hidden="true" />
                      <span>{t.impactLabel}</span>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      <div className="flex items-center gap-3">
                        <span className="w-24 shrink-0 text-[11px] font-medium text-[#5E5751]">
                          {locale === "ta" ? "பழைய நிலை" : "Unreviewed"}
                        </span>
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#F8F2E7]">
                          <div className="h-full w-4/5 rounded-full bg-[#420F1D]/70" />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="w-24 shrink-0 text-[11px] font-medium text-[#126E47]">
                          VK GOLD
                        </span>
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#F8F2E7]">
                          <div className="h-full w-2/5 rounded-full bg-[#126E47]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
