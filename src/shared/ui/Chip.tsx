import type { ReactNode } from "react";

import { cx } from "../lib/cx";

interface ChipProps {
  children: ReactNode;
  className?: string;
}

export function Chip({ children, className }: ChipProps) {
  return (
    <li
      className={cx(
        "inline-flex rounded-full border border-white/10 bg-white/[.055] px-2.5 py-[5px] text-[.78rem] leading-[1.15] whitespace-nowrap text-[#dbe6fb]",
        className,
      )}
    >
      {children}
    </li>
  );
}

interface ChipListProps {
  items: readonly string[];
  label?: string;
  className?: string;
}

export function ChipList({ items, label, className }: ChipListProps) {
  return (
    <ul
      aria-label={label}
      className={cx("m-0 flex list-none flex-wrap gap-[7px] p-0", className)}
    >
      {items.map((item) => (
        <Chip key={item}>{item}</Chip>
      ))}
    </ul>
  );
}
