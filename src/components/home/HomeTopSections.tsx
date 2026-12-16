import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { Link } from "react-router";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import {
  LuxuryReveal,
  LuxuryStaggerGroup,
  LuxuryStaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

export function HomeHero({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const hero = content.home.hero;

  return (
    <section className="relative overflow-hidden bg-[#081B33] pb-16 pt-10 text-[#FFFFFF] sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#C9A227]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#C9A227]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <StatusBadge
              label={hero.statusBadge}
              tone="on-navy"
              className="mb-6"
            />

            <h1 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E8D4A2]/90 sm:text-lg">
              {hero.supportingText}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to={getLocalizedPath("goldBuying", locale)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A227] px-6 py-3.5 text-sm font-semibold text-[#081B33] shadow-[0_14px_30px_-10px_rgba(201,162,39,0.5)] transition-all hover:bg-[#E8D4A2]"
              >
                <span>{hero.primaryButton}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to={getLocalizedPath("howItWorks", locale)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E8D4A2]/50 bg-[#0E2747]/70 px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:border-[#C9A227] hover:bg-[#0E2747]"
              >
                <span>{hero.secondaryButton}</span>
              </Link>
            </div>
          </div>

          {/* Luxury South Indian Jewellery Visual Showcase */}
          <div className="lg:col-span-6">
            <div className="relative">
              <LuxuryImage
                src="/images/hero-south-indian-gold.jpg"
                alt={hero.imageAlt}
                aspectClass="aspect-[16/10]"
                eager
              />

              {/* Subtle Editorial Summary Placard */}
              <div className="mt-4 rounded-2xl border border-[#C9A227]/40 bg-[#0E2747]/95 p-5 shadow-xl sm:mx-4 sm:-mt-10 sm:relative sm:z-10">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A227]">
                      {hero.captionEyebrow}
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-[#FFFFFF]">
                      {hero.captionTitle}
                    </p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#C9A227]/25 pt-3 sm:grid-cols-3">
                  {hero.captionPoints.map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-2 text-xs font-medium text-[#E8D4A2]"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#C9A227]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeIntroSection({ locale }: { locale: Locale }) {
  const intro = getContent(locale).home.introduction;

  return (
    <section className="bg-[#FAF8F3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <LuxuryReveal className="lg:col-span-5">
            <LuxuryImage
              src="/images/tamil-heritage-gold.jpg"
              alt={intro.imageAlt}
              aspectClass="aspect-[4/3]"
            />
          </LuxuryReveal>

          <LuxuryReveal delay={0.08} className="lg:col-span-7">
            <SectionHeader eyebrow={intro.eyebrow} title={intro.title} />

            <p className="mt-5 text-base font-medium leading-relaxed text-[#081B33] sm:text-lg">
              {intro.lead}
            </p>

            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              {intro.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {intro.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#C9A227]/30 bg-[#FFFFFF] px-4 py-3.5 shadow-xs"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9A7414]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#081B33]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}

export function HomeValueSection({ locale }: { locale: Locale }) {
  const section = getContent(locale).home.understandingGoldValue;

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <LuxuryReveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow={section.eyebrow}
              title={section.title}
              subtitle={section.subtitle}
            />
          </LuxuryReveal>

          <LuxuryStaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {section.pillars.map((pillar) => (
              <LuxuryStaggerItem key={pillar.code}>
                <article className="flex h-full flex-col rounded-2xl border border-[#C9A227]/28 bg-[#FAF8F3] p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-[#9A7414]">
                      {pillar.code}
                    </span>
                    <span className="h-px flex-1 bg-[#C9A227]/35 ml-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#081B33]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {pillar.description}
                  </p>
                </article>
              </LuxuryStaggerItem>
            ))}
          </LuxuryStaggerGroup>
        </div>
      </div>
    </section>
  );
}

export function HomeOldGoldSection({ locale }: { locale: Locale }) {
  const section = getContent(locale).home.oldGoldSelling;

  return (
    <section className="bg-[#FAF8F3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#C9A227]/30 bg-[#FFFFFF] p-6 shadow-[0_24px_56px_-28px_rgba(8,27,51,0.14)] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <LuxuryReveal className="lg:col-span-7">
              <SectionHeader
                eyebrow={section.eyebrow}
                title={section.title}
                subtitle={section.lead}
              />

              <div className="mt-8 divide-y divide-[#C9A227]/25 border-y border-[#C9A227]/25">
                {section.points.map((point, index) => (
                  <div
                    key={point.title}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <div className="text-xs font-semibold uppercase tracking-widest text-[#9A7414] sm:col-span-4 sm:pt-0.5">
                      0{index + 1} · {point.title}
                    </div>
                    <p className="text-sm leading-relaxed text-[#4B5563] sm:col-span-8">
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  to={getLocalizedPath("goldBuying", locale)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#081B33] px-6 py-3 text-sm font-semibold text-[#E8D4A2] transition-colors hover:bg-[#0E2747] hover:text-[#FFFFFF]"
                >
                  <span>{section.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </LuxuryReveal>

            <LuxuryReveal delay={0.1} className="lg:col-span-5">
              <LuxuryImage
                src="/images/gold-valuation-weights.jpg"
                alt={section.imageAlt}
                aspectClass="aspect-[4/3]"
              />
            </LuxuryReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePledgedSection({ locale }: { locale: Locale }) {
  const section = getContent(locale).home.pledgedGoldRelease;

  return (
    <section className="bg-[#081B33] py-16 text-[#FFFFFF] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <LuxuryReveal className="lg:col-span-5">
            <LuxuryImage
              src="/images/pledged-gold-case.jpg"
              alt={section.imageAlt}
              aspectClass="aspect-[4/3]"
            />
          </LuxuryReveal>

          <LuxuryReveal delay={0.08} className="lg:col-span-7">
            <SectionHeader
              eyebrow={section.eyebrow}
              title={section.title}
              subtitle={section.lead}
              tone="on-navy"
            />

            <ul className="mt-6 space-y-3">
              {section.stepsPreview.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#E8D4A2]/90"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#C9A227]/60 text-[11px] font-bold text-[#C9A227]">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <Link
                to={getLocalizedPath("pledgedRelease", locale)}
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A227] px-6 py-3 text-sm font-semibold text-[#081B33] transition-colors hover:bg-[#E8D4A2]"
              >
                <span>{section.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </LuxuryReveal>
        </div>

        {/* Contrast Distinction Folio */}
        <LuxuryReveal delay={0.12} className="mt-12">
          <div className="rounded-2xl border border-[#C9A227]/35 bg-[#0E2747] p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A227]">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>{section.distinctionTitle}</span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[#C9A227]/25 bg-[#081B33]/75 p-5">
                <h3 className="font-display text-lg font-semibold text-[#FFFFFF]">
                  {section.distinctionLeftTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E8D4A2]/88">
                  {section.distinctionLeftText}
                </p>
              </div>
              <div className="rounded-xl border border-[#C9A227]/25 bg-[#081B33]/75 p-5">
                <h3 className="font-display text-lg font-semibold text-[#FFFFFF]">
                  {section.distinctionRightTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E8D4A2]/88">
                  {section.distinctionRightText}
                </p>
              </div>
            </div>
          </div>
        </LuxuryReveal>
      </div>
    </section>
  );
}
