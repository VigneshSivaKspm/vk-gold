import { getArticleBySlug, getContent } from "@/content";
import { getLocaleFromPathname, matchRouteFromPathname } from "@/lib/routes";
import { buildNotFoundMetadata, buildPageMetadata, type PageMetadata } from "@/lib/seo";

export function getMetadataForPath(pathname: string): PageMetadata {
  const match = matchRouteFromPathname(pathname);
  if (!match) {
    return buildNotFoundMetadata(getLocaleFromPathname(pathname));
  }

  const { route, locale, slug } = match;
  const content = getContent(locale);

  switch (route) {
    case "home":
      return buildPageMetadata({
        route,
        locale,
        title: content.home.seoTitle,
        description: content.home.seoDescription,
      });
    case "about":
      return buildPageMetadata({
        route,
        locale,
        title: content.pages.about.seoTitle,
        description: content.pages.about.seoDescription,
      });
    case "goldBuying":
      return buildPageMetadata({
        route,
        locale,
        title: content.pages.goldBuying.seoTitle,
        description: content.pages.goldBuying.seoDescription,
        imagePath: "/images/gold-purity-bangles.jpg",
      });
    case "pledgedRelease":
      return buildPageMetadata({
        route,
        locale,
        title: content.pages.pledgedRelease.seoTitle,
        description: content.pages.pledgedRelease.seoDescription,
        imagePath: "/images/pledged-gold-case.jpg",
      });
    case "howItWorks":
      return buildPageMetadata({
        route,
        locale,
        title: content.pages.howItWorks.seoTitle,
        description: content.pages.howItWorks.seoDescription,
      });
    case "education":
      return buildPageMetadata({
        route,
        locale,
        title: content.education.seoTitle,
        description: content.education.seoDescription,
      });
    case "educationArticle": {
      const found = slug ? getArticleBySlug(locale, slug) : null;
      if (!found) {
        return buildNotFoundMetadata(locale);
      }
      return buildPageMetadata({
        route,
        locale,
        slug,
        title: `${found.article.title} | ${content.navigation.seo.siteName}`,
        description: found.article.summary,
        ogType: "article",
        imagePath: found.article.image,
      });
    }
    case "faq":
      return buildPageMetadata({
        route,
        locale,
        title: content.faq.seoTitle,
        description: content.faq.seoDescription,
      });
    case "contact":
      return buildPageMetadata({
        route,
        locale,
        title: content.pages.contact.seoTitle,
        description: content.pages.contact.seoDescription,
      });
    case "privacy":
      return buildPageMetadata({
        route,
        locale,
        title: content.pages.privacy.seoTitle,
        description: content.pages.privacy.seoDescription,
      });
    case "terms":
      return buildPageMetadata({
        route,
        locale,
        title: content.pages.terms.seoTitle,
        description: content.pages.terms.seoDescription,
      });
    case "disclaimer":
      return buildPageMetadata({
        route,
        locale,
        title: content.pages.disclaimer.seoTitle,
        description: content.pages.disclaimer.seoDescription,
      });
  }
}
