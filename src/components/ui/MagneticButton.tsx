import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { usePointerEffect } from "@/hooks/usePointerEffect";

export type ButtonVariant = "burgundy" | "gold" | "ivory" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  className?: string;
  magnetic?: boolean;
  ariaLabel?: string;
}

interface ActionButtonProps extends BaseProps {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  onClick?: () => void;
}

type MagneticButtonProps = ActionButtonProps | LinkButtonProps;

function getVariantClasses(variant: ButtonVariant): string {
  switch (variant) {
    case "burgundy":
      return "bg-[#420F1D] text-[#FFFCF5] border border-[#C49A45]/45 hover:bg-[#300B15] shadow-[0_12px_28px_-12px_rgba(66,15,29,0.55)]";
    case "gold":
      return "bg-[#FFFCF5] text-[#420F1D] border border-[#C49A45]/75 hover:bg-[#F8F2E7] hover:border-[#855E13] shadow-[0_8px_22px_-12px_rgba(196,154,69,0.35)]";
    case "ivory":
      return "bg-[#FFFCF5] text-[#420F1D] border border-[#E7D1A2] hover:bg-[#F8F2E7] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.35)]";
    case "ghost":
      return "bg-transparent text-[#420F1D] border border-transparent hover:bg-[#F8F2E7]/80";
  }
}

function getSizeClasses(size: "sm" | "md" | "lg"): string {
  switch (size) {
    case "sm":
      return "px-4 py-2 text-sm min-h-[40px]";
    case "md":
      return "px-6 py-3 text-[15px] min-h-[46px]";
    case "lg":
      return "px-7 py-3.5 text-base min-h-[52px]";
  }
}

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = "burgundy",
    size = "md",
    withArrow = true,
    className = "",
    magnetic = true,
    ariaLabel,
  } = props;

  const pointerHandlers = usePointerEffect<HTMLDivElement>(
    (element, { x, y }) => {
      if (!magnetic) return;
      element.style.translate = `${((x - 0.5) * 8).toFixed(1)}px ${((y - 0.5) * 6).toFixed(1)}px`;
    },
    (element) => {
      element.style.translate = "";
    },
  );

  const baseStyles = `group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[0.01em] transition-colors duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#855E13] ${getVariantClasses(
    variant,
  )} ${getSizeClasses(size)} ${className}`;

  const innerContent = (
    <>
      <span className="btn-sheen-overlay" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {withArrow && (
        <ArrowRight
          className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  return (
    <div
      {...pointerHandlers}
      className="inline-block transition-[translate,scale] duration-200 ease-out active:scale-[0.98]"
    >
      {typeof props.href === "string" ? (
        <Link
          to={props.href}
          onClick={props.onClick}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {innerContent}
        </Link>
      ) : (
        <button
          type={props.type ?? "button"}
          onClick={props.onClick}
          disabled={props.disabled || props.loading}
          aria-label={ariaLabel}
          className={`${baseStyles} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {props.loading && (
            <span
              aria-hidden="true"
              className="relative z-10 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            />
          )}
          {innerContent}
        </button>
      )}
    </div>
  );
}
