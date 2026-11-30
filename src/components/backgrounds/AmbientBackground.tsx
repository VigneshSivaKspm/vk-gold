export type BackgroundVariant = "hero" | "contour" | "mesh" | "vault" | "burgundy";

interface AmbientBackgroundProps {
  variant?: BackgroundVariant;
  className?: string;
}

/** Purely static decoration: radial gradients are already soft, so no blur filter is needed. */
export function AmbientBackground({ variant = "mesh", className = "" }: AmbientBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Subtle luxury radial gradient mesh */}
      {variant === "hero" && (
        <>
          <div
            className="absolute -top-32 -right-24 h-[520px] w-[520px] rounded-full opacity-55"
            style={{
              background:
                "radial-gradient(circle, rgba(231,209,162,0.52) 0%, rgba(248,242,231,0.18) 58%, transparent 75%)",
            }}
          />
          <div
            className="absolute -bottom-36 -left-24 h-[460px] w-[460px] rounded-full opacity-45"
            style={{
              background:
                "radial-gradient(circle, rgba(196,154,69,0.2) 0%, rgba(231,209,162,0.12) 55%, transparent 76%)",
            }}
          />
          {/* Subtle rotating geometric compass rings */}
          <svg
            className="absolute top-12 right-[6%] h-[540px] w-[540px] opacity-[0.16]"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle
              cx="200"
              cy="200"
              r="185"
              stroke="#C49A45"
              strokeWidth="0.75"
              strokeDasharray="6 10"
            />
            <circle cx="200" cy="200" r="140" stroke="#855E13" strokeWidth="0.6" />
          </svg>
        </>
      )}

      {variant === "contour" && (
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.28]"
          preserveAspectRatio="none"
          viewBox="0 0 1440 700"
          fill="none"
        >
          <path
            d="M-60 180 C 280 90, 540 280, 920 170 C 1180 95, 1340 210, 1520 140"
            stroke="url(#contourGold)"
            strokeWidth="1"
          />
          <path
            d="M-60 360 C 310 260, 620 430, 960 310 C 1200 225, 1360 350, 1520 280"
            stroke="url(#contourGold)"
            strokeWidth="0.85"
          />
          <path
            d="M-60 540 C 340 450, 650 610, 1020 480 C 1250 405, 1380 515, 1520 460"
            stroke="url(#contourGold)"
            strokeWidth="0.7"
          />
          <defs>
            <linearGradient id="contourGold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C49A45" stopOpacity="0" />
              <stop offset="35%" stopColor="#C49A45" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#855E13" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#C49A45" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {variant === "mesh" && (
        <>
          <div
            className="absolute top-0 right-1/4 h-[360px] w-[480px] rounded-full opacity-35"
            style={{
              background:
                "radial-gradient(circle, rgba(231,209,162,0.45) 0%, transparent 72%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #855e13 1px, transparent 1px), linear-gradient(to bottom, #855e13 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </>
      )}

      {variant === "vault" && (
        <svg
          className="absolute -right-28 top-1/2 h-[640px] w-[640px] -translate-y-1/2 opacity-[0.16]"
          viewBox="0 0 500 500"
          fill="none"
        >
          <circle cx="250" cy="250" r="225" stroke="#C49A45" strokeWidth="1" strokeDasharray="3 9" />
          <circle cx="250" cy="250" r="175" stroke="#420F1D" strokeWidth="0.7" />
          <circle cx="250" cy="250" r="125" stroke="#C49A45" strokeWidth="0.8" strokeDasharray="10 6" />
        </svg>
      )}

      {variant === "burgundy" && (
        <>
          <div
            className="absolute -top-28 left-1/4 h-[420px] w-[420px] rounded-full opacity-35"
            style={{
              background:
                "radial-gradient(circle, rgba(196,154,69,0.38) 0%, rgba(231,209,162,0.08) 55%, transparent 75%)",
            }}
          />
          <div
            className="absolute -bottom-32 right-1/5 h-[380px] w-[380px] rounded-full opacity-25"
            style={{
              background:
                "radial-gradient(circle, rgba(231,209,162,0.32) 0%, transparent 75%)",
            }}
          />
          <svg
            className="absolute -left-28 -top-28 h-[420px] w-[420px] opacity-20"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle
              cx="200"
              cy="200"
              r="175"
              stroke="#E7D1A2"
              strokeWidth="0.8"
              strokeDasharray="6 12"
            />
            <circle cx="200" cy="200" r="130" stroke="#C49A45" strokeWidth="0.6" />
          </svg>
        </>
      )}
    </div>
  );
}
