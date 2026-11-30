import type { IncomingMessage, ServerResponse } from "node:http";
import { handleEnquiry } from "./enquiry-handler";

const MAX_BODY_BYTES = 32 * 1024;

function sendJson(
  res: ServerResponse,
  status: number,
  body: unknown,
  headers: Record<string, string> = {},
) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(JSON.stringify(body));
}

function readBody(req: IncomingMessage): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      // Keep draining oversized uploads so the 413 response can still be delivered.
      if (size <= MAX_BODY_BYTES) chunks.push(chunk);
    });
    req.on("end", () =>
      resolve(size > MAX_BODY_BYTES ? null : Buffer.concat(chunks).toString("utf8")),
    );
    req.on("error", reject);
  });
}

/** Bridges a Node HTTP request to the framework-independent enquiry handler. */
export async function handleEnquiryNodeRequest(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  if (req.method !== "POST") {
    sendJson(
      res,
      405,
      { ok: false, code: "VALIDATION_ERROR", message: "Method not allowed." },
      { Allow: "POST" },
    );
    return;
  }

  const body = await readBody(req);
  if (body === null) {
    sendJson(res, 413, {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Request payload is too large.",
    });
    return;
  }

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined || key.startsWith(":")) continue;
    headers.set(key, Array.isArray(value) ? value.join(", ") : value);
  }
  // Without a reverse proxy, rate-limit by the socket address.
  if (!headers.has("x-forwarded-for") && !headers.has("x-real-ip") && req.socket.remoteAddress) {
    headers.set("x-real-ip", req.socket.remoteAddress);
  }

  const response = await handleEnquiry(
    new Request("http://localhost/api/enquiries", { method: "POST", headers, body }),
  );

  res.writeHead(response.status, {
    ...Object.fromEntries(response.headers),
    "Cache-Control": "no-store",
  });
  res.end(await response.text());
}
