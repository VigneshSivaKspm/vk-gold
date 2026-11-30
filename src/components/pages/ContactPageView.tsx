import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  brandConfig,
  getEmailHref,
  getPhoneHref,
  getWhatsappUrl,
} from "@/config/brand";
import { getDictionary } from "@/i18n";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import type { Locale } from "@/types";

export function ContactPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.pages.contactPage;

  const phoneHref = getPhoneHref();
  const emailHref = getEmailHref();
  const whatsappUrl = getWhatsappUrl(locale);
  const officeAddress =
    locale === "ta" ? brandConfig.officeAddressTa : brandConfig.officeAddressEn;
  const businessHours =
    locale === "ta" ? brandConfig.businessHoursTa : brandConfig.businessHoursEn;

  const hasChannels = Boolean(
    phoneHref || emailHref || whatsappUrl || officeAddress || businessHours,
  );

  return (
    <>
      <InnerPageHero
        locale={locale}
        route="contact"
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        currentLabel={dict.nav.contact}
      />

      <section className="bg-[#FFFCF5] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Enquiry Form Card */}
            <div className="rounded-3xl border border-[#C49A45]/45 bg-[#FFFCF5] p-6 shadow-[0_24px_60px_-24px_rgba(66,15,29,0.16)] sm:p-8 lg:col-span-7">
              <EnquiryForm locale={locale} />
            </div>

            {/* Verified Contact & Expectations Sidebar */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#C49A45]/40 bg-[#F8F2E7] p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-[#420F1D]">
                  {t.channelsTitle}
                </h2>

                {hasChannels ? (
                  <ul className="mt-5 space-y-4 text-sm text-[#201C1A]">
                    {phoneHref && brandConfig.phone && (
                      <li className="flex items-start gap-3">
                        <Phone className="mt-0.5 h-4 w-4 text-[#855E13]" aria-hidden="true" />
                        <a href={phoneHref} className="font-semibold hover:text-[#420F1D]">
                          {brandConfig.phone}
                        </a>
                      </li>
                    )}
                    {whatsappUrl && brandConfig.whatsappNumber && (
                      <li className="flex items-start gap-3">
                        <MessageCircle
                          className="mt-0.5 h-4 w-4 text-[#126E47]"
                          aria-hidden="true"
                        />
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#126E47] hover:underline"
                        >
                          WhatsApp: {brandConfig.whatsappNumber}
                        </a>
                      </li>
                    )}
                    {emailHref && brandConfig.email && (
                      <li className="flex items-start gap-3">
                        <Mail className="mt-0.5 h-4 w-4 text-[#855E13]" aria-hidden="true" />
                        <a href={emailHref} className="break-all font-medium">
                          {brandConfig.email}
                        </a>
                      </li>
                    )}
                    {officeAddress && (
                      <li className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 text-[#855E13]" aria-hidden="true" />
                        <span>{officeAddress}</span>
                      </li>
                    )}
                    {businessHours && (
                      <li className="flex items-start gap-3">
                        <Clock className="mt-0.5 h-4 w-4 text-[#855E13]" aria-hidden="true" />
                        <span>{businessHours}</span>
                      </li>
                    )}
                  </ul>
                ) : (
                  <p className="mt-3 rounded-2xl border border-[#C49A45]/30 bg-[#FFFCF5] p-4 text-xs leading-relaxed text-[#5E5751]">
                    {t.channelsUnavailableNotice}
                  </p>
                )}
              </div>

              <div className="rounded-3xl border border-[#C49A45]/40 bg-[#FFFCF5] p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-[#420F1D]">
                  {t.expectationsTitle}
                </h2>
                <ul className="mt-4 space-y-3">
                  {t.expectationsList.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#5E5751]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#126E47]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
