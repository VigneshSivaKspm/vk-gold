import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "burgundy";
  badgeSlot?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  badgeSlot,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isBurgundy = theme === "burgundy";

  return (
    <div
      className={`flex flex-col ${isCenter ? "items-center text-center mx-auto max-w-3xl" : "items-start max-w-3xl"}`}
    >
      <div className="mb-3 inline-flex flex-wrap items-center gap-2.5">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
            isBurgundy
              ? "border-[#E7D1A2]/35 bg-[#300B15]/80 text-[#E7D1A2]"
              : "border-[#C49A45]/45 bg-[#F8F2E7] text-[#420F1D]"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#C49A45]"
          />
          {eyebrow}
        </span>
        {badgeSlot}
      </div>

      <h2
        className={`font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem] ${
          isBurgundy ? "text-[#FFFCF5]" : "text-[#420F1D]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isBurgundy ? "text-[#F8F2E7]/90" : "text-[#5E5751]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
