import type { ReactNode } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Breadcrumbs, type BreadcrumbTrailItem } from "@/components/ui/Breadcrumbs";
import type { Locale } from "@/types";

interface InnerPageHeroProps {
  locale: Locale;
  breadcrumbs: BreadcrumbTrailItem[];
  eyebrow: string;
  title: string;
  subtitle: string;
  statusBadge?: string;
  extra?: ReactNode;
}

export function InnerPageHero({
  locale,
  breadcrumbs,
  eyebrow,
  title,
  subtitle,
  statusBadge,
  extra,
}: InnerPageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#081B33] pb-14 pt-10 text-[#FFFFFF] sm:pb-18 sm:pt-14">
      {/* Minimal architectural gold corner accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[#C9A227]/8 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs locale={locale} items={breadcrumbs} tone="on-navy" />

        <div className="max-w-3xl">
          {statusBadge && <StatusBadge label={statusBadge} tone="on-navy" className="mb-4" />}

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D4A2]">
            {eyebrow}
          </p>

          <h1 className="mt-2.5 font-display text-3xl font-semibold leading-tight tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.14]">
            {title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#E8D4A2]/88 sm:text-lg">
            {subtitle}
          </p>

          {extra && <div className="mt-6">{extra}</div>}
        </div>
      </div>
      <div className="gold-hairline absolute inset-x-0 bottom-0" aria-hidden="true" />
    </section>
  );
}
