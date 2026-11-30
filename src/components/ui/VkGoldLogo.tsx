import type { Locale } from "@/types";

interface VkGoldLogoProps {
  locale?: Locale;
  variant?: "dark-ink" | "light-ink";
  compactSub?: boolean;
  size?: "sm" | "md" | "lg";
}

export function VkGoldLogo({
  variant = "dark-ink",
  compactSub = false,
  size = "md",
}: VkGoldLogoProps) {
  const isLightInk = variant === "light-ink";
  const markSize = size === "sm" ? "h-11 w-11" : size === "lg" ? "h-16 w-16" : "h-14 w-14";
  const titleSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2 select-none sm:gap-2.5">
      {/* Logo only, with no frame. The artwork has an off-white background: on light
          surfaces it is lifted to pure white and multiplied away. */}
      <img
        src="/logo/apple-touch-icon.png"
        alt=""
        width={180}
        height={180}
        className={`${markSize} shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 ${
          isLightInk ? "rounded-xl" : "mix-blend-multiply brightness-[1.02]"
        }`}
      />

      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-bold tracking-[0.09em] ${titleSize} ${
            isLightInk ? "text-[#FFFCF5]" : "text-[#4A2F04]"
          }`}
        >
          VK <span className={isLightInk ? "text-[#F9E29A]" : "text-[#8B5A03]"}>GOLD</span>
        </span>
        {!compactSub && (
          <span
            className={`mt-1 whitespace-nowrap text-[11px] font-medium tracking-wide ${
              isLightInk ? "text-[#F9E29A]/90" : "text-[#5E5751]"
            }`}
          >
            Financial Assistance
          </span>
        )}
      </span>
    </span>
  );
}
