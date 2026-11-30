import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { hasDictionary, loadDictionary } from "@/i18n";
import { getMetadataForPath, requiredLocales } from "@/lib/page-metadata";
import { applyPageMetadata } from "@/lib/seo";
import { matchRoute, ROUTES } from "@/routes";

export function App() {
  const { pathname } = useLocation();
  const [, setLoadedCount] = useState(0);
  const ready = requiredLocales(pathname).every(hasDictionary);
  const match = matchRoute(pathname);
  const locale = match?.locale ?? "en";

  // Skip the entrance fade on first load so prerendered content never flashes.
  const [initialPathname] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);
  if (!hasNavigated && pathname !== initialPathname) setHasNavigated(true);

  useEffect(() => {
    if (ready) return;
    let cancelled = false;
    void Promise.all(requiredLocales(pathname).map(loadDictionary)).then(() => {
      if (!cancelled) setLoadedCount((count) => count + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [pathname, ready]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = locale;
    applyPageMetadata(getMetadataForPath(pathname));
  }, [pathname, locale, ready]);

  if (!ready) return null;
  if (!match) return <NotFoundPage />;

  return (
    <SiteLayout locale={locale}>
      <div key={pathname} className={hasNavigated ? "anim-page" : undefined}>
        {ROUTES[match.route].render(locale)}
      </div>
    </SiteLayout>
  );
}
