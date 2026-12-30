import { Languages } from "lucide-react";
import { Link, useLocation } from "react-router";
import { getContent } from "@/content";
import { switchPathLocale } from "@/lib/routes";
import type { Locale } from "@/types";

export const LOCALE_STORAGE_KEY = "vk_gold_preferred_locale";

export function persistPreferredLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage access errors in private browsing environments.
  }
}

export function LanguageSwitcher({
  locale,
  variant = "on-light",
  onSelect,
}: {
  locale: Locale;
  variant?: "on-light" | "on-navy";
  onSelect?: () => void;
}) {
  const { pathname } = useLocation();
  const content = getContent(locale);
  const targetLocale: Locale = locale === "en" ? "ta" : "en";
  const enPath = switchPathLocale(pathname, "en");
  const taPath = switchPathLocale(pathname, "ta");

  const containerStyle =
    variant === "on-navy"
      ? "border-[#C9A227]/45 bg-[#0E2747] text-[#E8D4A2]"
      : "border-[#C9A227]/40 bg-[#FFFFFF] text-[#081B33]";

  return (
    <div
      className={`inline-flex items-center rounded-full border p-0.5 text-xs font-semibold shadow-xs ${containerStyle}`}
      role="group"
      aria-label={content.navigation.switchLanguageAria}
    >
      <span className="sr-only">{targetLocale}</span>
      <Languages
        className="ml-2 mr-1 hidden h-3.5 w-3.5 text-[#C9A227] sm:inline-block"
        aria-hidden="true"
      />
      <Link
        to={enPath}
        onClick={() => {
          persistPreferredLocale("en");
          onSelect?.();
        }}
        lang="en"
        aria-current={locale === "en" ? "page" : undefined}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          locale === "en"
            ? "bg-[#081B33] text-[#E8D4A2]"
            : variant === "on-navy"
              ? "text-[#E8D4A2]/80 hover:text-[#FFFFFF]"
              : "text-[#081B33]/75 hover:text-[#081B33]"
        }`}
      >
        EN
      </Link>
      <Link
        to={taPath}
        onClick={() => {
          persistPreferredLocale("ta");
          onSelect?.();
        }}
        lang="ta"
        aria-current={locale === "ta" ? "page" : undefined}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          locale === "ta"
            ? "bg-[#081B33] text-[#E8D4A2]"
            : variant === "on-navy"
              ? "text-[#E8D4A2]/80 hover:text-[#FFFFFF]"
              : "text-[#081B33]/75 hover:text-[#081B33]"
        }`}
      >
        தமிழ்
      </Link>
    </div>
  );
}
