import type { HTMLAttributes, ReactNode } from "react";

interface CollapseProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean;
  children: ReactNode;
}

/** Height transition done by the browser (CSS grid rows), without measuring in JavaScript. */
export function Collapse({ open, children, className = "", ...rest }: CollapseProps) {
  return (
    <div {...rest} className={`collapse-grid ${className}`} data-open={open} inert={!open}>
      <div>{children}</div>
    </div>
  );
}
