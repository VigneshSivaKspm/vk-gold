import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";
import { prefersReducedMotionNow } from "@/hooks/useReducedMotionPreference";

/** Reproduces normal page scrolling for client-side navigation. */
export function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const isFirstRender = useRef(true);

  useEffect(() => {
    const remember = () => positions.current.set(location.key, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, [location.key]);

  useLayoutEffect(() => {
    // The browser already handles scrolling on the initial document load.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (navigationType === "POP") {
      window.scrollTo(0, positions.current.get(location.key) ?? 0);
      return;
    }

    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({
        behavior: prefersReducedMotionNow() ? "auto" : "smooth",
      });
      return;
    }

    window.scrollTo(0, 0);
  }, [location.key, location.hash, navigationType]);

  return null;
}
