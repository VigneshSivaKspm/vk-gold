import { Clock } from "lucide-react";

interface StatusBadgeProps {
  label: string;
  tone?: "on-navy" | "on-light";
  className?: string;
}

export function StatusBadge({
  label,
  tone = "on-navy",
  className = "",
}: StatusBadgeProps) {
  const styles =
    tone === "on-navy"
      ? "border-[#C9A227]/60 bg-[#0E2747] text-[#E8D4A2]"
      : "border-[#C9A227]/55 bg-[#FAF8F3] text-[#081B33]";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide ${styles} ${className}`}
    >
      <Clock
        className={`h-3.5 w-3.5 shrink-0 ${
          tone === "on-navy" ? "text-[#C9A227]" : "text-[#9A7414]"
        }`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
