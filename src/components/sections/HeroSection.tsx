import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowDown, ArrowUpRight, Lock, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { AmbientBackground } from "@/components/backgrounds/AmbientBackground";
import { useConsultationModal } from "@/components/providers/AppProviders";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { Locale } from "@/types";

export function HeroSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.hero;
  const { openModal } = useConsultationModal();

  return (
    <section
      className="relative overflow-hidden bg-[#FFFCF5] pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <AmbientBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div style={{ "--stagger": 0 } as CSSProperties} className="hero-in inline-flex items-center gap-2 rounded-full border border-[#C49A45]/50 bg-[#F8F2E7] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#420F1D]">
              <Sparkles className="h-3.5 w-3.5 text-[#855E13]" aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </div>

            <h1
              style={{ "--stagger": 1 } as CSSProperties}
              className="hero-in mt-5 font-serif text-4xl font-semibold tracking-tight text-[#420F1D] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]"
            >
              {t.headline}
            </h1>

            <p
              style={{ "--stagger": 2 } as CSSProperties}
              className="hero-in mt-4 text-lg font-semibold tracking-wide text-[#855E13] sm:text-xl"
            >
              {t.supportingHeadline}
            </p>

            {/* Dual-language cultural anchor strip */}
            <div
              style={{ "--stagger": 3 } as CSSProperties}
              className="hero-in mt-4 inline-block rounded-xl border border-[#C49A45]/35 bg-[#F8F2E7]/85 px-4 py-2 text-sm font-medium text-[#420F1D]"
            >
              {t.secondaryBrandLine}
            </div>

            <p
              style={{ "--stagger": 4 } as CSSProperties}
              className="hero-in mt-5 max-w-xl text-base leading-relaxed text-[#5E5751] sm:text-lg"
            >
              {t.description}
            </p>

            <div
              style={{ "--stagger": 5 } as CSSProperties}
              className="hero-in mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <MagneticButton
                variant="burgundy"
                size="lg"
                href={`${getLocalizedPath("home", locale)}#calculator`}
              >
                {t.primaryCta}
              </MagneticButton>

              <MagneticButton
                variant="gold"
                size="lg"
                withArrow={false}
                onClick={() => openModal({ preselectedService: "general_consultation" })}
              >
                {t.secondaryCta}
              </MagneticButton>
            </div>

            {/* Five-stage journey pill ribbon */}
            <div style={{ "--stagger": 6 } as CSSProperties} className="hero-in mt-9 border-t border-[#C49A45]/30 pt-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5E5751]">
                {t.artwork.journeySteps.map((step, index) => (
                  <span key={step} className="inline-flex items-center gap-1.5">
                    <span className="rounded-full border border-[#C49A45]/40 bg-[#F8F2E7] px-2.5 py-1 text-[#420F1D]">
                      {step}
                    </span>
                    {index < t.artwork.journeySteps.length - 1 && (
                      <span aria-hidden="true" className="text-[#855E13]">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Bespoke Animated Financial Redemption Flow Illustration */}
          <div className="lg:col-span-6">
            <div
              style={{ "--stagger": 7 } as CSSProperties}
              className="hero-in relative mx-auto max-w-xl rounded-[2rem] border border-[#C49A45]/40 bg-gradient-to-br from-[#FFFCF5] via-[#FBF6EC] to-[#F8F2E7] p-6 shadow-[0_28px_70px_-24px_rgba(66,15,29,0.2)] sm:p-8"
            >
              {/* Rotating circular geometric accents */}
              <svg
                viewBox="0 0 360 360"
                className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 opacity-25"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="180" cy="180" r="150" stroke="#C49A45" strokeWidth="1" strokeDasharray="5 8" />
                <circle cx="180" cy="180" r="105" stroke="#420F1D" strokeWidth="0.7" />
              </svg>

              {/* Card 1: Existing Pledged Gold */}
              <div
                className="hero-float relative z-10 rounded-2xl border border-[#C49A45]/45 bg-[#FFFCF5] p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C49A45]/50 bg-[#F8F2E7] text-[#420F1D]">
                      <Lock className="h-5 w-5 text-[#855E13]" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#420F1D]">
                        {t.artwork.pledgedTitle}
                      </div>
                      <div className="mt-0.5 text-xs text-[#5E5751]">
                        {t.artwork.pledgedSubtitle}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#C49A45]/40 bg-[#F8F2E7] px-2.5 py-1 text-[11px] font-semibold text-[#855E13]">
                    01
                  </span>
                </div>
              </div>

              {/* Animated Curved Connecting SVG Trajectory */}
              <div className="relative z-10 my-3 flex items-center justify-center">
                <svg
                  viewBox="0 0 320 68"
                  className="h-16 w-full max-w-xs"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M40 8 C 90 56, 230 12, 280 58"
                    stroke="#E7D1A2"
                    strokeWidth="2.5"
                    strokeDasharray="5 5"
                  />
                  <path
                    className="hero-draw"
                    pathLength={1}
                    d="M40 8 C 90 56, 230 12, 280 58"
                    stroke="#855E13"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="40" cy="8" r="5" fill="#420F1D" />
                  <circle cx="280" cy="58" r="5" fill="#126E47" />
                </svg>
                <span className="absolute rounded-full border border-[#C49A45]/50 bg-[#FFFCF5] px-3.5 py-1 text-xs font-semibold text-[#420F1D] shadow-sm">
                  {t.artwork.flowLabel}
                </span>
              </div>

              {/* Card 2: Re-Pledge & Revaluation Opportunity */}
              <div
                className="hero-float-down relative z-10 rounded-2xl border border-[#126E47]/30 bg-[#FFFCF5] p-5 shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#126E47]/12 text-[#126E47]">
                      <TrendingUp className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#420F1D]">
                        {t.artwork.revaluationTitle}
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#126E47]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#126E47]">
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        {t.artwork.revaluationBadge}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#420F1D] px-2.5 py-1 text-[11px] font-semibold text-[#E7D1A2]">
                    05
                  </span>
                </div>

                {/* Security Shield Sub-strip */}
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#C49A45]/30 bg-[#F8F2E7] px-3.5 py-2.5">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#420F1D]" aria-hidden="true" />
                  <div className="text-xs">
                    <span className="font-semibold text-[#420F1D]">
                      {t.artwork.shieldLabel}:{" "}
                    </span>
                    <span className="text-[#5E5751]">{t.artwork.shieldNote}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Subtle Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <Link
            to={`${getLocalizedPath("home", locale)}#trust-strip`}
            className="group inline-flex items-center gap-2 rounded-full border border-[#C49A45]/40 bg-[#F8F2E7]/85 px-4 py-2 text-xs font-medium text-[#420F1D] transition-colors hover:bg-[#F8F2E7]"
          >
            <span>{t.scrollPrompt}</span>
            <span className="hero-bob">
              <ArrowDown className="h-3.5 w-3.5 text-[#855E13]" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
