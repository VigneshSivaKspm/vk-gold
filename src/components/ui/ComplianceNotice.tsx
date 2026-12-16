import { AlertCircle } from "lucide-react";

interface ComplianceNoticeProps {
  title: string;
  body: string;
  tone?: "cream" | "white" | "navy";
  className?: string;
}

export function ComplianceNotice({
  title,
  body,
  tone = "cream",
  className = "",
}: ComplianceNoticeProps) {
  const containerStyles =
    tone === "navy"
      ? "border-[#C9A227]/50 bg-[#0E2747] text-[#FAF8F3]"
      : tone === "white"
        ? "border-[#C9A227]/45 bg-[#FFFFFF] text-[#081B33]"
        : "border-[#C9A227]/45 bg-[#FAF8F3] text-[#081B33]";

  const bodyStyles =
    tone === "navy" ? "text-[#E8D4A2]/90" : "text-[#4B5563]";

  return (
    <div
      role="note"
      className={`flex items-start gap-3.5 rounded-2xl border p-5 sm:p-6 ${containerStyles} ${className}`}
    >
      <AlertCircle
        className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A227]"
        aria-hidden="true"
      />
      <div>
        <div className="text-sm font-semibold tracking-wide sm:text-base">{title}</div>
        <p className={`mt-1 text-xs leading-relaxed sm:text-sm ${bodyStyles}`}>
          {body}
        </p>
      </div>
    </div>
  );
}
