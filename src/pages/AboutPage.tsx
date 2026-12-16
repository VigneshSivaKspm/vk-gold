import { Compass, Eye, HeartHandshake, Layers, Scale, ShieldCheck, Target } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import {
  LuxuryReveal,
  LuxuryStaggerGroup,
  LuxuryStaggerItem,
} from "@/components/ui/MotionPrimitives";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

const PILLAR_ICONS = [Eye, Target, Compass, Layers, ShieldCheck, HeartHandshake, Scale];

export function AboutPage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const about = content.pages.about;
  const pageUrl = `${brandConfig.siteUrl}${getLocalizedPath("about", locale)}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: content.navigation.nav.about, url: pageUrl },
        ]}
      />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[{ label: content.navigation.nav.about }]}
        eyebrow={about.heroEyebrow}
        title={about.heroTitle}
        subtitle={about.heroSubtitle}
        statusBadge={content.navigation.statusBadge}
      />

      {/* Editorial Narrative & Current Establishment Ledger */}
      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <LuxuryReveal className="lg:col-span-7">
              <div className="rounded-3xl border border-[#C9A227]/30 bg-[#FFFFFF] p-7 shadow-[0_20px_48px_-24px_rgba(8,27,51,0.12)] sm:p-10">
                <div className="space-y-5 text-base leading-relaxed text-[#081B33] sm:text-[17px]">
                  {about.introParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={idx === 0 ? "font-medium" : "text-[#4B5563]"}
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#C9A227]/25 pt-6">
                  <h2 className="font-display text-xl font-semibold text-[#081B33]">
                    {about.statusPanelTitle}
                  </h2>
                  <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {about.statusItems.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-[#C9A227]/25 bg-[#FAF8F3] px-4 py-3"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-[#081B33]">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </LuxuryReveal>

            <LuxuryReveal delay={0.08} className="lg:col-span-5">
              <LuxuryImage
                src="/images/tamil-heritage-gold.jpg"
                alt={content.home.introduction.imageAlt}
                aspectClass="aspect-[4/3]"
              />
            </LuxuryReveal>
          </div>
        </div>
      </section>

      {/* Seven Founding Pillars */}
      <section className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LuxuryStaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {about.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length]!;
              return (
                <LuxuryStaggerItem
                  key={pillar.id}
                  className={idx === 6 ? "md:col-span-2 lg:col-span-3" : undefined}
                >
                  <article className="flex h-full flex-col rounded-2xl border border-[#C9A227]/30 bg-[#FAF8F3] p-6 sm:p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#081B33] text-[#E8D4A2]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-4 font-display text-xl font-semibold text-[#081B33]">
                      {pillar.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
                      {pillar.body}
                    </p>
                  </article>
                </LuxuryStaggerItem>
              );
            })}
          </LuxuryStaggerGroup>
        </div>
      </section>
    </>
  );
}
