import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import path from "node:path";
import { promisify } from "node:util";
import zlib from "node:zlib";
import { handleEnquiryNodeRequest } from "./node-adapter";

const DIST_DIR = path.resolve(import.meta.dirname, "../dist");
const PORT = Number(process.env.PORT) || 3000;

const SECURITY_HEADERS: Record<string, string> = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "X-DNS-Prefetch-Control": "on",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; "),
};

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const COMPRESSIBLE = new Set([".html", ".js", ".css", ".json", ".xml", ".txt", ".svg"]);

const brotli = promisify(zlib.brotliCompress);
const gzip = promisify(zlib.gzip);
const compressedCache = new Map<string, Buffer>();

async function isFile(filePath: string): Promise<boolean> {
  try {
    return (await stat(filePath)).isFile();
  } catch {
    return false;
  }
}

/** Maps a URL path to a built file, including prerendered `<route>/index.html` pages. */
async function resolveFile(pathname: string): Promise<string | null> {
  if (pathname.includes("\0")) return null;
  const target = path.join(DIST_DIR, path.normalize(pathname));
  if (target !== DIST_DIR && !target.startsWith(DIST_DIR + path.sep)) return null;
  if (await isFile(target)) return target;
  const indexFile = path.join(target, "index.html");
  return (await isFile(indexFile)) ? indexFile : null;
}

async function sendFile(
  req: IncomingMessage,
  res: ServerResponse,
  filePath: string,
  status: number,
) {
  const ext = path.extname(filePath);
  res.statusCode = status;
  res.setHeader("Content-Type", MIME_TYPES[ext] ?? "application/octet-stream");
  // Hashed build assets never change; everything else is revalidated.
  res.setHeader(
    "Cache-Control",
    filePath.startsWith(path.join(DIST_DIR, "assets") + path.sep)
      ? "public, max-age=31536000, immutable"
      : "no-cache",
  );

  const accepted = String(req.headers["accept-encoding"] ?? "");
  const encoding = !COMPRESSIBLE.has(ext)
    ? null
    : /\bbr\b/.test(accepted)
      ? "br"
      : /\bgzip\b/.test(accepted)
        ? "gzip"
        : null;

  if (encoding) {
    const cacheKey = `${encoding}:${filePath}`;
    let body = compressedCache.get(cacheKey);
    if (!body) {
      const raw = await readFile(filePath);
      // Maximum brotli quality (the default) takes seconds on first request for little gain.
      body =
        encoding === "br"
          ? await brotli(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 } })
          : await gzip(raw);
      compressedCache.set(cacheKey, body);
    }
    res.setHeader("Content-Encoding", encoding);
    res.setHeader("Vary", "Accept-Encoding");
    res.setHeader("Content-Length", body.length);
    res.end(req.method === "HEAD" ? undefined : body);
    return;
  }

  if (req.method === "HEAD") {
    res.end();
    return;
  }
  createReadStream(filePath)
    .on("error", () => res.destroy())
    .pipe(res);
}

async function handle(req: IncomingMessage, res: ServerResponse) {
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    res.setHeader(key, value);
  }

  let pathname: string;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
  } catch {
    res.writeHead(400).end("Bad request");
    return;
  }

  if (pathname === "/api/enquiries") {
    await handleEnquiryNodeRequest(req, res);
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
    return;
  }

  const filePath = await resolveFile(pathname);
  if (filePath) {
    await sendFile(req, res, filePath, 200);
    return;
  }

  await sendFile(req, res, path.join(DIST_DIR, "404.html"), 404);
}

createServer((req, res) => {
  handle(req, res).catch((error: unknown) => {
    console.error(error);
    if (!res.headersSent) res.writeHead(500);
    res.end("Internal server error");
  });
}).listen(PORT, () => {
  console.log(`VK GOLD server running at http://localhost:${PORT}`);
});
