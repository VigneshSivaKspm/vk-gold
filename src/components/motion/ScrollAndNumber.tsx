import { useEffect, useRef, useState } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { useScrollFrame } from "@/hooks/useScrollFrame";

export function TopScrollIndicator() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useScrollFrame(() => {
    const bar = barRef.current;
    if (!bar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
    bar.style.transform = `scaleX(${progress})`;
  });

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#420F1D] via-[#C49A45] to-[#E7D1A2]"
      style={{ transform: "scaleX(0)" }}
    />
  );
}

export function AnimatedNumber({
  value,
  formatter,
  className = "",
}: {
  value: number;
  formatter: (val: number) => string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [displayValue, setDisplayValue] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    const startValue = currentRef.current;
    const delta = value - startValue;
    let rafId = 0;

    if (prefersReducedMotion || Math.abs(delta) < 1) {
      rafId = window.requestAnimationFrame(() => {
        currentRef.current = value;
        setDisplayValue(value);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    const duration = 300;
    const startTime = performance.now();

    const step = () => {
      const elapsed = Math.max(0, Math.min(1, (performance.now() - startTime) / duration));
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const next = startValue + delta * eased;
      currentRef.current = next;
      setDisplayValue(next);
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        currentRef.current = value;
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, value]);

  return <span className={className}>{formatter(Math.round(displayValue))}</span>;
}
