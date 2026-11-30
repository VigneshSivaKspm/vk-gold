import type { ReactNode } from "react";
import { brandConfig } from "@/config/brand";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { AmbientBackground } from "@/components/backgrounds/AmbientBackground";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Locale, RouteKey } from "@/types";

interface InnerPageHeroProps {
  locale: Locale;
  route: RouteKey;
  eyebrow: string;
  title: string;
  subtitle: string;
  parentRoute?: RouteKey;
  parentLabel?: string;
  currentLabel: string;
  extraSlot?: ReactNode;
}

export function InnerPageHero({
  locale,
  route,
  eyebrow,
  title,
  subtitle,
  parentRoute,
  parentLabel,
  currentLabel,
  extraSlot,
}: InnerPageHeroProps) {
  const dict = getDictionary(locale);

  const crumbs = [
    { label: dict.nav.home, href: getLocalizedPath("home", locale) },
    ...(parentRoute && parentLabel
      ? [{ label: parentLabel, href: getLocalizedPath(parentRoute, locale) }]
      : []),
    { label: currentLabel },
  ];

  const schemaItems = [
    {
      name: dict.nav.home,
      url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}`,
    },
    ...(parentRoute && parentLabel
      ? [
          {
            name: parentLabel,
            url: `${brandConfig.siteUrl}${getLocalizedPath(parentRoute, locale)}`,
          },
        ]
      : []),
    {
      name: currentLabel,
      url: `${brandConfig.siteUrl}${getLocalizedPath(route, locale)}`,
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-[#D5930F]/25 bg-gradient-to-b from-[#F8F2E7] to-[#FFFCF5] py-12 sm:py-16 lg:py-20">
      <BreadcrumbSchema items={schemaItems} />
      <AmbientBackground variant="contour" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs} />

        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D5930F]/45 bg-[#FFFCF5] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A2F04]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D5930F]" />
            {eyebrow}
          </span>

          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-[#4A2F04] sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#5E5751] sm:text-lg">
            {subtitle}
          </p>

          {extraSlot && <div className="mt-6">{extraSlot}</div>}
        </div>
      </div>
    </section>
  );
}
