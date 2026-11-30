import { Reveal } from "@/components/ui/Reveal";
import { Clock, FileCheck2, Scale, Shield, TrendingDown } from "lucide-react";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/types";

const TRUST_ICONS = [TrendingDown, Scale, FileCheck2, Shield, Clock] as const;

export function TrustStripSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.trustStrip;

  return (
    <section
      id="trust-strip"
      aria-label={t.ariaLabel}
      className="relative border-y border-[#D5930F]/30 bg-[#F8F2E7] py-7 sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {t.items.map((item, idx) => {
            const Icon = TRUST_ICONS[idx % TRUST_ICONS.length] ?? Shield;
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
              <div className="group flex h-full items-start gap-3 rounded-2xl border border-[#D5930F]/25 bg-[#FFFCF5]/90 p-3.5 transition-[border-color,translate] hover:-translate-y-0.5 hover:border-[#D5930F]/60">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7F5305]/8 text-[#4A2F04] transition-colors group-hover:bg-[#7F5305] group-hover:text-[#F9E29A]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-snug text-[#4A2F04]">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#5E5751]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
