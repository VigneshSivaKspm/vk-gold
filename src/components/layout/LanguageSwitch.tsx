import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { Globe } from "lucide-react";
import { getDictionary, loadDictionary } from "@/i18n";
import { switchLocalePath } from "@/lib/routes";
import type { Locale } from "@/types";

const STORAGE_KEY = "vkgold_locale";

export function persistLocalePreference(locale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.cookie = `${STORAGE_KEY}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function LocalePersistenceSync({ currentLocale }: { currentLocale: Locale }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ta" && currentLocale === "en" && pathname === "/") {
        const targetPath = switchLocalePath(pathname, "ta");
        void loadDictionary("ta").then(() => navigate(targetPath, { replace: true }));
      }
    } catch {
      // Ignore storage access errors
    }
  }, [currentLocale, pathname, navigate]);

  return null;
}

interface LanguageSwitchProps {
  locale: Locale;
  compact?: boolean;
}

export function LanguageSwitch({
  locale,
  compact = false,
}: LanguageSwitchProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dict = getDictionary(locale);

  const handleSelect = (target: Locale) => {
    persistLocalePreference(target);
    if (target === locale) return;
    const nextPath = switchLocalePath(pathname, target);
    // Load the language first so the switch happens in a single paint.
    void loadDictionary(target).then(() => navigate(nextPath));
  };

  return (
    <div
      role="group"
      aria-label={dict.nav.languageLabel}
      className="relative inline-flex items-center rounded-full border border-[#D5930F]/45 bg-[#F8F2E7] p-1 shadow-inner"
    >
      {!compact && (
        <Globe
          className="ml-2 mr-1 hidden h-3.5 w-3.5 text-[#8B5A03] sm:block"
          aria-hidden="true"
        />
      )}
      {(["en", "ta"] as const).map((lang) => {
        const isActive = locale === lang;
        const label = lang === "en" ? "EN" : "தமிழ்";
        const fullLabel = lang === "en" ? dict.nav.switchToEn : dict.nav.switchToTa;

        return (
          <button
            key={lang}
            type="button"
            onClick={() => handleSelect(lang)}
            aria-label={fullLabel}
            aria-pressed={isActive}
            className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 ${
              isActive ? "text-[#FFFCF5]" : "text-[#4A2F04] hover:text-[#2E1D02]"
            }`}
          >
            {isActive && (
              <span className="anim-fade absolute inset-0 -z-10 rounded-full bg-[#7F5305] shadow-sm" />
            )}
            <span>{compact ? label : fullLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
