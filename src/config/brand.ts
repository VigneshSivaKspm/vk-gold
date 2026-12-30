import type { BrandContactConfig, Locale } from "@/types";

function cleanEnvValue(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeSiteUrl(value: string | undefined): string {
  const cleaned = cleanEnvValue(value) ?? "https://vkgold.in";
  return cleaned.endsWith("/") ? cleaned.slice(0, -1) : cleaned;
}

/**
 * Central business configuration for VK GOLD.
 * Unverified contact fields remain null until confirmed so no placeholder or
 * fabricated details are ever displayed publicly.
 */
export const brandConfig: BrandContactConfig = {
  siteUrl: normalizeSiteUrl(import.meta.env.VITE_SITE_URL),
  brandName: "VK GOLD",
  brandNameTamil: "வி கே கோல்டு",
  establishmentStatus: "pre_launch",
  regionEn: "Tamil Nadu, India",
  regionTa: "தமிழ்நாடு, இந்தியா",
  city: cleanEnvValue(import.meta.env.VITE_OFFICE_CITY),
  email: cleanEnvValue(import.meta.env.VITE_CONTACT_EMAIL),
  phone: cleanEnvValue(import.meta.env.VITE_CONTACT_PHONE),
  social: {
    instagram: cleanEnvValue(import.meta.env.VITE_INSTAGRAM_URL),
    facebook: cleanEnvValue(import.meta.env.VITE_FACEBOOK_URL),
    youtube: cleanEnvValue(import.meta.env.VITE_YOUTUBE_URL),
  },
};

export function getBrandDisplayName(locale: Locale): string {
  return locale === "ta" ? `${brandConfig.brandName} (${brandConfig.brandNameTamil})` : brandConfig.brandName;
}

export function getLocationLabel(locale: Locale): string {
  const region = locale === "ta" ? brandConfig.regionTa : brandConfig.regionEn;
  return brandConfig.city ? `${brandConfig.city}, ${region}` : region;
}

export function getEmailHref(): string | null {
  if (!brandConfig.email) return null;
  return `mailto:${brandConfig.email}`;
}

export function getPhoneHref(): string | null {
  if (!brandConfig.phone) return null;
  const digits = brandConfig.phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : null;
}

export function hasAnySocialLinks(): boolean {
  return Boolean(
    brandConfig.social.instagram ||
      brandConfig.social.facebook ||
      brandConfig.social.youtube,
  );
}
