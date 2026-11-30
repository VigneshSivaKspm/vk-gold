import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { getDictionary } from "@/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale, TestimonialItem } from "@/types";

interface TestimonialsSectionProps {
  locale: Locale;
  items?: TestimonialItem[];
}

export function TestimonialsSection({
  locale,
  items = brandConfig.verifiedTestimonials,
}: TestimonialsSectionProps) {
  const dict = getDictionary(locale);
  const t = dict.home.testimonials;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = items.length;

  useEffect(() => {
    if (count <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [count, paused]);

  // Hide public testimonial section until genuine, verified testimonials are supplied
  if (count === 0) {
    return null;
  }

  const currentItem = items[index % count];
  if (!currentItem) return null;

  return (
    <section className="relative bg-[#FFFCF5] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.heading}
          align="center"
        />

        <div className="mt-10 rounded-3xl border border-[#C49A45]/45 bg-[#F8F2E7] p-6 shadow-sm sm:p-10">
          <div className="flex items-center justify-between">
            <Quote className="h-8 w-8 text-[#C49A45]" aria-hidden="true" />
            {count > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? t.playLabel : t.pauseLabel}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#FFFCF5] text-[#420F1D]"
                >
                  {paused ? (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev - 1 + count) % count)}
                  aria-label={t.prevLabel}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#FFFCF5] text-[#420F1D]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev + 1) % count)}
                  aria-label={t.nextLabel}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#FFFCF5] text-[#420F1D]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

            <div key={currentItem.id} className="anim-fade-up mt-6">
              <blockquote className="font-serif text-xl leading-relaxed text-[#420F1D] sm:text-2xl">
                “{locale === "ta" ? currentItem.quoteTa : currentItem.quoteEn}”
              </blockquote>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                <span className="font-bold text-[#420F1D]">
                  {currentItem.customerName}
                </span>
                <span className="text-[#855E13]">·</span>
                <span className="text-[#5E5751]">{currentItem.location}</span>
                <span className="rounded-full border border-[#C49A45]/40 bg-[#FFFCF5] px-2.5 py-0.5 text-xs font-medium text-[#855E13]">
                  {currentItem.serviceUsed}
                </span>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
