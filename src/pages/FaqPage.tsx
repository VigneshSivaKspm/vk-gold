import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { brandConfig } from "@/config/brand";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/StructuredData";
import { AccordionList } from "@/components/ui/AccordionList";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { FaqItem, Locale } from "@/types";

export function FaqPage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const faq = content.faq;
  const pageUrl = `${brandConfig.siteUrl}${getLocalizedPath("faq", locale)}`;
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === "all") return faq.items;
    return faq.items.filter((item: FaqItem) => item.category === selectedCategory);
  }, [faq.items, selectedCategory]);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: content.navigation.nav.faq, url: pageUrl },
        ]}
      />
      <FaqSchema items={faq.items} />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[{ label: content.navigation.nav.faq }]}
        eyebrow={faq.heroEyebrow}
        title={faq.heroTitle}
        subtitle={faq.heroSubtitle}
        statusBadge={content.navigation.statusBadge}
      />

      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div
            className="mb-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label={faq.allCategoriesLabel}
          >
            {faq.categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                    active
                      ? "bg-[#081B33] text-[#E8D4A2]"
                      : "border border-[#C9A227]/35 bg-[#FFFFFF] text-[#081B33] hover:bg-[#E8D4A2]/35"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <AccordionList
            items={filteredFaqs}
            defaultOpenId="accepting-transactions-status"
          />

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#C9A227]/35 bg-[#081B33] p-7 text-[#FFFFFF] sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="font-display text-2xl font-semibold">
                {faq.ctaTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E8D4A2]/88">
                {faq.ctaText}
              </p>
            </div>
            <Link
              to={getLocalizedPath("contact", locale)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C9A227] px-5 py-3 text-sm font-semibold text-[#081B33] transition-colors hover:bg-[#E8D4A2]"
            >
              <span>{faq.ctaButton}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
