import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import {
  brandConfig,
  getEmailHref,
  getLocationLabel,
  getPhoneHref,
} from "@/config/brand";
import { AccordionList } from "@/components/ui/AccordionList";
import { ComplianceNotice } from "@/components/ui/ComplianceNotice";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import {
  LuxuryReveal,
  LuxuryStaggerGroup,
  LuxuryStaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

export function HomePuritySection({ locale }: { locale: Locale }) {
  const section = getContent(locale).home.goldPurityAwareness;
  const barWidths = ["w-[99.9%]", "w-[91.6%]", "w-[75%]"] as const;

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <LuxuryReveal className="lg:col-span-7">
            <SectionHeader
              eyebrow={section.eyebrow}
              title={section.title}
              subtitle={section.subtitle}
            />

            <div className="mt-8 space-y-4">
              {section.grades.map((grade, index) => (
                <div
                  key={grade.karat}
                  className="rounded-2xl border border-[#C9A227]/30 bg-[#FAF8F3] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl font-bold text-[#081B33]">
                        {grade.karat}
                      </span>
                      <span className="rounded-full border border-[#C9A227]/45 bg-[#FFFFFF] px-2.5 py-0.5 text-xs font-semibold text-[#9A7414]">
                        BIS {grade.fineness}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-[#081B33]">
                      {grade.percent}
                    </span>
                  </div>

                  {/* Proportional Visual Purity Meter */}
                  <div
                    className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E8D4A2]/45"
                    aria-hidden="true"
                  >
                    <div
                      className={`h-full rounded-full bg-[#C9A227] ${barWidths[index] ?? "w-[91.6%]"}`}
                    />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                    {grade.use}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 rounded-xl border border-[#C9A227]/35 bg-[#FAF8F3] px-4 py-3 text-xs font-medium leading-relaxed text-[#081B33]">
              {section.huidNote}
            </p>
          </LuxuryReveal>

          <LuxuryReveal delay={0.1} className="lg:col-span-5">
            <LuxuryImage
              src="/images/gold-purity-bangles.jpg"
              alt={section.imageAlt}
              aspectClass="aspect-[4/3]"
            />
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}

export function HomeFactorsSection({ locale }: { locale: Locale }) {
  const section = getContent(locale).home.valuationFactors;

  return (
    <section className="bg-[#FAF8F3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal>
          <SectionHeader
            eyebrow={section.eyebrow}
            title={section.title}
            subtitle={section.subtitle}
          />
        </LuxuryReveal>

        <LuxuryStaggerGroup className="mt-10 grid grid-cols-1 gap-x-10 gap-y-2 border-t border-[#C9A227]/35 md:grid-cols-2">
          {section.factors.map((factor, idx) => (
            <LuxuryStaggerItem key={factor.title}>
              <div className="flex h-full items-start gap-4 border-b border-[#C9A227]/25 py-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C9A227]/45 bg-[#FFFFFF] font-display text-sm font-bold text-[#081B33]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#081B33]">
                    {factor.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                    {factor.detail}
                  </p>
                </div>
              </div>
            </LuxuryStaggerItem>
          ))}
        </LuxuryStaggerGroup>
      </div>
    </section>
  );
}

export function HomeAwarenessSection({ locale }: { locale: Locale }) {
  const section = getContent(locale).home.consumerAwareness;

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal>
          <div className="rounded-3xl bg-[#081B33] p-7 text-[#FFFFFF] shadow-[0_24px_60px_-24px_rgba(8,27,51,0.4)] sm:p-10 lg:p-14">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow={section.eyebrow}
                title={section.title}
                subtitle={section.subtitle}
                tone="on-navy"
              />

              <Link
                to={getLocalizedPath("education", locale)}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#C9A227] bg-[#0E2747] px-5 py-3 text-sm font-semibold text-[#E8D4A2] transition-colors hover:bg-[#C9A227] hover:text-[#081B33] lg:self-auto"
              >
                <span>{section.readArticlesLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {section.precautions.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#C9A227]/25 bg-[#0E2747]/80 p-4 sm:p-5"
                >
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A227]"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-[#FAF8F3]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </LuxuryReveal>
      </div>
    </section>
  );
}

export function HomeVisionSection({ locale }: { locale: Locale }) {
  const section = getContent(locale).home.ourVision;

  return (
    <section className="bg-[#FAF8F3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <LuxuryReveal>
          <SectionHeader
            eyebrow={section.eyebrow}
            title={section.title}
            align="center"
          />

          <div className="gold-hairline mx-auto mt-8 max-w-xl" aria-hidden="true" />

          <blockquote className="mx-auto mt-8 max-w-3xl font-display text-xl italic leading-relaxed text-[#081B33] sm:text-2xl">
            “{section.quote}”
          </blockquote>

          <div className="gold-hairline mx-auto mt-8 max-w-xl" aria-hidden="true" />

          <div className="mt-8 grid grid-cols-1 gap-6 text-left sm:grid-cols-2">
            {section.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="rounded-2xl border border-[#C9A227]/25 bg-[#FFFFFF] p-6 text-sm leading-relaxed text-[#4B5563]"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to={getLocalizedPath("about", locale)}
              className="inline-flex items-center gap-2 rounded-full border border-[#081B33] px-6 py-3 text-sm font-semibold text-[#081B33] transition-colors hover:bg-[#081B33] hover:text-[#E8D4A2]"
            >
              <span>{section.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </LuxuryReveal>
      </div>
    </section>
  );
}

export function HomeFaqSection({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const preview = content.home.faqPreview;
  const featuredFaqs = content.faq.items.filter((item) =>
    (preview.featuredIds as readonly string[]).includes(item.id),
  );

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <LuxuryReveal className="lg:col-span-4">
            <SectionHeader
              eyebrow={preview.eyebrow}
              title={preview.title}
              subtitle={preview.subtitle}
            />

            <div className="mt-6">
              <Link
                to={getLocalizedPath("faq", locale)}
                className="inline-flex items-center gap-2 rounded-full bg-[#081B33] px-5 py-3 text-sm font-semibold text-[#E8D4A2] transition-colors hover:bg-[#0E2747]"
              >
                <span>{preview.viewAllLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </LuxuryReveal>

          <LuxuryReveal delay={0.08} className="lg:col-span-8">
            <AccordionList
              items={featuredFaqs}
              defaultOpenId="accepting-transactions-status"
            />
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}

export function HomeContactSection({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const section = content.home.generalContact;
  const contact = content.pages.contact;
  const emailHref = getEmailHref();
  const phoneHref = getPhoneHref();
  const locationLabel = getLocationLabel(locale);

  return (
    <section className="bg-[#FAF8F3] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <LuxuryReveal>
          <div className="rounded-3xl border border-[#C9A227]/35 bg-[#FFFFFF] p-6 shadow-[0_24px_56px_-28px_rgba(8,27,51,0.14)] sm:p-10">
            <SectionHeader
              eyebrow={section.eyebrow}
              title={section.title}
            />

            <ComplianceNotice
              title={contact.prominentNoticeTitle}
              body={section.notice}
              tone="cream"
              className="mt-6"
            />

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#C9A227]/25 bg-[#FAF8F3] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                  {contact.fields.brandNameLabel}
                </div>
                <div className="mt-1.5 font-display text-lg font-semibold text-[#081B33]">
                  {brandConfig.brandName}
                </div>
              </div>

              <div className="rounded-2xl border border-[#C9A227]/25 bg-[#FAF8F3] p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{contact.fields.locationLabel}</span>
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#081B33]">
                  {locationLabel}
                </div>
              </div>

              <div className="rounded-2xl border border-[#C9A227]/25 bg-[#FAF8F3] p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{contact.fields.emailLabel}</span>
                </div>
                <div className="mt-1.5 text-sm text-[#081B33]">
                  {emailHref && brandConfig.email ? (
                    <a
                      href={emailHref}
                      className="break-all font-semibold hover:underline"
                    >
                      {brandConfig.email}
                    </a>
                  ) : (
                    <span className="text-xs text-[#4B5563]">
                      {contact.fields.pendingVerification}
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-[#C9A227]/25 bg-[#FAF8F3] p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{contact.fields.phoneLabel}</span>
                </div>
                <div className="mt-1.5 text-sm text-[#081B33]">
                  {phoneHref && brandConfig.phone ? (
                    <a href={phoneHref} className="font-semibold hover:underline">
                      {brandConfig.phone}
                    </a>
                  ) : (
                    <span className="text-xs text-[#4B5563]">
                      {contact.fields.pendingVerification}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to={getLocalizedPath("contact", locale)}
                className="inline-flex items-center gap-2 rounded-full bg-[#081B33] px-5 py-2.5 text-sm font-semibold text-[#E8D4A2] transition-colors hover:bg-[#0E2747]"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{section.viewContactPageLabel}</span>
              </Link>

              <Link
                to={getLocalizedPath("disclaimer", locale)}
                className="text-sm font-semibold text-[#081B33] underline decoration-[#C9A227] underline-offset-4 hover:text-[#9A7414]"
              >
                {section.readDisclaimerLabel}
              </Link>
            </div>
          </div>
        </LuxuryReveal>
      </div>
    </section>
  );
}
