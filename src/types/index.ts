export type Locale = "en" | "ta";

export type RouteKey =
  | "home"
  | "about"
  | "goldBuying"
  | "pledgedRelease"
  | "howItWorks"
  | "education"
  | "educationArticle"
  | "faq"
  | "contact"
  | "privacy"
  | "terms"
  | "disclaimer";

export interface BrandContactConfig {
  siteUrl: string;
  brandName: string;
  brandNameTamil: string;
  establishmentStatus: "pre_launch";
  regionEn: string;
  regionTa: string;
  city: string | null;
  email: string | null;
  phone: string | null;
  social: {
    instagram: string | null;
    facebook: string | null;
    youtube: string | null;
  };
}

export interface EducationArticle {
  slug: string;
  number: string;
  category: "purity" | "valuation" | "pledged" | "protection";
  categoryLabel: string;
  title: string;
  summary: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  consumerChecklist: string[];
  sourcesNote: string;
}

export interface FaqItem {
  id: string;
  category: "general" | "valuation" | "pledged" | "status";
  categoryLabel: string;
  question: string;
  answer: string;
}

export interface PurityGrade {
  karat: string;
  fineness: string;
  pureGoldPercent: number;
  alloyPercent: number;
  hallmarkCode: string;
  summary: string;
  typicalUse: string;
  accentTone: "24k" | "22k" | "18k";
}
