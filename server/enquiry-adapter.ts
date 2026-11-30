import crypto from "node:crypto";
import type { EnquirySubmission } from "@/types";

export interface DeliveryResult {
  delivered: boolean;
  reason: "DELIVERED" | "NOT_CONFIGURED" | "UPSTREAM_ERROR";
  referenceId?: string;
  provider?: "webhook" | "resend";
  errorMessage?: string;
}

export interface EnquiryDeliveryConfig {
  webhookUrl?: string;
  webhookSecret?: string;
  resendApiKey?: string;
  recipientEmail?: string;
  fromEmail?: string;
}

export function getEnquiryDeliveryConfigFromEnv(): EnquiryDeliveryConfig {
  return {
    webhookUrl: process.env.ENQUIRY_WEBHOOK_URL?.trim() || undefined,
    webhookSecret: process.env.ENQUIRY_WEBHOOK_SECRET?.trim() || undefined,
    resendApiKey: process.env.RESEND_API_KEY?.trim() || undefined,
    recipientEmail: process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() || undefined,
    fromEmail: process.env.ENQUIRY_FROM_EMAIL?.trim() || undefined,
  };
}

export function isEnquiryBackendConfigured(config = getEnquiryDeliveryConfigFromEnv()): boolean {
  const hasWebhook = Boolean(config.webhookUrl);
  const hasResend = Boolean(config.resendApiKey && config.recipientEmail);
  return hasWebhook || hasResend;
}

function generateReferenceId(): string {
  const random = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `VKG-${random}`;
}

export async function deliverEnquiry(
  payload: EnquirySubmission,
  config: EnquiryDeliveryConfig = getEnquiryDeliveryConfigFromEnv(),
  fetchImpl: typeof fetch = fetch,
): Promise<DeliveryResult> {
  const referenceId = generateReferenceId();
  const submittedAt = new Date().toISOString();

  if (config.webhookUrl) {
    const body = JSON.stringify({
      referenceId,
      submittedAt,
      brand: "VK GOLD",
      enquiry: {
        fullName: payload.fullName,
        mobileNumber: payload.mobileNumber,
        cityOrDistrict: payload.cityOrDistrict,
        existingLoanAmount: payload.existingLoanAmount ?? null,
        existingLoanProvider: payload.existingLoanProvider,
        requiredService: payload.requiredService,
        preferredContactTime: payload.preferredContactTime,
        message: payload.message ?? "",
        locale: payload.locale,
        consentAccepted: payload.consentAccepted,
      },
    });

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (config.webhookSecret) {
      const signature = crypto
        .createHmac("sha256", config.webhookSecret)
        .update(body)
        .digest("hex");
      headers["X-VKGold-Signature"] = signature;
    }

    try {
      const response = await fetchImpl(config.webhookUrl, {
        method: "POST",
        headers,
        body,
      });

      if (!response.ok) {
        return {
          delivered: false,
          reason: "UPSTREAM_ERROR",
          errorMessage: `Webhook endpoint returned status ${response.status}`,
        };
      }

      return {
        delivered: true,
        reason: "DELIVERED",
        referenceId,
        provider: "webhook",
      };
    } catch {
      return {
        delivered: false,
        reason: "UPSTREAM_ERROR",
        errorMessage: "Unable to connect to the configured enquiry webhook endpoint.",
      };
    }
  }

  if (config.resendApiKey && config.recipientEmail) {
    const from = config.fromEmail ?? "VK GOLD Enquiries <onboarding@resend.dev>";
    const textBody = [
      `Reference ID: ${referenceId}`,
      `Submitted At: ${submittedAt}`,
      `Language: ${payload.locale}`,
      `Full Name: ${payload.fullName}`,
      `Mobile Number: ${payload.mobileNumber}`,
      `City / District: ${payload.cityOrDistrict}`,
      `Existing Loan Provider: ${payload.existingLoanProvider}`,
      `Existing Loan Amount: ${payload.existingLoanAmount ?? "Not specified"}`,
      `Required Service: ${payload.requiredService}`,
      `Preferred Contact Time: ${payload.preferredContactTime}`,
      `Message: ${payload.message || "None"}`,
    ].join("\n");

    try {
      const response = await fetchImpl("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [config.recipientEmail],
          subject: `[VK GOLD] Consultation Request ${referenceId} — ${payload.cityOrDistrict}`,
          text: textBody,
        }),
      });

      if (!response.ok) {
        return {
          delivered: false,
          reason: "UPSTREAM_ERROR",
          errorMessage: `Email delivery provider returned status ${response.status}`,
        };
      }

      return {
        delivered: true,
        reason: "DELIVERED",
        referenceId,
        provider: "resend",
      };
    } catch {
      return {
        delivered: false,
        reason: "UPSTREAM_ERROR",
        errorMessage: "Unable to connect to the email delivery provider.",
      };
    }
  }

  return {
    delivered: false,
    reason: "NOT_CONFIGURED",
  };
}
