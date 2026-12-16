import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { EveryPageDisclaimer } from "@/components/layout/EveryPageDisclaimer";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollManager } from "@/components/layout/ScrollManager";
import type { Locale } from "@/types";

export function SiteLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FAF8F3] text-[#081B33]">
        <ScrollManager />
        <SiteHeader locale={locale} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <EveryPageDisclaimer locale={locale} />
        <SiteFooter locale={locale} />
      </div>
    </MotionConfig>
  );
}
