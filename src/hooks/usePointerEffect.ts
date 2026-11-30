import { useCallback, useEffect, useRef, type PointerEvent } from "react";
import { prefersReducedMotionNow } from "@/hooks/useReducedMotionPreference";

interface PointerPosition {
  /** Pointer position inside the element, from 0 to 1. */
  x: number;
  y: number;
}

/**
 * Mouse-follow effects written straight to the DOM, at most once per frame,
 * so moving the pointer never re-renders React.
 */
export function usePointerEffect<T extends HTMLElement>(
  onMove: (element: T, position: PointerPosition) => void,
  onLeave: (element: T) => void,
) {
  const frame = useRef(0);

  useEffect(() => () => window.cancelAnimationFrame(frame.current), []);

  const onPointerMove = useCallback(
    (event: PointerEvent<T>) => {
      if (event.pointerType !== "mouse" || prefersReducedMotionNow()) return;
      const element = event.currentTarget;
      const { clientX, clientY } = event;
      window.cancelAnimationFrame(frame.current);
      frame.current = window.requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        onMove(element, {
          x: (clientX - rect.left) / rect.width,
          y: (clientY - rect.top) / rect.height,
        });
      });
    },
    [onMove],
  );

  const onPointerLeave = useCallback(
    (event: PointerEvent<T>) => {
      window.cancelAnimationFrame(frame.current);
      onLeave(event.currentTarget);
    },
    [onLeave],
  );

  return { onPointerMove, onPointerLeave };
}
