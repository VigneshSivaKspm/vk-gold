import { useEffect } from "react";
import { useLocation } from "react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { getMetadataForPath } from "@/lib/page-metadata";
import { getLocaleFromPathname, matchRouteFromPathname } from "@/lib/routes";
import { applyPageMetadata } from "@/lib/seo";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { renderRouteView } from "@/routes";

export function App() {
  const { pathname } = useLocation();
  const match = matchRouteFromPathname(pathname);
  const locale = match ? match.locale : getLocaleFromPathname(pathname);

  useEffect(() => {
    document.documentElement.lang = locale;
    applyPageMetadata(getMetadataForPath(pathname));
  }, [pathname, locale]);

  return (
    <SiteLayout locale={locale}>
      {match ? (
        renderRouteView({
          route: match.route,
          locale: match.locale,
          slug: match.slug,
        })
      ) : (
        <NotFoundPage locale={locale} />
      )}
    </SiteLayout>
  );
}
