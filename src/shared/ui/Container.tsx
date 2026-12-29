import type { ReactNode } from "react";

import { cx } from "../lib/cx";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cx(
        "mx-auto w-[min(1160px,calc(100%-48px))] max-[680px]:w-[min(1160px,calc(100%-32px))]",
        className,
      )}
    >
      {children}
    </div>
  );
}
