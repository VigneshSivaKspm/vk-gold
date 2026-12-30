import { brandConfig, getLocationLabel } from "@/config/brand";
import { getContent } from "@/content";
import { LOGO_ICON_PATH } from "@/lib/seo";
import type { Locale } from "@/types";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * Purely informational Organization schema (never FinancialService or LocalBusiness,
 * and never Review or AggregateRating, in strict compliance with pre-launch guidelines).
 */
export function OrganizationSchema({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const sameAs = [
    brandConfig.social.instagram,
    brandConfig.social.facebook,
    brandConfig.social.youtube,
  ].filter(Boolean);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brandConfig.brandName,
    url: `${brandConfig.siteUrl}/`,
    logo: `${brandConfig.siteUrl}${LOGO_ICON_PATH}`,
    description: content.navigation.seo.organizationDescription,
    areaServed: {
      "@type": "AdministrativeArea",
      name: getLocationLabel(locale),
    },
    ...(brandConfig.email ? { email: brandConfig.email } : {}),
    ...(brandConfig.phone ? { telephone: brandConfig.phone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return <JsonLdScript data={data} />;
}

export function WebSiteSchema({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: content.navigation.seo.siteName,
    url: `${brandConfig.siteUrl}${locale === "ta" ? "/ta" : "/"}`,
    inLanguage: locale === "ta" ? "ta-IN" : "en-IN",
  };

  return <JsonLdScript data={data} />;
}

export function BreadcrumbSchema({
  items,
}: {
  items: Array<{ name: string; url: string }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLdScript data={data} />;
}

export function FaqSchema({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <JsonLdScript data={data} />;
}

export function ArticleSchema({
  headline,
  description,
  url,
  image,
  locale,
}: {
  headline: string;
  description: string;
  url: string;
  image: string;
  locale: Locale;
}) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url,
    image: `${brandConfig.siteUrl}${image}`,
    inLanguage: locale === "ta" ? "ta-IN" : "en-IN",
    author: {
      "@type": "Organization",
      name: brandConfig.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: brandConfig.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${brandConfig.siteUrl}${LOGO_ICON_PATH}`,
      },
    },
  };

  return <JsonLdScript data={data} />;
}
