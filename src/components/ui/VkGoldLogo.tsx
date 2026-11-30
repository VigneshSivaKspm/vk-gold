import type { Locale } from "@/types";

interface VkGoldLogoProps {
  locale: Locale;
  variant?: "dark-ink" | "light-ink";
  showTamilSub?: boolean;
  compactSub?: boolean;
  size?: "sm" | "md" | "lg";
}

export function VkGoldLogo({
  locale,
  variant = "dark-ink",
  showTamilSub = true,
  compactSub = false,
  size = "md",
}: VkGoldLogoProps) {
  const isLightInk = variant === "light-ink";
  const boxSize = size === "sm" ? "h-9 w-9" : size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const titleSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 select-none sm:gap-3">
      {/* Protective Vault Shield + Bullion Emblem */}
      <span
        className={`relative flex ${boxSize} shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
          isLightInk
            ? "border-[#E7D1A2]/45 bg-[#300B15] shadow-md"
            : "border-[#C49A45]/55 bg-gradient-to-br from-[#420F1D] to-[#300B15] shadow-[0_8px_20px_-6px_rgba(66,15,29,0.45)]"
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 4L33 9.2V19.6C33 27.6 27.4 33.8 20 36C12.6 33.8 7 27.6 7 19.6V9.2L20 4Z"
            stroke="#E7D1A2"
            strokeWidth="1.5"
            fill="rgba(196, 154, 69, 0.12)"
          />
          <path
            d="M13 15.5L17.4 25L21.5 15.5M23.5 15.5V25M23.5 20.5L28 15.5M24.8 19.2L28.5 25"
            stroke="#FFFCF5"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="13"
            y1="28.2"
            x2="27"
            y2="28.2"
            stroke="#C49A45"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif ${titleSize} whitespace-nowrap font-semibold tracking-[0.09em] ${
            isLightInk ? "text-[#FFFCF5]" : "text-[#420F1D]"
          }`}
        >
          VK <span className={isLightInk ? "text-[#E7D1A2]" : "text-[#855E13]"}>GOLD</span>
        </span>
        {showTamilSub && (
          <span
            className={`mt-1 whitespace-nowrap text-[11px] font-medium tracking-wide ${
              isLightInk ? "text-[#E7D1A2]/90" : "text-[#5E5751]"
            }`}
          >
            {locale === "ta" || compactSub
              ? "வி கே கோல்டு"
              : "வி கே கோல்டு · Financial Assistance"}
          </span>
        )}
      </span>
    </span>
  );
}
