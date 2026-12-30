import { Info } from "lucide-react";
import { Link } from "react-router";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

/**
 * Rendered visibly on every page above the footer to ensure continuous
 * pre-launch disclosure regardless of entry page.
 */
export function EveryPageDisclaimer({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const notice = content.navigation.everyPageDisclaimer;

  return (
    <aside
      aria-label={content.navigation.nav.disclaimer}
      className="border-t border-[#C9A227]/35 bg-[#FAF8F3] py-4"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#081B33]/85 sm:text-[13px]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7414]"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-[#081B33]">
              {notice.label}{" "}
            </strong>
            {notice.text}
          </p>
        </div>

        <Link
          to={getLocalizedPath("disclaimer", locale)}
          className="shrink-0 rounded-full border border-[#C9A227]/50 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#081B33] transition-colors hover:border-[#081B33] hover:bg-[#081B33] hover:text-[#E8D4A2]"
        >
          {notice.readFull}
        </Link>
      </div>
    </aside>
  );
}
