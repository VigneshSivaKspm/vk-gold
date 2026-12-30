import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, FileCheck2 } from "lucide-react";
import { Link } from "react-router";
import { brandConfig } from "@/config/brand";
import { InnerPageHero } from "@/components/pages/InnerPageHero";
import { ArticleSchema, BreadcrumbSchema } from "@/components/seo/StructuredData";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { getArticleBySlug, getContent } from "@/content";
import { getLocalizedPath, type EducationArticleSlug } from "@/lib/routes";
import { NotFoundPage } from "@/pages/NotFoundPage";
import type { Locale } from "@/types";

export function EducationArticlePage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: EducationArticleSlug;
}) {
  const content = getContent(locale);
  const edu = content.education;
  const found = getArticleBySlug(locale, slug);

  if (!found) {
    return <NotFoundPage locale={locale} />;
  }

  const { article, previousArticle, nextArticle } = found;
  const articleUrl = `${brandConfig.siteUrl}${getLocalizedPath("educationArticle", locale, article.slug)}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: content.navigation.breadcrumbsHome, url: `${brandConfig.siteUrl}${getLocalizedPath("home", locale)}` },
          { name: content.navigation.nav.education, url: `${brandConfig.siteUrl}${getLocalizedPath("education", locale)}` },
          { name: article.title, url: articleUrl },
        ]}
      />
      <ArticleSchema
        headline={article.title}
        description={article.summary}
        url={articleUrl}
        image={article.image}
        locale={locale}
      />

      <InnerPageHero
        locale={locale}
        breadcrumbs={[
          { label: content.navigation.nav.education, route: "education" },
          { label: `#${article.number} · ${article.categoryLabel}` },
        ]}
        eyebrow={`${article.categoryLabel} · ${article.readingTime}`}
        title={article.title}
        subtitle={article.summary}
        extra={
          <Link
            to={getLocalizedPath("education", locale)}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E8D4A2] transition-colors hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{edu.backToAllLabel}</span>
          </Link>
        }
      />

      <article className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <LuxuryImage
            src={article.image}
            alt={article.imageAlt}
            aspectClass="aspect-[16/9]"
          />

          {/* Key Takeaways Summary Box */}
          <div className="mt-8 rounded-2xl border border-[#C9A227]/35 bg-[#FFFFFF] p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{edu.keyTakeawaysLabel}</span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#081B33]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Prose Sections */}
          <div className="mt-8 space-y-8 rounded-3xl border border-[#C9A227]/25 bg-[#FFFFFF] p-6 shadow-xs sm:p-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold text-[#081B33]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  {section.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2 rounded-xl border border-[#C9A227]/25 bg-[#FAF8F3] p-5 text-sm text-[#081B33]">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A227]" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Reader Verification Checklist */}
          <div className="mt-8 rounded-2xl border border-[#C9A227]/40 bg-[#081B33] p-6 text-[#FFFFFF] sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#E8D4A2]">
              <FileCheck2 className="h-4 w-4 text-[#C9A227]" aria-hidden="true" />
              <span>{edu.checklistLabel}</span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#FAF8F3]">
              {article.consumerChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[#C9A227]/25 pt-4 text-xs text-[#E8D4A2]/80">
              {article.sourcesNote}
            </p>
          </div>

          {/* Previous / Next Article Links */}
          <nav
            aria-label="Article sequence"
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {previousArticle ? (
              <Link
                to={getLocalizedPath("educationArticle", locale, previousArticle.slug)}
                className="flex flex-col rounded-2xl border border-[#C9A227]/35 bg-[#FFFFFF] p-5 transition-colors hover:border-[#081B33]"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{edu.previousArticleLabel}</span>
                </span>
                <span className="mt-1.5 font-display text-base font-semibold text-[#081B33]">
                  #{previousArticle.number} · {previousArticle.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextArticle && (
              <Link
                to={getLocalizedPath("educationArticle", locale, nextArticle.slug)}
                className="flex flex-col items-end rounded-2xl border border-[#C9A227]/35 bg-[#FFFFFF] p-5 text-right transition-colors hover:border-[#081B33]"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#9A7414]">
                  <span>{edu.nextArticleLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1.5 font-display text-base font-semibold text-[#081B33]">
                  #{nextArticle.number} · {nextArticle.title}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </article>
    </>
  );
}
