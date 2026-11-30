import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleEnquiry as POST } from "../enquiry-handler";
import { deliverEnquiry } from "../enquiry-adapter";
import { clearRateLimitStoresForTesting } from "../rate-limit";

function makeRequest(body: Record<string, unknown>, ip = "203.0.113.10"): Request {
  return new Request("http://localhost:3000/api/enquiries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

const validPayload = {
  fullName: "Arun Kumar",
  mobileNumber: "9876543210",
  cityOrDistrict: "Coimbatore",
  existingLoanAmount: 90000,
  existingLoanProvider: "bank",
  requiredService: "redemption",
  preferredContactTime: "morning",
  message: "Need clarity on redemption steps",
  consentAccepted: true,
  locale: "en",
  website: "",
};

describe("Enquiries API & Delivery Adapter", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    clearRateLimitStoresForTesting();
    delete process.env.ENQUIRY_WEBHOOK_URL;
    delete process.env.ENQUIRY_WEBHOOK_SECRET;
    delete process.env.RESEND_API_KEY;
    delete process.env.ENQUIRY_RECIPIENT_EMAIL;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("blocks honeypot spam submissions", async () => {
    const response = await POST(
      makeRequest({ ...validPayload, website: "https://spam.example.com" }),
    );
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.code).toBe("SPAM_DETECTED");
  });

  it("returns 503 BACKEND_NOT_CONFIGURED honestly when no delivery credentials exist (including optional amount omitted)", async () => {
    const payloadWithoutAmount = { ...validPayload } as Record<string, unknown>;
    delete payloadWithoutAmount.existingLoanAmount;
    const response = await POST(makeRequest(payloadWithoutAmount));
    const json = await response.json();

    expect(response.status).toBe(503);
    expect(json.ok).toBe(false);
    expect(json.code).toBe("BACKEND_NOT_CONFIGURED");
  });

  it("prevents duplicate submissions within the deduplication window", async () => {
    await POST(makeRequest(validPayload));
    const second = await POST(makeRequest(validPayload));
    const json = await second.json();

    expect(second.status).toBe(409);
    expect(json.code).toBe("DUPLICATE_SUBMISSION");
  });

  it("enforces IP rate limiting across repeated distinct enquiries", async () => {
    for (let i = 0; i < 5; i += 1) {
      await POST(
        makeRequest(
          {
            ...validPayload,
            mobileNumber: `987654321${i}`,
          },
          "198.51.100.77",
        ),
      );
    }

    const sixth = await POST(
      makeRequest(
        {
          ...validPayload,
          mobileNumber: "9876543299",
        },
        "198.51.100.77",
      ),
    );
    const json = await sixth.json();

    expect(sixth.status).toBe(429);
    expect(json.code).toBe("RATE_LIMITED");
  });

  it("delivers signed webhook payload cleanly when configured", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));

    const result = await deliverEnquiry(
      {
        fullName: "Meena Devi",
        mobileNumber: "9876501234",
        cityOrDistrict: "Trichy",
        existingLoanAmount: 80000,
        existingLoanProvider: "finance_company",
        requiredService: "re_pledging",
        preferredContactTime: "afternoon",
        message: "",
        consentAccepted: true,
        locale: "en",
      },
      {
        webhookUrl: "https://hooks.example.com/vk-gold",
        webhookSecret: "test-secret",
      },
      fetchMock as unknown as typeof fetch,
    );

    expect(result.delivered).toBe(true);
    expect(result.provider).toBe("webhook");
    expect(result.referenceId).toMatch(/^VKG-[A-F0-9]{8}$/);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const callInit = fetchMock.mock.calls[0]?.[1] as RequestInit;
    expect((callInit.headers as Record<string, string>)["X-VKGold-Signature"]).toMatch(
      /^[a-f0-9]{64}$/,
    );
  });
});
