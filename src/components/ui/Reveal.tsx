import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { prefersReducedMotionNow } from "@/hooks/useReducedMotionPreference";

interface RevealProps {
  children?: ReactNode;
  className?: string;
  /** Seconds to wait after entering the viewport. */
  delay?: number;
  /** "up" fades and lifts; "grow" extends from the left (for bars and lines). */
  variant?: "up" | "grow";
}

/**
 * Plays a one-time CSS transition when the element scrolls into view.
 * Works directly on the DOM, so it never re-renders, and content stays visible without JavaScript.
 */
export function Reveal({ children, className, delay = 0, variant = "up" }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined" || prefersReducedMotionNow()) {
      return;
    }

    let isFirstReport = true;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        if (node.dataset.reveal) node.dataset.state = "shown";
        observer.disconnect();
      } else if (isFirstReport) {
        // Only hide elements that start off-screen; visible ones never blink.
        node.dataset.reveal = variant;
        node.dataset.state = "pending";
      }
      isFirstReport = false;
    });

    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset.reveal;
      delete node.dataset.state;
    };
  }, [variant]);

  return (
    <div
      ref={ref}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
