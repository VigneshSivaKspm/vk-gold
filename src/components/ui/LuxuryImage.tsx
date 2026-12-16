import { useState } from "react";

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  eager?: boolean;
  caption?: string;
}

export function LuxuryImage({
  src,
  alt,
  className = "",
  aspectClass = "aspect-[4/3]",
  eager = false,
  caption,
}: LuxuryImageProps) {
  const [loaded, setLoaded] = useState(eager);

  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl border border-[#C9A227]/35 bg-[#081B33] shadow-[0_24px_50px_-24px_rgba(8,27,51,0.35)] ${className}`}
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding={eager ? "sync" : "async"}
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-[1.03] ${
            loaded ? "opacity-100" : "opacity-95"
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081B33]/35 via-transparent to-transparent"
        />
      </div>
      {caption && (
        <figcaption className="border-t border-[#C9A227]/25 bg-[#081B33] px-4 py-2.5 text-xs font-medium text-[#E8D4A2]/90">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
