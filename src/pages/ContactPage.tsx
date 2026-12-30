import { Building2, Clock, Mail, MapPin, Phone, ShieldOff } from "lucide-react";
import {
  brandConfig,
  getEmailHref,
  getLocationLabel,
  getPhoneHref,
  hasAnySocialLinks,
} from "@/config/brand";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { ComplianceNotice } from "@/components/ui/ComplianceNotice";
import { LuxuryReveal } from "@/components/ui/MotionPrimitives";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

export function ContactPage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const contact = content.pages.contact;
  const pageUrl = `${brandConfig.siteUrl}${getLocalizedPath("contact", locale)}`;

  const emailHref = getEmailHref();
  const phoneHref = getPhoneHref();
  const locationLabel = getLocationLabel(locale);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: content.navigation.nav.contact, url: pageUrl },
        ]}
      />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[{ label: content.navigation.nav.contact }]}
        eyebrow={contact.heroEyebrow}
        title={contact.heroTitle}
        subtitle={contact.heroSubtitle}
        statusBadge={content.navigation.statusBadge}
      />

      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <LuxuryReveal>
            <ComplianceNotice
              title={contact.prominentNoticeTitle}
              body={contact.prominentNoticeBody}
              tone="navy"
              className="mb-10"
            />
          </LuxuryReveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Verified General Business Information Card */}
            <LuxuryReveal className="lg:col-span-7">
              <div className="rounded-3xl border border-[#C9A227]/35 bg-[#FFFFFF] p-7 shadow-[0_20px_48px_-24px_rgba(8,27,51,0.14)] sm:p-9">
                <dl className="divide-y divide-[#C9A227]/20">
                  <div className="flex items-start gap-4 pb-5">
                    <Building2 className="mt-1 h-5 w-5 shrink-0 text-[#9A7414]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                        {contact.fields.brandNameLabel}
                      </dt>
                      <dd className="mt-1 font-display text-2xl font-semibold text-[#081B33]">
                        {brandConfig.brandName}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 py-5">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-[#9A7414]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                        {contact.fields.emailLabel}
                      </dt>
                      <dd className="mt-1 text-sm text-[#081B33]">
                        {emailHref && brandConfig.email ? (
                          <a href={emailHref} className="break-all font-semibold hover:underline">
                            {brandConfig.email}
                          </a>
                        ) : (
                          <span className="text-[#4B5563]">{contact.fields.pendingVerification}</span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 py-5">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#9A7414]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                        {contact.fields.phoneLabel}
                      </dt>
                      <dd className="mt-1 text-sm text-[#081B33]">
                        {phoneHref && brandConfig.phone ? (
                          <a href={phoneHref} className="font-semibold hover:underline">
                            {brandConfig.phone}
                          </a>
                        ) : (
                          <span className="text-[#4B5563]">{contact.fields.pendingVerification}</span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 py-5">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#9A7414]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                        {contact.fields.locationLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#081B33]">
                        {locationLabel}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pt-5">
                    <Clock className="mt-1 h-5 w-5 shrink-0 text-[#9A7414]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                        {contact.fields.statusLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#081B33]">
                        {contact.fields.statusValue}
                      </dd>
                    </div>
                  </div>
                </dl>

                {hasAnySocialLinks() && (
                  <div className="mt-6 border-t border-[#C9A227]/25 pt-5">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                      {contact.socialHeading}
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {brandConfig.social.instagram && (
                        <a
                          href={brandConfig.social.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-[#C9A227]/45 bg-[#FAF8F3] px-4 py-1.5 text-xs font-semibold text-[#081B33] hover:bg-[#081B33] hover:text-[#E8D4A2]"
                        >
                          Instagram
                        </a>
                      )}
                      {brandConfig.social.facebook && (
                        <a
                          href={brandConfig.social.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-[#C9A227]/45 bg-[#FAF8F3] px-4 py-1.5 text-xs font-semibold text-[#081B33] hover:bg-[#081B33] hover:text-[#E8D4A2]"
                        >
                          Facebook
                        </a>
                      )}
                      {brandConfig.social.youtube && (
                        <a
                          href={brandConfig.social.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-[#C9A227]/45 bg-[#FAF8F3] px-4 py-1.5 text-xs font-semibold text-[#081B33] hover:bg-[#081B33] hover:text-[#E8D4A2]"
                        >
                          YouTube
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </LuxuryReveal>

            {/* Non-Collection Policy Card */}
            <LuxuryReveal delay={0.08} className="lg:col-span-5">
              <div className="h-full rounded-3xl border border-[#C9A227]/35 bg-[#FFFFFF] p-7 shadow-[0_20px_48px_-24px_rgba(8,27,51,0.12)] sm:p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#081B33] text-[#E8D4A2]">
                  <ShieldOff className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold text-[#081B33]">
                  {contact.governanceTitle}
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#4B5563]">
                  {contact.governancePoints.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[#C9A227]/20 bg-[#FAF8F3] p-3.5"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A227]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </LuxuryReveal>
          </div>
        </div>
      </section>
    </>
  );
}
