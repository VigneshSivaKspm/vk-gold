import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "@/App";
import { registerDictionary } from "@/i18n";
import { enDictionary } from "@/i18n/en";
import { taDictionary } from "@/i18n/ta";
import { getMetadataForPath } from "@/lib/page-metadata";
import { getAllRouteKeys, getLocalizedPath } from "@/lib/routes";
import { renderHeadHtml } from "@/lib/seo";
import { matchRoute } from "@/routes";

export { renderRobots, renderSitemap } from "@/seo/site-files";

registerDictionary("en", enDictionary);
registerDictionary("ta", taDictionary);

export const NOT_FOUND_PATH = "/404";

export function getPrerenderPaths(): string[] {
  return getAllRouteKeys().flatMap((route) => [
    getLocalizedPath(route, "en"),
    getLocalizedPath(route, "ta"),
  ]);
}

export function render(url: string) {
  return {
    html: renderToString(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
    ),
    head: renderHeadHtml(getMetadataForPath(url)),
    lang: matchRoute(url)?.locale ?? "en",
  };
}
