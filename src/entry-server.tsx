import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "@/App";
import { getMetadataForPath } from "@/lib/page-metadata";
import { getAllRouteKeys, getLocalizedPath } from "@/lib/routes";
import { renderHeadHtml } from "@/lib/seo";

export { renderRobots, renderSitemap } from "@/seo/site-files";

export const NOT_FOUND_PATH = "/404";

export function getPrerenderPaths(): string[] {
  return getAllRouteKeys().map((route) => getLocalizedPath(route, "en"));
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
    lang: "en",
  };
}
