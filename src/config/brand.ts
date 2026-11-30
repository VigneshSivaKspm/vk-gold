import type { BrandContactConfig } from "@/types";

function cleanEnvValue(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function parseLocationList(value: string | undefined): string[] {
  const cleaned = cleanEnvValue(value);
  if (!cleaned) return [];
  return cleaned
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeSiteUrl(value: string | undefined): string {
  const cleaned = cleanEnvValue(value) ?? "https://www.vkgold.com";
  return cleaned.endsWith("/") ? cleaned.slice(0, -1) : cleaned;
}

export const brandConfig: BrandContactConfig = {
  siteUrl: normalizeSiteUrl(import.meta.env.VITE_SITE_URL),
  brandName: "VK GOLD",
  phone: cleanEnvValue(import.meta.env.VITE_CONTACT_PHONE),
  whatsappNumber: cleanEnvValue(import.meta.env.VITE_WHATSAPP_NUMBER),
  email: cleanEnvValue(import.meta.env.VITE_CONTACT_EMAIL),
  officeAddress: cleanEnvValue(import.meta.env.VITE_OFFICE_ADDRESS_EN),
  businessHours: cleanEnvValue(import.meta.env.VITE_BUSINESS_HOURS_EN),
  confirmedServiceLocations: parseLocationList(
    import.meta.env.VITE_CONFIRMED_SERVICE_LOCATIONS_EN,
  ),
  social: {
    instagram: cleanEnvValue(import.meta.env.VITE_INSTAGRAM_URL),
    facebook: cleanEnvValue(import.meta.env.VITE_FACEBOOK_URL),
    youtube: cleanEnvValue(import.meta.env.VITE_YOUTUBE_URL),
  },
  consultationIsFree: import.meta.env.VITE_CONSULTATION_IS_FREE === "true",
  // Verified customer testimonials only. Remains empty until supplied and verified.
  verifiedTestimonials: [],
};

export function getPhoneHref(): string | null {
  if (!brandConfig.phone) return null;
  const digits = brandConfig.phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : null;
}

export function getEmailHref(): string | null {
  if (!brandConfig.email) return null;
  return `mailto:${brandConfig.email}`;
}

export function getWhatsappUrl(): string | null {
  if (!brandConfig.whatsappNumber) return null;
  const digits = brandConfig.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  const text =
    "Hello VK GOLD, I would like to request a consultation regarding gold loan redemption and re-pledging.";
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function getConsultationCtaLabel(): string {
  return brandConfig.consultationIsFree
    ? "Get a Free Consultation"
    : "Request a Consultation";
}

export function hasAnySocialLinks(): boolean {
  return Boolean(
    brandConfig.social.instagram ||
      brandConfig.social.facebook ||
      brandConfig.social.youtube,
  );
}
