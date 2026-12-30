import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { Link } from "react-router";
import { brandConfig } from "@/config/brand";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { LuxuryReveal } from "@/components/ui/MotionPrimitives";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { EducationArticle, Locale } from "@/types";

export function GoldEducationPage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const edu = content.education;
  const pageUrl = `${brandConfig.siteUrl}${getLocalizedPath("education", locale)}`;

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return edu.articles.filter((article: EducationArticle) => {
      const categoryOk =
        selectedCategory === "all" || article.category === selectedCategory;
      if (!categoryOk) return false;
      if (!cleanQuery) return true;
      return (
        article.title.toLowerCase().includes(cleanQuery) ||
        article.summary.toLowerCase().includes(cleanQuery) ||
        article.categoryLabel.toLowerCase().includes(cleanQuery)
      );
    });
  }, [edu.articles, selectedCategory, query]);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: content.navigation.nav.education, url: pageUrl },
        ]}
      />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[{ label: content.navigation.nav.education }]}
        eyebrow={edu.heroEyebrow}
        title={edu.heroTitle}
        subtitle={edu.heroSubtitle}
        statusBadge={content.navigation.statusBadge}
      />

      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search & Category Filter Controls */}
          <div className="mb-10 flex flex-col gap-5 rounded-2xl border border-[#C9A227]/30 bg-[#FFFFFF] p-5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label={edu.allCategoryLabel}>
              {edu.categories.map((cat) => {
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
                        : "border border-[#C9A227]/35 bg-[#FAF8F3] text-[#081B33] hover:bg-[#E8D4A2]/35"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A7414]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={edu.searchPlaceholder}
                aria-label={edu.searchPlaceholder}
                className="w-full rounded-full border border-[#C9A227]/40 bg-[#FAF8F3] py-2.5 pl-10 pr-4 text-sm text-[#081B33] placeholder:text-[#4B5563]/70 focus:border-[#081B33] focus:outline-none"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="rounded-3xl border border-[#C9A227]/30 bg-[#FFFFFF] p-10 text-center">
              <p className="text-sm text-[#4B5563] sm:text-base">{edu.emptySearchText}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setQuery("");
                }}
                className="mt-5 rounded-full bg-[#081B33] px-5 py-2.5 text-sm font-semibold text-[#E8D4A2]"
              >
                {edu.clearSearchButton}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <LuxuryReveal key={article.slug}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#C9A227]/30 bg-[#FFFFFF] shadow-[0_18px_44px_-24px_rgba(8,27,51,0.14)] transition-shadow hover:shadow-[0_24px_54px_-22px_rgba(8,27,51,0.2)]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#081B33]">
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                        <span className="rounded-full bg-[#081B33]/90 px-3 py-1 text-[11px] font-bold text-[#E8D4A2] backdrop-blur-xs">
                          #{article.number}
                        </span>
                        <span className="rounded-full bg-[#FAF8F3]/95 px-3 py-1 text-[11px] font-semibold text-[#081B33]">
                          {article.categoryLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#9A7414]">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{article.readingTime}</span>
                      </div>

                      <h2 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#081B33]">
                        <Link
                          to={getLocalizedPath("educationArticle", locale, article.slug)}
                          className="hover:text-[#9A7414] transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h2>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B5563]">
                        {article.summary}
                      </p>

                      <div className="mt-5 border-t border-[#C9A227]/20 pt-4">
                        <Link
                          to={getLocalizedPath("educationArticle", locale, article.slug)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#081B33] transition-colors group-hover:text-[#9A7414]"
                        >
                          <span>{edu.readArticleLabel}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </LuxuryReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
