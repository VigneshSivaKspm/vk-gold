import type { EducationArticle, Locale } from "@/types";
import type { EducationArticleSlug } from "@/lib/routes";
import { navigationEn } from "./navigation.en";
import { navigationTa } from "./navigation.ta";
import { homeContentEn } from "./home.en";
import { homeContentTa } from "./home.ta";
import { pagesContentEn } from "./pages.en";
import { pagesContentTa } from "./pages.ta";
import { educationContentEn } from "./education.en";
import { educationContentTa } from "./education.ta";
import { faqContentEn } from "./faq.en";
import { faqContentTa } from "./faq.ta";

export const SITE_CONTENT = {
  en: {
    navigation: navigationEn,
    home: homeContentEn,
    pages: pagesContentEn,
    education: educationContentEn,
    faq: faqContentEn,
  },
  ta: {
    navigation: navigationTa,
    home: homeContentTa,
    pages: pagesContentTa,
    education: educationContentTa,
    faq: faqContentTa,
  },
} as const;

export type SiteContent = (typeof SITE_CONTENT)[Locale];

export function getContent(locale: Locale) {
  return SITE_CONTENT[locale];
}

export function getArticleBySlug(
  locale: Locale,
  slug: EducationArticleSlug,
): {
  article: EducationArticle;
  previousArticle: EducationArticle | null;
  nextArticle: EducationArticle | null;
} | null {
  const articles: readonly EducationArticle[] = SITE_CONTENT[locale].education.articles;
  const index = articles.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return null;
  }
  return {
    article: articles[index]!,
    previousArticle: index > 0 ? articles[index - 1]! : null,
    nextArticle: index < articles.length - 1 ? articles[index + 1]! : null,
  };
}
