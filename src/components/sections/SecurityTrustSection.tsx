import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { getDictionary } from "@/i18n";
import { AmbientBackground } from "@/components/backgrounds/AmbientBackground";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/types";

export function SecurityTrustSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.security;

  return (
    <section className="relative overflow-hidden border-y border-[#C49A45]/25 bg-[#F8F2E7] py-16 sm:py-20 lg:py-24">
      <AmbientBackground variant="vault" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Animated Vault & Shield Visual Composition */}
          <div className="lg:col-span-5">
            <Reveal>
            <div className="relative mx-auto flex max-w-md flex-col items-center rounded-[2rem] border border-[#C49A45]/50 bg-[#FFFCF5] p-8 text-center shadow-[0_26px_60px_-24px_rgba(66,15,29,0.22)]">
              <span className="rounded-full border border-[#C49A45]/45 bg-[#F8F2E7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#855E13]">
                {t.vaultBadge}
              </span>

              {/* Custom Multi-Ring Vault Shield SVG */}
              <div className="relative my-7 flex h-52 w-52 items-center justify-center">
                <svg
                  viewBox="0 0 220 220"
                  className="animate-spin-slow absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="102"
                    stroke="#C49A45"
                    strokeWidth="1"
                    strokeDasharray="4 7"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="82"
                    stroke="#420F1D"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                </svg>

                <svg
                  viewBox="0 0 220 220"
                  className="animate-spin-slow-reverse absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="64"
                    stroke="#C49A45"
                    strokeWidth="1.4"
                    strokeDasharray="16 8"
                  />
                </svg>

                <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#C49A45]/60 bg-gradient-to-br from-[#420F1D] to-[#300B15] text-[#E7D1A2] shadow-xl">
                  <ShieldCheck className="h-11 w-11" aria-hidden="true" />
                </div>

                {/* Floating miniature lock node */}
                <div className="animate-float-slow absolute right-3 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[#C49A45]/50 bg-[#FFFCF5] text-[#420F1D] shadow-md">
                  <Lock className="h-4 w-4 text-[#855E13]" aria-hidden="true" />
                </div>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#420F1D]">
                {t.vaultCenterTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5E5751]">
                {t.vaultCenterSubtitle}
              </p>
            </div>
            </Reveal>
          </div>

          {/* Right Security Pillars */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={t.eyebrow}
              title={t.heading}
              description={t.intro}
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {t.pillars.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#C49A45]/35 bg-[#FFFCF5] p-5 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#126E47]"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-bold text-[#420F1D]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5E5751]">
                    {pillar.description}
                  </p>
                </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#420F1D]/20 bg-[#FFFCF5] p-4 text-xs leading-relaxed text-[#420F1D]">
              {t.clarityNote}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
