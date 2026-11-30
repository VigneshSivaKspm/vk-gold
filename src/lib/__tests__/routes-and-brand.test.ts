import { describe, expect, it } from "vitest";
import {
  brandConfig,
  getConsultationCtaLabel,
  getWhatsappUrl,
} from "@/config/brand";
import { getLocaleFromPathname, switchLocalePath } from "@/lib/routes";

describe("Bilingual Route Switching & Brand Config Safety", () => {
  it("switches paths cleanly between English and Tamil routes", () => {
    expect(switchLocalePath("/", "ta")).toBe("/ta");
    expect(switchLocalePath("/ta", "en")).toBe("/");
    expect(switchLocalePath("/services/gold-loan-redemption", "ta")).toBe(
      "/ta/services/gold-loan-redemption",
    );
    expect(switchLocalePath("/ta/calculator", "en")).toBe("/calculator");
    expect(getLocaleFromPathname("/ta/faq")).toBe("ta");
    expect(getLocaleFromPathname("/faq")).toBe("en");
  });

  it("omits unconfigured WhatsApp URLs and avoids unverified Free CTA claims by default", () => {
    expect(brandConfig.verifiedTestimonials).toEqual([]);
    if (!brandConfig.whatsappNumber) {
      expect(getWhatsappUrl("en")).toBeNull();
    }
    if (!brandConfig.consultationIsFree) {
      expect(getConsultationCtaLabel("en")).toBe("Request a Consultation");
      expect(getConsultationCtaLabel("ta")).toBe("ஆலோசனை கோரவும்");
    }
  });
});
