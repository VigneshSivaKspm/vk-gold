import { createEnquirySchema } from "@/lib/validation/enquiry";
import type { EnquiryApiResponse } from "@/types";
import { deliverEnquiry, isEnquiryBackendConfigured } from "./enquiry-adapter";
import { checkAndRecordDuplicateFingerprint, checkAndRecordRateLimit } from "./rate-limit";

function jsonResponse(body: EnquiryApiResponse, init?: ResponseInit): Response {
  return Response.json(body, init);
}

function getClientIdentifier(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local-client";
}

export async function handleEnquiry(request: Request): Promise<Response> {
  let body: Record<string, unknown>;

  try {
    const parsed = (await request.json()) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonResponse(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Invalid request payload.",
        },
        { status: 400 },
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Malformed JSON payload.",
      },
      { status: 400 },
    );
  }

  // Honeypot spam filter check
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return jsonResponse(
      {
        ok: false,
        code: "SPAM_DETECTED",
        message: "Submission rejected by automated spam protection.",
      },
      { status: 400 },
    );
  }

  const schema = createEnquirySchema();
  const validation = schema.safeParse(body);

  if (!validation.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of validation.error.issues) {
      const path = issue.path[0];
      if (typeof path === "string" && !fieldErrors[path]) {
        fieldErrors[path] = issue.message;
      }
    }

    return jsonResponse(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const clientKey = getClientIdentifier(request);
  const rateLimit = checkAndRecordRateLimit(clientKey);
  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: `Too many enquiry requests. Please try again in ${rateLimit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  const payload = validation.data;
  const fingerprint = `${payload.mobileNumber}:${payload.requiredService}:${payload.cityOrDistrict.toLowerCase()}`;
  const duplicate = checkAndRecordDuplicateFingerprint(fingerprint);
  if (duplicate.isDuplicate) {
    return jsonResponse(
      {
        ok: false,
        code: "DUPLICATE_SUBMISSION",
        message:
          "An enquiry with these details was already submitted recently. Please wait a few minutes before resending.",
      },
      { status: 409 },
    );
  }

  if (!isEnquiryBackendConfigured()) {
    return jsonResponse(
      {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        message:
          "Lead delivery backend (webhook or email integration) is not configured in this environment yet.",
      },
      { status: 503 },
    );
  }

  const delivery = await deliverEnquiry(payload);
  if (!delivery.delivered) {
    return jsonResponse(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "Unable to dispatch your consultation enquiry right now. Please try again shortly.",
      },
      { status: 502 },
    );
  }

  return jsonResponse(
    {
      ok: true,
      code: "ENQUIRY_SUBMITTED",
      referenceId: delivery.referenceId,
      message:
        "Your consultation enquiry has been submitted successfully. Our team will reach out during your preferred time window.",
    },
    { status: 201 },
  );
}
