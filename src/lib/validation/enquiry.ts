import { z } from "zod";

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function sanitizePlainText(value: string): string {
  return value
    .replace(/[<>]/g, "")
    // eslint-disable-next-line no-control-regex -- stripping control characters is the point
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function createEnquirySchema() {
  return z.object({
    fullName: z
      .string()
      .transform(sanitizePlainText)
      .refine((v) => v.length >= 2, {
        message: "Please enter your full name (at least 2 characters).",
      })
      .refine((v) => v.length <= 80, {
        message: "Name must be 80 characters or fewer.",
      }),

    mobileNumber: z
      .string()
      .transform(normalizeIndianMobile)
      .refine((v) => /^[6-9]\d{9}$/.test(v), {
        message: "Please enter a valid 10-digit Indian mobile number.",
      }),

    cityOrDistrict: z
      .string()
      .transform(sanitizePlainText)
      .refine((v) => v.length >= 2 && v.length <= 80, {
        message: "Please enter your city or district.",
      }),

    existingLoanAmount: z
      .union([z.number(), z.string(), z.null()])
      .optional()
      .transform((val) => {
        if (val === null || val === undefined) return null;
        if (typeof val === "string") {
          const cleaned = val.replace(/,/g, "").trim();
          if (cleaned === "") return null;
          return Number(cleaned);
        }
        return Number.isNaN(val) ? null : val;
      })
      .refine((val) => val === null || (Number.isFinite(val) && val >= 0 && val <= 50000000), {
        message: "Please enter a valid existing gold loan amount.",
      }),

    existingLoanProvider: z.enum(["bank", "finance_company", "pawn_shop", "other"], {
      message: "Please select your existing loan provider type.",
    }),

    requiredService: z.enum(
      [
        "redemption",
        "re_pledging",
        "transfer_assistance",
        "revaluation",
        "additional_cash",
        "interest_reduction",
        "general_consultation",
      ],
      {
        message: "Please select a required service.",
      },
    ),

    preferredContactTime: z.enum(["morning", "afternoon", "evening", "anytime"], {
      message: "Please select your preferred contact time.",
    }),

    message: z
      .string()
      .optional()
      .default("")
      .transform(sanitizePlainText)
      .refine((v) => v.length <= 600, {
        message: "Message must be 600 characters or fewer.",
      }),

    consentAccepted: z.boolean().refine((v) => v === true, {
      message: "Please confirm your consent for VK GOLD to contact you regarding your enquiry.",
    }),

    locale: z.literal("en").optional().default("en"),

    // Honeypot field for automated bot filtering
    website: z.string().max(120).optional().default(""),
  });
}

export type EnquiryFormValues = z.infer<ReturnType<typeof createEnquirySchema>>;
