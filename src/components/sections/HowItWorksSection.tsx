import { useEffect, useRef, useState } from "react";
import {
  Banknote,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileCheck2,
  Scale,
} from "lucide-react";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import {
  prefersReducedMotionNow,
  useReducedMotionPreference,
} from "@/hooks/useReducedMotionPreference";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/types";

const STEP_ICONS = [
  ClipboardList,
  Compass,
  CheckCircle2,
  Scale,
  FileCheck2,
  Banknote,
] as const;

export function HowItWorksSection({
  locale,
  showGuideCta = true,
}: {
  locale: Locale;
  showGuideCta?: boolean;
}) {
  const dict = getDictionary(locale);
  const t = dict.home.howItWorks;
  const prefersReducedMotion = useReducedMotionPreference();
  const [activeStep, setActiveStep] = useState(0);

  const listRef = useRef<HTMLDivElement | null>(null);
  const spineProgressRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Highlight whichever step crosses the middle of the viewport.
  useEffect(() => {
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = stepRefs.current.indexOf(entry.target as HTMLDivElement);
          if (index >= 0) setActiveStep(index);
        }
      },
      { rootMargin: "-52% 0px -47% 0px" },
    );

    for (const node of stepRefs.current) {
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  // Fill the timeline spine as the list scrolls past.
  useScrollFrame(() => {
    const list = listRef.current;
    const spine = spineProgressRef.current;
    // With reduced motion the spine simply stays full.
    if (!list || !spine || prefersReducedMotionNow()) return;
    const rect = list.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;
    const distance = Math.max(1, rect.height - window.innerHeight * 0.1);
    const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / distance));
    spine.style.transform = `scaleY(${progress})`;
  });

  const currentStepData = t.steps[activeStep] ?? t.steps[0];
  const ActiveIcon = STEP_ICONS[activeStep % STEP_ICONS.length] ?? ClipboardList;

  return (
    <section
      className="relative bg-[#FFFCF5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.heading}
            description={t.intro}
          />
          {showGuideCta && (
            <MagneticButton
              variant="gold"
              size="md"
              href={getLocalizedPath("howItWorks", locale)}
            >
              {t.viewFullGuide}
            </MagneticButton>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Interactive Visual Storytelling Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#C49A45]/45 bg-gradient-to-br from-[#F8F2E7] via-[#FFFCF5] to-[#F3E7CC]/60 p-6 shadow-[0_24px_54px_-24px_rgba(66,15,29,0.2)] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#C49A45]/45 bg-[#FFFCF5] px-3.5 py-1 text-xs font-bold text-[#420F1D]">
                  {currentStepData?.stepNumber} / 0{t.steps.length}
                </span>
                <div className="flex gap-1.5">
                  {t.steps.map((s, idx) => (
                    <button
                      key={s.stepNumber}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-label={s.title}
                      className={`h-2 cursor-pointer rounded-full transition-[width,background-color] ${
                        idx === activeStep
                          ? "w-6 bg-[#420F1D]"
                          : "w-2 bg-[#C49A45]/45 hover:bg-[#C49A45]"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Orbital Dial SVG */}
              <div className="relative mx-auto my-7 flex h-44 w-44 items-center justify-center">
                <svg
                  viewBox="0 0 180 180"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r="82"
                    stroke="#E7D1A2"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <circle
                    className="transition-[stroke-dashoffset] duration-500"
                    cx="90"
                    cy="90"
                    r="70"
                    stroke="#420F1D"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="440"
                    strokeDashoffset={440 - (440 * (activeStep + 1)) / Math.max(1, t.steps.length)}
                    transform="rotate(-90 90 90)"
                  />
                </svg>

                <div
                  key={activeStep}
                  className="anim-pop flex h-20 w-20 items-center justify-center rounded-2xl border border-[#C49A45]/50 bg-[#420F1D] text-[#E7D1A2] shadow-lg"
                >
                    <ActiveIcon className="h-9 w-9" aria-hidden="true" />
                </div>
              </div>

              {currentStepData && (
                  <div key={currentStepData.stepNumber} className="anim-fade-up text-center">
                    <h3 className="font-serif text-2xl font-semibold text-[#420F1D]">
                      {currentStepData.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5E5751]">
                      {currentStepData.description}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#126E47]/30 bg-[#126E47]/10 px-3.5 py-1 text-xs font-semibold text-[#126E47]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{currentStepData.highlight}</span>
                    </div>
                  </div>
              )}
            </div>
          </div>

          {/* Right Scrollable Timeline List */}
          <div ref={listRef} className="relative pl-7 sm:pl-9 lg:col-span-7">
            {/* Background & Scroll-Animated Spine */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-3 top-4 w-[2px] bg-[#E7D1A2]"
            >
              <div
                ref={spineProgressRef}
                className="h-full w-full origin-top bg-gradient-to-b from-[#420F1D] via-[#C49A45] to-[#126E47]"
              />
            </div>

            <div className="space-y-5">
              {t.steps.map((step, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length] ?? ClipboardList;
                const isActive = idx === activeStep;

                return (
                  <div
                    key={step.stepNumber}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveStep(idx)}
                    className={`relative cursor-pointer rounded-2xl border p-5 transition-colors duration-200 sm:p-6 ${
                      isActive
                        ? "border-[#420F1D] bg-[#F8F2E7] shadow-[0_14px_34px_-18px_rgba(66,15,29,0.24)]"
                        : "border-[#C49A45]/30 bg-[#FFFCF5] hover:border-[#C49A45]/75 hover:bg-[#F8F2E7]/45"
                    }`}
                  >
                    {/* Node dot on spine */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors sm:-left-[33px] ${
                        isActive
                          ? "border-[#420F1D] bg-[#420F1D]"
                          : "border-[#C49A45] bg-[#FFFCF5]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? "bg-[#E7D1A2]" : "bg-[#C49A45]"
                        }`}
                      />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#855E13]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {step.stepNumber}
                      </span>
                      <span className="rounded-full bg-[#FFFCF5] px-2.5 py-0.5 text-[11px] font-medium text-[#420F1D] ring-1 ring-[#C49A45]/35">
                        {step.highlight}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#420F1D]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E5751]">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
