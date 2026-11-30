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
  const markSize = size === "sm" ? "h-10 w-10" : size === "lg" ? "h-16 w-16" : "h-12 w-12";
  const titleSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 select-none sm:gap-3">
      {/* Crown emblem. The artwork has an off-white background: on light surfaces it is
          lifted to pure white and multiplied away; dark surfaces keep it as a tile. */}
      <img
        src="/logo/apple-touch-icon.png"
        alt=""
        width={180}
        height={180}
        className={`${markSize} shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          isLightInk ? "rounded-xl" : "mix-blend-multiply brightness-[1.02]"
        }`}
      />

      <span className="flex flex-col leading-none">
        <span
          className={`${titleSize} whitespace-nowrap font-semibold tracking-[0.09em] ${
            isLightInk ? "text-[#FFFCF5]" : "text-[#4A2F04]"
          }`}
        >
          VK <span className={isLightInk ? "text-[#F9E29A]" : "text-[#8B5A03]"}>GOLD</span>
        </span>
        {showTamilSub && (
          <span
            className={`mt-1 whitespace-nowrap text-[11px] font-medium tracking-wide ${
              isLightInk ? "text-[#F9E29A]/90" : "text-[#5E5751]"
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
