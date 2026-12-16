import { brandConfig } from "@/config/brand";
import { getContent } from "@/content";
import type { Locale } from "@/types";

interface BrandLogoProps {
  locale: Locale;
  variant?: "on-light" | "on-navy";
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  locale,
  variant = "on-light",
  showSubtitle = true,
  size = "md",
}: BrandLogoProps) {
  const content = getContent(locale);
  const isNavy = variant === "on-navy";

  const iconSize =
    size === "sm" ? "h-10 w-10" : size === "lg" ? "h-14 w-14" : "h-11 w-11";
  const wordSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${
          isNavy
            ? "rounded-xl bg-[#FAF8F3] p-1 ring-1 ring-[#C9A227]/45 shadow-sm"
            : ""
        }`}
      >
        <img
          src="/logo/apple-touch-icon.png"
          alt={`${brandConfig.brandName} emblem`}
          width={180}
          height={180}
          className={`${iconSize} object-contain transition-transform duration-300 group-hover:scale-105 ${
            isNavy ? "" : "mix-blend-multiply"
          }`}
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display whitespace-nowrap font-bold tracking-[0.08em] ${wordSize} ${
            isNavy ? "text-[#FFFFFF]" : "text-[#081B33]"
          }`}
        >
          VK <span className={isNavy ? "text-[#E8D4A2]" : "text-[#9A7414]"}>GOLD</span>
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 whitespace-nowrap text-[10.5px] font-medium tracking-wide ${
              isNavy ? "text-[#E8D4A2]/85" : "text-[#4B5563]"
            }`}
          >
            {content.navigation.brandSubtitle}
          </span>
        )}
      </span>
    </span>
  );
}
