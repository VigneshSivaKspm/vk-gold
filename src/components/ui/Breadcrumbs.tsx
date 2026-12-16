import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale, RouteKey } from "@/types";

export interface BreadcrumbTrailItem {
  label: string;
  route?: RouteKey;
  slug?: string;
}

export function Breadcrumbs({
  locale,
  items,
  tone = "on-navy",
}: {
  locale: Locale;
  items: BreadcrumbTrailItem[];
  tone?: "on-navy" | "on-light";
}) {
  const content = getContent(locale);
  const isNavy = tone === "on-navy";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          isNavy ? "text-[#E8D4A2]/80" : "text-[#4B5563]"
        }`}
      >
        <li>
          <Link
            to={getLocalizedPath("home", locale)}
            className={`transition-colors ${
              isNavy ? "hover:text-[#FFFFFF]" : "hover:text-[#081B33]"
            }`}
          >
            {content.navigation.breadcrumbsHome}
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              {item.route && !isLast ? (
                <Link
                  to={getLocalizedPath(item.route, locale, item.slug)}
                  className={`transition-colors ${
                    isNavy ? "hover:text-[#FFFFFF]" : "hover:text-[#081B33]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isNavy ? "text-[#FFFFFF]" : "text-[#081B33] font-semibold"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
