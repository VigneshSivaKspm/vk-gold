import { describe, expect, it } from "vitest";
import { createEnquirySchema, normalizeIndianMobile } from "@/lib/validation/enquiry";

describe("Enquiry Validation & Normalization", () => {
  it("normalizes Indian mobile formats accurately", () => {
    expect(normalizeIndianMobile("+91 98765 43210")).toBe("9876543210");
    expect(normalizeIndianMobile("09876543210")).toBe("9876543210");
    expect(normalizeIndianMobile("98765-43210")).toBe("9876543210");
  });

  it("accepts valid Tamil and English enquiry submissions and strips HTML brackets", () => {
    const schema = createEnquirySchema("ta");
    const parsed = schema.safeParse({
      fullName: "செந்தில் <script> குமார்",
      mobileNumber: "+91 98401 23456",
      cityOrDistrict: "மதுரை",
      existingLoanAmount: "85000",
      existingLoanProvider: "bank",
      requiredService: "redemption",
      preferredContactTime: "morning",
      message: "நகை மீட்பு விவரம் வேண்டும்",
      consentAccepted: true,
      locale: "ta",
      website: "",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.fullName).toBe("செந்தில் script குமார்");
      expect(parsed.data.mobileNumber).toBe("9840123456");
      expect(parsed.data.existingLoanAmount).toBe(85000);
    }

    const omittedOptional = createEnquirySchema("en").safeParse({
      fullName: "Priya Raman",
      mobileNumber: "9876543210",
      cityOrDistrict: "Salem",
      existingLoanProvider: "bank",
      requiredService: "redemption",
      preferredContactTime: "morning",
      consentAccepted: true,
      locale: "en",
    });
    expect(omittedOptional.success).toBe(true);
    if (omittedOptional.success) {
      expect(omittedOptional.data.existingLoanAmount).toBeNull();
    }
  });

  it("rejects invalid Indian mobile numbers and unaccepted consent with localized messages", () => {
    const enSchema = createEnquirySchema("en");
    const invalidEn = enSchema.safeParse({
      fullName: "Karthik",
      mobileNumber: "1234567890",
      cityOrDistrict: "Chennai",
      existingLoanProvider: "pawn_shop",
      requiredService: "re_pledging",
      preferredContactTime: "evening",
      consentAccepted: false,
      locale: "en",
    });

    expect(invalidEn.success).toBe(false);
    if (!invalidEn.success) {
      const messages = invalidEn.error.issues.map((i) => i.message);
      expect(messages.some((m) => m.includes("10-digit Indian mobile"))).toBe(true);
      expect(messages.some((m) => m.includes("confirm your consent"))).toBe(true);
    }

    const taSchema = createEnquirySchema("ta");
    const invalidTa = taSchema.safeParse({
      fullName: "A",
      mobileNumber: "0000000000",
      cityOrDistrict: "",
      existingLoanProvider: "bank",
      requiredService: "redemption",
      preferredContactTime: "morning",
      consentAccepted: false,
      locale: "ta",
    });
    expect(invalidTa.success).toBe(false);
  });
});
