import { describe, expect, it } from "vitest";
import { createEnquirySchema, normalizeIndianMobile } from "@/lib/validation/enquiry";

describe("Enquiry Validation & Normalization", () => {
  it("normalizes Indian mobile formats accurately", () => {
    expect(normalizeIndianMobile("+91 98765 43210")).toBe("9876543210");
    expect(normalizeIndianMobile("09876543210")).toBe("9876543210");
    expect(normalizeIndianMobile("98765-43210")).toBe("9876543210");
  });

  it("accepts valid enquiry submissions, optional amount omission, and strips HTML brackets", () => {
    const schema = createEnquirySchema();
    const parsed = schema.safeParse({
      fullName: "Arun <script> Kumar",
      mobileNumber: "+91 98401 23456",
      cityOrDistrict: "Madurai",
      existingLoanAmount: "85000",
      existingLoanProvider: "bank",
      requiredService: "redemption",
      preferredContactTime: "morning",
      message: "Need details on gold loan redemption",
      consentAccepted: true,
      locale: "en",
      website: "",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.fullName).toBe("Arun script Kumar");
      expect(parsed.data.mobileNumber).toBe("9840123456");
      expect(parsed.data.existingLoanAmount).toBe(85000);
    }

    const omittedOptional = schema.safeParse({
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

  it("rejects invalid Indian mobile numbers and unaccepted consent", () => {
    const schema = createEnquirySchema();
    const invalid = schema.safeParse({
      fullName: "Karthik",
      mobileNumber: "1234567890",
      cityOrDistrict: "Chennai",
      existingLoanProvider: "pawn_shop",
      requiredService: "re_pledging",
      preferredContactTime: "evening",
      consentAccepted: false,
      locale: "en",
    });

    expect(invalid.success).toBe(false);
    if (!invalid.success) {
      const messages = invalid.error.issues.map((i) => i.message);
      expect(messages.some((m) => m.includes("10-digit Indian mobile"))).toBe(true);
      expect(messages.some((m) => m.includes("confirm your consent"))).toBe(true);
    }
  });
});
