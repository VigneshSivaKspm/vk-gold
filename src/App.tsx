import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { getMetadataForPath } from "@/lib/page-metadata";
import { applyPageMetadata } from "@/lib/seo";
import { matchRoute, ROUTES } from "@/routes";

export function App() {
  const { pathname } = useLocation();
  const match = matchRoute(pathname);
  const locale = "en" as const;

  // Skip the entrance fade on first load so prerendered content never flashes.
  const [initialPathname] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);
  if (!hasNavigated && pathname !== initialPathname) setHasNavigated(true);

  useEffect(() => {
    document.documentElement.lang = locale;
    applyPageMetadata(getMetadataForPath(pathname));
  }, [pathname, locale]);

  if (!match) return <NotFoundPage />;

  return (
    <SiteLayout locale={locale}>
      <div key={pathname} className={hasNavigated ? "anim-page" : undefined}>
        {ROUTES[match.route].render(locale)}
      </div>
    </SiteLayout>
  );
}
