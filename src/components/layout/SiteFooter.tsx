import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";
import {
  brandConfig,
  getEmailHref,
  getLocationLabel,
  getPhoneHref,
  hasAnySocialLinks,
} from "@/config/brand";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

export function SiteFooter({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const f = content.navigation.footer;
  const nav = content.navigation.nav;
  const emailHref = getEmailHref();
  const phoneHref = getPhoneHref();
  const locationText = getLocationLabel(locale);
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#C9A227]/40 bg-[#081B33] text-[#FAF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to={getLocalizedPath("home", locale)}
              className="group inline-flex"
            >
              <BrandLogo locale={locale} variant="on-navy" size="lg" />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E8D4A2]/85">
              {f.brandIntro}
            </p>

            <div className="mt-5">
              <StatusBadge label={f.statusValue} tone="on-navy" />
            </div>

            {hasAnySocialLinks() && (
              <div className="mt-5 flex items-center gap-3">
                {brandConfig.social.instagram && (
                  <a
                    href={brandConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#C9A227]/40 bg-[#0E2747] px-3 py-1 text-xs font-medium text-[#E8D4A2] transition-colors hover:border-[#C9A227] hover:text-[#FFFFFF]"
                  >
                    Instagram
                  </a>
                )}
                {brandConfig.social.facebook && (
                  <a
                    href={brandConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#C9A227]/40 bg-[#0E2747] px-3 py-1 text-xs font-medium text-[#E8D4A2] transition-colors hover:border-[#C9A227] hover:text-[#FFFFFF]"
                  >
                    Facebook
                  </a>
                )}
                {brandConfig.social.youtube && (
                  <a
                    href={brandConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#C9A227]/40 bg-[#0E2747] px-3 py-1 text-xs font-medium text-[#E8D4A2] transition-colors hover:border-[#C9A227] hover:text-[#FFFFFF]"
                  >
                    YouTube
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-base font-semibold tracking-wide text-[#FFFFFF]">
              {f.quickLinksHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8D4A2]/85">
              <li>
                <Link to={getLocalizedPath("home", locale)} className="hover:text-[#FFFFFF]">
                  {nav.home}
                </Link>
              </li>
              <li>
                <Link to={getLocalizedPath("about", locale)} className="hover:text-[#FFFFFF]">
                  {nav.about}
                </Link>
              </li>
              <li>
                <Link to={getLocalizedPath("howItWorks", locale)} className="hover:text-[#FFFFFF]">
                  {nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link to={getLocalizedPath("faq", locale)} className="hover:text-[#FFFFFF]">
                  {nav.faq}
                </Link>
              </li>
              <li>
                <Link to={getLocalizedPath("contact", locale)} className="hover:text-[#FFFFFF]">
                  {nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Educational Resources */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-base font-semibold tracking-wide text-[#FFFFFF]">
              {f.resourcesHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8D4A2]/85">
              <li>
                <Link to={getLocalizedPath("goldBuying", locale)} className="hover:text-[#FFFFFF]">
                  {nav.goldBuying}
                </Link>
              </li>
              <li>
                <Link to={getLocalizedPath("pledgedRelease", locale)} className="hover:text-[#FFFFFF]">
                  {nav.pledgedRelease}
                </Link>
              </li>
              <li>
                <Link to={getLocalizedPath("education", locale)} className="hover:text-[#FFFFFF]">
                  {nav.education}
                </Link>
              </li>
              <li className="pt-2 text-xs font-semibold uppercase tracking-wider text-[#C9A227]">
                {f.legalHeading}
              </li>
              <li>
                <Link to={getLocalizedPath("privacy", locale)} className="hover:text-[#FFFFFF]">
                  {nav.privacy}
                </Link>
              </li>
              <li>
                <Link to={getLocalizedPath("terms", locale)} className="hover:text-[#FFFFFF]">
                  {nav.terms}
                </Link>
              </li>
              <li>
                <Link to={getLocalizedPath("disclaimer", locale)} className="hover:text-[#FFFFFF]">
                  {nav.disclaimer}
                </Link>
              </li>
            </ul>
          </div>

          {/* General Contact Information */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-base font-semibold tracking-wide text-[#FFFFFF]">
              {f.contactHeading}
            </h2>

            <ul className="mt-4 space-y-3 text-sm text-[#E8D4A2]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" aria-hidden="true" />
                <span>{locationText}</span>
              </li>

              {emailHref && brandConfig.email && (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" aria-hidden="true" />
                  <a href={emailHref} className="break-all hover:text-[#FFFFFF]">
                    {brandConfig.email}
                  </a>
                </li>
              )}

              {phoneHref && brandConfig.phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]" aria-hidden="true" />
                  <a href={phoneHref} className="hover:text-[#FFFFFF]">
                    {brandConfig.phone}
                  </a>
                </li>
              )}
            </ul>

            {(!brandConfig.email || !brandConfig.phone) && (
              <p className="mt-3 rounded-xl border border-[#C9A227]/30 bg-[#0E2747]/70 p-3 text-xs leading-relaxed text-[#E8D4A2]/80">
                {f.unverifiedNotice}
              </p>
            )}

            <div className="mt-5">
              <LanguageSwitcher locale={locale} variant="on-navy" />
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Top Anchor */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C9A227]/25 pt-7 text-xs text-[#E8D4A2]/75 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {f.copyrightPrefix} {f.allRightsReserved}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A227]/35 bg-[#0E2747] px-3.5 py-1.5 font-medium text-[#E8D4A2] transition-colors hover:border-[#C9A227] hover:text-[#FFFFFF]"
          >
            <span>{content.navigation.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
