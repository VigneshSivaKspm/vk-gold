// Writes a static HTML file per English and Tamil route so all pages stay crawlable and fast.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, getPrerenderPaths, renderSitemap, NOT_FOUND_PATH } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = await readFile(path.join(distDir, "index.html"), "utf8");

function toDocument(url) {
  const { html, head, lang } = render(url);
  return template
    .replace('<html lang="en">', () => `<html lang="${lang}">`)
    .replace("<!--app-head-->", () => head)
    .replace("<!--app-html-->", () => html);
}

const paths = getPrerenderPaths();
for (const url of paths) {
  const relativeUrl = url.replace(/^\/+/, "");
  const outFile = relativeUrl
    ? path.join(distDir, relativeUrl, "index.html")
    : path.join(distDir, "index.html");
  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, toDocument(url));
}

await writeFile(path.join(distDir, "404.html"), toDocument(NOT_FOUND_PATH));
await writeFile(path.join(distDir, "sitemap.xml"), renderSitemap());
await rm(ssrDir, { recursive: true, force: true });

console.log(`Prerendered ${paths.length} pages + 404.html + sitemap.xml`);
