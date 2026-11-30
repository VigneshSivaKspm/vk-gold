import { Link } from "react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  brandConfig,
  getEmailHref,
  getPhoneHref,
  getWhatsappUrl,
  hasAnySocialLinks,
} from "@/config/brand";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { VkGoldLogo } from "@/components/ui/VkGoldLogo";
import { LanguageSwitch } from "./LanguageSwitch";
import type { Locale, RouteKey } from "@/types";

export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const phoneHref = getPhoneHref();
  const emailHref = getEmailHref();
  const whatsappUrl = getWhatsappUrl(locale);

  const officeAddress =
    locale === "ta" ? brandConfig.officeAddressTa : brandConfig.officeAddressEn;
  const businessHours =
    locale === "ta" ? brandConfig.businessHoursTa : brandConfig.businessHoursEn;
  const confirmedAreas =
    locale === "ta"
      ? brandConfig.confirmedServiceLocationsTa
      : brandConfig.confirmedServiceLocationsEn;

  const hasAnyContactConfigured = Boolean(
    phoneHref || emailHref || whatsappUrl || officeAddress || businessHours,
  );

  const quickLinks: Array<{ route: RouteKey; label: string }> = [
    { route: "home", label: dict.nav.home },
    { route: "about", label: dict.nav.about },
    { route: "howItWorks", label: dict.nav.howItWorks },
    { route: "calculator", label: dict.nav.calculator },
    { route: "faq", label: dict.nav.faq },
    { route: "contact", label: dict.nav.contact },
  ];

  const serviceLinks: Array<{ route: RouteKey; label: string }> = [
    { route: "services", label: dict.nav.servicesMenu.allServices.title },
    { route: "redemption", label: dict.nav.servicesMenu.redemption.title },
    { route: "rePledging", label: dict.nav.servicesMenu.rePledging.title },
    {
      route: "transferAssistance",
      label: dict.nav.servicesMenu.transferAssistance.title,
    },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#C49A45]/35 bg-[#F8F2E7] text-[#201C1A]">
      <div className="gold-hairline w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to={getLocalizedPath("home", locale)} className="group inline-block">
              <VkGoldLogo locale={locale} showTamilSub={true} size="lg" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5E5751]">
              {dict.footer.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <LanguageSwitch locale={locale} />
            </div>
            <p className="mt-4 text-xs font-medium text-[#855E13]">
              www.vkgold.com
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-[#420F1D]">
              {dict.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.route}>
                  <Link
                    to={getLocalizedPath(item.route, locale)}
                    className="text-[#5E5751] transition-colors hover:text-[#420F1D]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-[#420F1D]">
              {dict.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((item) => (
                <li key={item.route}>
                  <Link
                    to={getLocalizedPath(item.route, locale)}
                    className="text-[#5E5751] transition-colors hover:text-[#420F1D]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {confirmedAreas.length > 0 && (
              <div className="mt-5 rounded-xl border border-[#C49A45]/30 bg-[#FFFCF5]/75 p-3">
                <div className="text-xs font-semibold text-[#420F1D]">
                  {dict.footer.confirmedAreasLabel}
                </div>
                <p className="mt-1 text-xs text-[#5E5751]">
                  {confirmedAreas.join(" · ")}
                </p>
              </div>
            )}
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-[#420F1D]">
              {dict.footer.contactTitle}
            </h3>

            {hasAnyContactConfigured ? (
              <ul className="mt-4 space-y-3 text-sm text-[#5E5751]">
                {phoneHref && brandConfig.phone && (
                  <li className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#855E13]" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold text-[#420F1D]">
                        {dict.footer.phoneLabel}
                      </div>
                      <a
                        href={phoneHref}
                        className="font-medium hover:text-[#420F1D]"
                      >
                        {brandConfig.phone}
                      </a>
                    </div>
                  </li>
                )}

                {whatsappUrl && brandConfig.whatsappNumber && (
                  <li className="flex items-start gap-2.5">
                    <MessageCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#126E47]"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-xs font-semibold text-[#420F1D]">
                        {dict.footer.whatsappLabel}
                      </div>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium hover:text-[#420F1D]"
                      >
                        {brandConfig.whatsappNumber}
                      </a>
                    </div>
                  </li>
                )}

                {emailHref && brandConfig.email && (
                  <li className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#855E13]" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold text-[#420F1D]">
                        {dict.footer.emailLabel}
                      </div>
                      <a
                        href={emailHref}
                        className="break-all font-medium hover:text-[#420F1D]"
                      >
                        {brandConfig.email}
                      </a>
                    </div>
                  </li>
                )}

                {officeAddress && (
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#855E13]" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold text-[#420F1D]">
                        {dict.footer.addressLabel}
                      </div>
                      <span>{officeAddress}</span>
                    </div>
                  </li>
                )}

                {businessHours && (
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#855E13]" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold text-[#420F1D]">
                        {dict.footer.hoursLabel}
                      </div>
                      <span>{businessHours}</span>
                    </div>
                  </li>
                )}
              </ul>
            ) : (
              <p className="mt-4 rounded-xl border border-[#C49A45]/30 bg-[#FFFCF5]/80 p-3.5 text-xs leading-relaxed text-[#5E5751]">
                {dict.footer.noContactConfiguredNote}
              </p>
            )}

            {hasAnySocialLinks() && (
              <div className="mt-4 flex flex-wrap gap-2">
                {brandConfig.social.instagram && (
                  <a
                    href={brandConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#C49A45]/40 bg-[#FFFCF5] px-3 py-1 text-xs font-semibold text-[#420F1D] hover:bg-[#E7D1A2]/35"
                  >
                    Instagram
                  </a>
                )}
                {brandConfig.social.facebook && (
                  <a
                    href={brandConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#C49A45]/40 bg-[#FFFCF5] px-3 py-1 text-xs font-semibold text-[#420F1D] hover:bg-[#E7D1A2]/35"
                  >
                    Facebook
                  </a>
                )}
                {brandConfig.social.youtube && (
                  <a
                    href={brandConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#C49A45]/40 bg-[#FFFCF5] px-3 py-1 text-xs font-semibold text-[#420F1D] hover:bg-[#E7D1A2]/35"
                  >
                    YouTube
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Legal & Disclosure Bottom Bar */}
        <div className="mt-12 border-t border-[#C49A45]/30 pt-6">
          <p className="text-xs leading-relaxed text-[#5E5751]">
            {dict.footer.legalNote}
          </p>

          <div className="mt-5 flex flex-col items-start justify-between gap-4 text-xs text-[#5E5751] sm:flex-row sm:items-center">
            <p>
              © {currentYear} {dict.footer.copyright}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to={getLocalizedPath("privacy", locale)}
                className="font-medium hover:text-[#420F1D]"
              >
                {dict.nav.privacy}
              </Link>
              <Link
                to={getLocalizedPath("terms", locale)}
                className="font-medium hover:text-[#420F1D]"
              >
                {dict.nav.terms}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
