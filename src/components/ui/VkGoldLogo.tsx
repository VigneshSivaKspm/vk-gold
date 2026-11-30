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
  const boxSize = size === "sm" ? "h-9 w-9" : size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const titleSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 select-none sm:gap-3">
      {/* Protective Vault Shield + Bullion Emblem */}
      <span
        className={`relative flex ${boxSize} shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
          isLightInk
            ? "border-[#F9E29A]/45 bg-[#2E1D02] shadow-md"
            : "border-[#D5930F]/55 bg-gradient-to-br from-[#7F5305] to-[#2E1D02] shadow-[0_8px_20px_-6px_rgba(74,47,4,0.45)]"
        }`}
      >
        <img
          src="/logo/favicon-32x32.png"
          alt=""
          aria-hidden="true"
          width={24}
          height={24}
          className="h-6 w-6 object-contain"
        />
      </span>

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
