import { brandConfig } from "@/config/brand";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/types";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLdScript({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function OrganizationSchema({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const sameAs = [
    brandConfig.social.instagram,
    brandConfig.social.facebook,
    brandConfig.social.youtube,
  ].filter(Boolean);

  const areaServed =
    locale === "ta"
      ? brandConfig.confirmedServiceLocationsTa
      : brandConfig.confirmedServiceLocationsEn;

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: locale === "ta" ? `${brandConfig.brandNameEn} (${brandConfig.brandNameTa})` : brandConfig.brandNameEn,
    url: brandConfig.siteUrl,
    description: dict.seo.organizationDescription,
    ...(brandConfig.phone ? { telephone: brandConfig.phone } : {}),
    ...(brandConfig.email ? { email: brandConfig.email } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(areaServed.length > 0
      ? {
          areaServed: areaServed.map((name) => ({
            "@type": "Place",
            name,
          })),
        }
      : {}),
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
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLdScript data={data} />;
}

export function ServiceSchema({
  name,
  description,
  url,
  locale,
}: {
  name: string;
  description: string;
  url: string;
  locale: Locale;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    url,
    provider: {
      "@type": "Organization",
      name: locale === "ta" ? brandConfig.brandNameTa : brandConfig.brandNameEn,
      url: brandConfig.siteUrl,
    },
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
