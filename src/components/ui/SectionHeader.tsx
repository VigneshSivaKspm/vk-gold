interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "on-light" | "on-navy";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "on-light",
  className = "",
}: SectionHeaderProps) {
  const isNavy = tone === "on-navy";
  const alignClasses =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-3xl flex-col ${alignClasses} ${className}`}>
      <span
        className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] ${
          isNavy ? "text-[#E8D4A2]" : "text-[#9A7414]"
        }`}
      >
        <span
          className={`h-px w-6 ${isNavy ? "bg-[#C9A227]" : "bg-[#C9A227]"}`}
          aria-hidden="true"
        />
        {eyebrow}
      </span>

      <h2
        className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.18] ${
          isNavy ? "text-[#FFFFFF]" : "text-[#081B33]"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
            isNavy ? "text-[#E8D4A2]/85" : "text-[#4B5563]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
