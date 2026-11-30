import { Link } from "react-router";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Coins,
  Percent,
  RefreshCw,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { AmbientBackground } from "@/components/backgrounds/AmbientBackground";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Locale } from "@/types";

const SERVICE_ICONS = [
  ShieldCheck,
  RefreshCw,
  ArrowLeftRight,
  Scale,
  Coins,
  Percent,
] as const;

// Dynamic asymmetric bento spans so layout never repeats 6 identical boxes
const BENTO_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-12",
] as const;

export function ServicesBentoSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home.services;

  return (
    <section className="relative overflow-hidden bg-[#FFFCF5] py-16 sm:py-20 lg:py-24">
      <AmbientBackground variant="mesh" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.heading}
            description={t.intro}
          />
          <MagneticButton
            variant="gold"
            size="md"
            href={getLocalizedPath("services", locale)}
          >
            {t.exploreAll}
          </MagneticButton>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {t.cards.map((card, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length] ?? ShieldCheck;
            const spanClass = BENTO_SPANS[idx % BENTO_SPANS.length] ?? "lg:col-span-4";
            const isHeroTile = idx === 0;
            const isWideFooterTile = idx === 5;

            return (
              <Reveal key={card.id} delay={idx * 0.05} className={spanClass}>
                <TiltCard
                  className={`h-full rounded-3xl border p-6 sm:p-7 ${
                    isHeroTile
                      ? "border-[#C49A45]/55 bg-gradient-to-br from-[#F8F2E7] via-[#FFFCF5] to-[#F3E7CC]/55 shadow-[0_20px_50px_-24px_rgba(66,15,29,0.22)]"
                      : "border-[#C49A45]/35 bg-[#FFFCF5]/95 shadow-sm hover:border-[#C49A45]"
                  }`}
                >
                  <div
                    className={`flex h-full flex-col justify-between gap-5 ${
                      isWideFooterTile ? "lg:flex-row lg:items-center" : ""
                    }`}
                  >
                    <div className={isWideFooterTile ? "max-w-2xl" : ""}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C49A45]/45 bg-[#420F1D] text-[#E7D1A2] shadow-sm">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="rounded-full border border-[#C49A45]/40 bg-[#F8F2E7] px-3 py-1 text-[11px] font-semibold text-[#855E13]">
                          {card.metricLabel}: {card.metricValue}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl font-semibold text-[#420F1D]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5E5751]">
                        {card.description}
                      </p>
                    </div>

                    {/* Bespoke inline visual hint per tile */}
                    <div className="flex items-center justify-between gap-4 border-t border-[#C49A45]/25 pt-4 lg:border-t-0 lg:pt-0">
                      <Link
                        to={getLocalizedPath(card.routeKey, locale)}
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#420F1D] transition-colors hover:text-[#855E13]"
                      >
                        <span>{t.learnMore}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
