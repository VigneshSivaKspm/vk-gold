import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X, BookOpen, ShieldCheck } from "lucide-react";
import { Link, useLocation } from "react-router";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale, RouteKey } from "@/types";

export function SiteHeader({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const { pathname } = useLocation();
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null);
  const [guidesOpenForPath, setGuidesOpenForPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mobileOpen = mobileOpenForPath === pathname;
  const guidesOpen = guidesOpenForPath === pathname;

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setGuidesOpenForPath(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setGuidesOpenForPath(null);
        setMobileOpenForPath(null);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (route: RouteKey) => {
    const target = getLocalizedPath(route, locale);
    if (route === "home") {
      return pathname === target || pathname === `${target}/`;
    }
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const guidesActive = isActive("goldBuying") || isActive("pledgedRelease");

  const linkClass = (active: boolean) =>
    `relative whitespace-nowrap px-1 py-2 text-[13.5px] font-medium transition-colors ${
      active
        ? "text-[#081B33] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#C9A227]"
        : "text-[#081B33]/80 hover:text-[#081B33]"
    }`;

  return (
    <header className="sticky top-0 z-40">
      {/* Top Informational & Pre-Launch Status Strip */}
      <div className="border-b border-[#C9A227]/30 bg-[#081B33] text-[#E8D4A2]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11.5px] sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 font-medium">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#C9A227]"
              aria-hidden="true"
            />
            {content.navigation.statusBadge}
          </span>
          <span className="hidden text-[#E8D4A2]/85 md:inline">
            {content.navigation.topBarNote}
          </span>
        </div>
      </div>

      {/* Main Luxury Navigation Bar */}
      <div className="border-b border-[#C9A227]/25 bg-[#FAF8F3]/95 backdrop-blur-md">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#081B33] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#E8D4A2]"
        >
          {content.navigation.skipToContent}
        </a>

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            to={getLocalizedPath("home", locale)}
            className="group shrink-0"
            aria-label={`VK GOLD — ${content.navigation.nav.home}`}
          >
            <BrandLogo locale={locale} variant="on-light" size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
          >
            <Link to={getLocalizedPath("home", locale)} className={linkClass(isActive("home"))}>
              {content.navigation.nav.home}
            </Link>

            <Link to={getLocalizedPath("about", locale)} className={linkClass(isActive("about"))}>
              {content.navigation.nav.about}
            </Link>

            {/* Dropdown for Gold Buying & Pledged Release Guides */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={guidesOpen}
                aria-haspopup="menu"
                onClick={() =>
                  setGuidesOpenForPath((prev) => (prev === pathname ? null : pathname))
                }
                className={`inline-flex items-center gap-1 whitespace-nowrap px-1 py-2 text-[13.5px] font-medium transition-colors ${
                  guidesActive
                    ? "text-[#081B33] font-semibold"
                    : "text-[#081B33]/80 hover:text-[#081B33]"
                }`}
              >
                <span>{content.navigation.nav.goldInfoGroup}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#9A7414] transition-transform duration-200 ${
                    guidesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {guidesOpen && (
                  <motion.div
                    role="menu"
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full mt-2 w-80 rounded-2xl border border-[#C9A227]/35 bg-[#FFFFFF] p-2.5 shadow-[0_24px_50px_-18px_rgba(8,27,51,0.22)]"
                  >
                    <Link
                      role="menuitem"
                      to={getLocalizedPath("goldBuying", locale)}
                      className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#FAF8F3]"
                    >
                      <BookOpen
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7414]"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-sm font-semibold text-[#081B33]">
                          {content.navigation.nav.goldBuying}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">
                          {content.navigation.nav.goldBuyingDesc}
                        </p>
                      </div>
                    </Link>

                    <Link
                      role="menuitem"
                      to={getLocalizedPath("pledgedRelease", locale)}
                      className="mt-1 flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#FAF8F3]"
                    >
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7414]"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-sm font-semibold text-[#081B33]">
                          {content.navigation.nav.pledgedRelease}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">
                          {content.navigation.nav.pledgedReleaseDesc}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to={getLocalizedPath("howItWorks", locale)}
              className={linkClass(isActive("howItWorks"))}
            >
              {content.navigation.nav.howItWorks}
            </Link>

            <Link
              to={getLocalizedPath("education", locale)}
              className={linkClass(isActive("education"))}
            >
              {content.navigation.nav.education}
            </Link>

            <Link to={getLocalizedPath("faq", locale)} className={linkClass(isActive("faq"))}>
              {content.navigation.nav.faq}
            </Link>

            <Link
              to={getLocalizedPath("contact", locale)}
              className={linkClass(isActive("contact"))}
            >
              {content.navigation.nav.contact}
            </Link>
          </nav>

          {/* Language Switcher + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <LanguageSwitcher locale={locale} variant="on-light" />

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen
                  ? content.navigation.closeMenu
                  : content.navigation.openMenu
              }
              onClick={() =>
                setMobileOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A227]/40 bg-[#FFFFFF] text-[#081B33] transition-colors hover:bg-[#FAF8F3] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#C9A227]/35 bg-[#FFFFFF] shadow-lg lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
              {(
                [
                  "home",
                  "about",
                  "goldBuying",
                  "pledgedRelease",
                  "howItWorks",
                  "education",
                  "faq",
                  "contact",
                  "disclaimer",
                ] as const
              ).map((routeKey) => {
                const labelMap: Record<typeof routeKey, string> = {
                  home: content.navigation.nav.home,
                  about: content.navigation.nav.about,
                  goldBuying: content.navigation.nav.goldBuying,
                  pledgedRelease: content.navigation.nav.pledgedRelease,
                  howItWorks: content.navigation.nav.howItWorks,
                  education: content.navigation.nav.education,
                  faq: content.navigation.nav.faq,
                  contact: content.navigation.nav.contact,
                  disclaimer: content.navigation.nav.disclaimer,
                };
                const active = isActive(routeKey);
                return (
                  <Link
                    key={routeKey}
                    to={getLocalizedPath(routeKey, locale)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#081B33] text-[#E8D4A2]"
                        : "text-[#081B33] hover:bg-[#FAF8F3]"
                    }`}
                  >
                    {labelMap[routeKey]}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
