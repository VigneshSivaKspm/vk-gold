import { describe, expect, it } from "vitest";
import {
  brandConfig,
  getConsultationCtaLabel,
  getWhatsappUrl,
} from "@/config/brand";
import { getAllRouteKeys, getLocalizedPath } from "@/lib/routes";
import { matchRoute } from "@/routes";

describe("Route Resolution & Brand Config Safety", () => {
  it("resolves canonical English routes cleanly and rejects removed /ta paths", () => {
    expect(getLocalizedPath("home")).toBe("/");
    expect(getLocalizedPath("redemption")).toBe("/services/gold-loan-redemption");
    expect(getAllRouteKeys()).toHaveLength(12);
    expect(matchRoute("/calculator")?.route).toBe("calculator");
    expect(matchRoute("/ta")).toBeNull();
    expect(matchRoute("/ta/calculator")).toBeNull();
  });

  it("omits unconfigured WhatsApp URLs and avoids unverified Free CTA claims by default", () => {
    expect(brandConfig.verifiedTestimonials).toEqual([]);
    if (!brandConfig.whatsappNumber) {
      expect(getWhatsappUrl()).toBeNull();
    }
    if (!brandConfig.consultationIsFree) {
      expect(getConsultationCtaLabel()).toBe("Request a Consultation");
    }
  });
});
