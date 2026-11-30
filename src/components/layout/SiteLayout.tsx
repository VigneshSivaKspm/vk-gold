import type { ReactNode } from "react";
import { getDictionary } from "@/i18n";
import { FloatingActions, ToastViewport } from "@/components/layout/FloatingActions";
import { LocalePersistenceSync } from "@/components/layout/LanguageSwitch";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ConsultationModal } from "@/components/modals/ConsultationModal";
import { TopScrollIndicator } from "@/components/motion/ScrollAndNumber";
import { AppProviders } from "@/components/providers/AppProviders";
import type { Locale } from "@/types";

export function SiteLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  const dict = getDictionary(locale);

  return (
    <AppProviders>
      <LocalePersistenceSync currentLocale={locale} />
      <TopScrollIndicator />
      <ToastViewport />
      <ConsultationModal locale={locale} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#420F1D] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FFFCF5] focus:shadow-lg"
      >
        {dict.nav.skipToContent}
      </a>

      <div className="flex min-h-screen flex-col pb-16 md:pb-0">
        <SiteHeader locale={locale} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} />
      </div>

      <FloatingActions locale={locale} />
      {/* Last, so the new page is in the DOM before scroll positions are applied. */}
      <ScrollManager />
    </AppProviders>
  );
}
