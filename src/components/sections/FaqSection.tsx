import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { getDictionary } from "@/i18n";
import { getLocalizedPath } from "@/lib/routes";
import { Collapse } from "@/components/ui/Collapse";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/types";

export function FaqSection({
  locale,
  searchable = false,
  showAllLink = true,
}: {
  locale: Locale;
  searchable?: boolean;
  showAllLink?: boolean;
}) {
  const dict = getDictionary(locale);
  const t = dict.home.faq;

  const [openId, setOpenId] = useState<string | null>(t.items[0]?.id ?? null);
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return t.items;
    return t.items.filter(
      (item) =>
        item.question.toLowerCase().includes(trimmed) ||
        item.answer.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed),
    );
  }, [query, t.items]);

  return (
    <section className="relative bg-[#FFFCF5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.heading}
            description={t.intro}
          />
          {showAllLink && (
            <MagneticButton
              variant="gold"
              size="sm"
              href={getLocalizedPath("faq", locale)}
              className="shrink-0"
            >
              {t.viewAllFaq}
            </MagneticButton>
          )}
        </div>

        {searchable && (
          <div className="relative mt-8">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B5A03]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full rounded-2xl border border-[#D5930F]/45 bg-[#F8F2E7]/65 py-3 pl-11 pr-4 text-sm text-[#201C1A] placeholder:text-[#716A64] focus:border-[#7F5305] focus:bg-[#FFFCF5] focus:outline-none focus:ring-2 focus:ring-[#D5930F]/30"
            />
          </div>
        )}

        <div className="mt-8 space-y-3">
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-[#D5930F]/30 bg-[#F8F2E7] p-6 text-center text-sm text-[#5E5751]">
              {t.emptySearch}
            </div>
          ) : (
            filteredItems.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#7F5305] bg-[#F8F2E7]"
                      : "border-[#D5930F]/35 bg-[#FFFCF5] hover:border-[#D5930F]"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                        <span className="w-fit rounded-full border border-[#D5930F]/45 bg-[#FFFCF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#8B5A03]">
                          {item.category}
                        </span>
                        <span className="text-base font-semibold text-[#4A2F04]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#8B5A03] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#4A2F04]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <Collapse open={isOpen} id={panelId} role="region" aria-labelledby={buttonId}>
                        <div className="border-t border-[#D5930F]/25 px-5 pb-5 pt-3 text-sm leading-relaxed text-[#201C1A] sm:px-6">
                          {item.answer}
                        </div>
                  </Collapse>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
