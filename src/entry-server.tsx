import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "@/App";
import { getMetadataForPath } from "@/lib/page-metadata";
import { getLocaleFromPathname } from "@/lib/routes";
import { renderHeadHtml } from "@/lib/seo";
import { getAllPrerenderPaths, renderSitemap } from "@/seo/site-files";

export { getAllPrerenderPaths as getPrerenderPaths, renderSitemap };

export const NOT_FOUND_PATH = "/404";

export function render(url: string) {
  const lang = getLocaleFromPathname(url);
  return {
    html: renderToString(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
    ),
    head: renderHeadHtml(getMetadataForPath(url)),
    lang,
  };
}
