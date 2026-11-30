import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useLocation } from "react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { getConsultationCtaLabel } from "@/config/brand";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { useConsultationModal } from "@/components/providers/AppProviders";
import { Collapse } from "@/components/ui/Collapse";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { VkGoldLogo } from "@/components/ui/VkGoldLogo";
import { LanguageSwitch } from "./LanguageSwitch";
import type { Locale, RouteKey } from "@/types";

interface SiteHeaderProps {
  locale: Locale;
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const dict = getDictionary(locale);
  const { pathname } = useLocation();
  const { openModal } = useConsultationModal();

  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isRouteActive = (route: RouteKey): boolean => {
    const target = getLocalizedPath(route, locale);
    if (route === "home") {
      return pathname === target;
    }
    if (route === "services") {
      return pathname === target || pathname.startsWith(`${target}/`);
    }
    return pathname === target;
  };

  const navItems: Array<{ route: RouteKey; label: string }> = [
    { route: "home", label: dict.nav.home },
    { route: "about", label: dict.nav.about },
    { route: "howItWorks", label: dict.nav.howItWorks },
    { route: "calculator", label: dict.nav.calculator },
    { route: "faq", label: dict.nav.faq },
    { route: "contact", label: dict.nav.contact },
  ];

  const servicesSubItems: Array<{
    route: RouteKey;
    title: string;
    desc: string;
  }> = [
    {
      route: "services",
      title: dict.nav.servicesMenu.allServices.title,
      desc: dict.nav.servicesMenu.allServices.desc,
    },
    {
      route: "redemption",
      title: dict.nav.servicesMenu.redemption.title,
      desc: dict.nav.servicesMenu.redemption.desc,
    },
    {
      route: "rePledging",
      title: dict.nav.servicesMenu.rePledging.title,
      desc: dict.nav.servicesMenu.rePledging.desc,
    },
    {
      route: "transferAssistance",
      title: dict.nav.servicesMenu.transferAssistance.title,
      desc: dict.nav.servicesMenu.transferAssistance.desc,
    },
  ];

  const ctaLabel = getConsultationCtaLabel(locale);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-b border-[#C49A45]/30 bg-[#FFFCF5]/[0.98] shadow-[0_10px_30px_-18px_rgba(66,15,29,0.22)]"
          : "border-b border-[#C49A45]/15 bg-[#FFFCF5]/95"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <Link
          to={getLocalizedPath("home", locale)}
          className="group shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#855E13]"
        >
          <VkGoldLogo locale={locale} showTamilSub={true} compactSub={true} size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden min-w-0 items-center gap-0.5 xl:flex 2xl:gap-1"
        >
          {navItems.slice(0, 2).map((item) => {
            const active = isRouteActive(item.route);
            return (
              <Link
                key={item.route}
                to={getLocalizedPath(item.route, locale)}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors 2xl:px-3.5 2xl:text-sm ${
                  active
                    ? "text-[#420F1D]"
                    : "text-[#5E5751] hover:bg-[#F8F2E7] hover:text-[#420F1D]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="anim-fade absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#420F1D] via-[#C49A45] to-[#420F1D]"
                  />
                )}
              </Link>
            );
          })}

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`relative inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors 2xl:px-3.5 2xl:text-sm ${
                isRouteActive("services")
                  ? "text-[#420F1D]"
                  : "text-[#5E5751] hover:bg-[#F8F2E7] hover:text-[#420F1D]"
              }`}
            >
              <span>{dict.nav.services}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-[#855E13]" : ""
                }`}
                aria-hidden="true"
              />
              {isRouteActive("services") && (
                <span
                  className="anim-fade absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#420F1D] via-[#C49A45] to-[#420F1D]"
                />
              )}
            </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full z-50 pt-2">
                <div
                  role="menu"
                  className="anim-fade-up w-80 rounded-2xl border border-[#C49A45]/35 bg-[#FFFCF5] p-2.5 shadow-[0_24px_48px_-16px_rgba(66,15,29,0.22)]"
                >
                  {servicesSubItems.map((sub) => (
                    <Link
                      key={sub.route}
                      role="menuitem"
                      to={getLocalizedPath(sub.route, locale)}
                      onClick={() => setServicesOpen(false)}
                      className={`block rounded-xl p-3 transition-colors ${
                        pathname === getLocalizedPath(sub.route, locale)
                          ? "bg-[#F8F2E7] text-[#420F1D]"
                          : "hover:bg-[#F8F2E7]/80"
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#420F1D]">
                        {sub.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#5E5751]">
                        {sub.desc}
                      </p>
                    </Link>
                  ))}
                </div>
                </div>
              )}
          </div>

          {navItems.slice(2).map((item) => {
            const active = isRouteActive(item.route);
            return (
              <Link
                key={item.route}
                to={getLocalizedPath(item.route, locale)}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors 2xl:px-3.5 2xl:text-sm ${
                  active
                    ? "text-[#420F1D]"
                    : "text-[#5E5751] hover:bg-[#F8F2E7] hover:text-[#420F1D]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="anim-fade absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#420F1D] via-[#C49A45] to-[#420F1D]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex 2xl:gap-2.5">
          <LanguageSwitch locale={locale} compact />
          <MagneticButton
            variant="burgundy"
            size="sm"
            withArrow={false}
            onClick={() => openModal({ preselectedService: "general_consultation" })}
            className="whitespace-nowrap px-4 text-[13px] 2xl:px-5"
          >
            {ctaLabel}
          </MagneticButton>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSwitch locale={locale} compact />
          <button
            type="button"
            aria-label={mobileMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#F8F2E7] text-[#420F1D] transition-colors hover:bg-[#E7D1A2]/40"
          >
            <span key={mobileMenuOpen ? "close" : "menu"} className="anim-fade">
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <Collapse open={mobileMenuOpen} className="bg-[#FFFCF5] xl:hidden">
            <div className="max-h-[82vh] overflow-y-auto border-t border-[#C49A45]/25 px-4 py-5 sm:px-6">
              <div className="flex flex-col gap-1.5">
                {navItems.slice(0, 2).map((item) => (
                  <Link
                    key={item.route}
                    to={getLocalizedPath(item.route, locale)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      isRouteActive(item.route)
                        ? "bg-[#F8F2E7] text-[#420F1D]"
                        : "text-[#201C1A] hover:bg-[#F8F2E7]/65"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="my-1 rounded-2xl border border-[#C49A45]/30 bg-[#F8F2E7]/65 p-3">
                  <div className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-[#855E13]">
                    {dict.nav.services}
                  </div>
                  <div className="flex flex-col gap-1">
                    {servicesSubItems.map((sub) => (
                      <Link
                        key={sub.route}
                        to={getLocalizedPath(sub.route, locale)}
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-lg px-2.5 py-2 text-sm font-medium text-[#420F1D] transition-colors hover:bg-[#FFFCF5]"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                </div>

                {navItems.slice(2).map((item) => (
                  <Link
                    key={item.route}
                    to={getLocalizedPath(item.route, locale)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      isRouteActive(item.route)
                        ? "bg-[#F8F2E7] text-[#420F1D]"
                        : "text-[#201C1A] hover:bg-[#F8F2E7]/65"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-[#C49A45]/25 pt-4">
                <MagneticButton
                  variant="burgundy"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openModal({ preselectedService: "general_consultation" });
                  }}
                >
                  {ctaLabel}
                </MagneticButton>
              </div>
            </div>
      </Collapse>
    </header>
  );
}
