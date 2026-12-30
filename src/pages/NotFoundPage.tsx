import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router";
import { getContent } from "@/content";
import { getLocalizedPath } from "@/lib/routes";
import type { Locale } from "@/types";

export function NotFoundPage({ locale = "en" }: { locale?: Locale }) {
  const content = getContent(locale);
  const t = content.pages.notFound;

  return (
    <section className="flex min-h-[65vh] items-center bg-[#FAF8F3] py-20">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full border border-[#C9A227]/50 bg-[#FFFFFF] px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#9A7414]">
          {t.code}
        </span>

        <h1 className="mt-5 font-display text-4xl font-semibold text-[#081B33] sm:text-5xl">
          {t.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
          {t.description}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
          <Link
            to={getLocalizedPath("home", locale)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#081B33] px-6 py-3 text-sm font-semibold text-[#E8D4A2] transition-colors hover:bg-[#0E2747]"
          >
            <span>{t.homeButton}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            to={getLocalizedPath("education", locale)}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C9A227] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#081B33] transition-colors hover:bg-[#E8D4A2]/30"
          >
            <BookOpen className="h-4 w-4 text-[#9A7414]" aria-hidden="true" />
            <span>{t.educationButton}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
