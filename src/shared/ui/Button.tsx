import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cx } from "../lib/cx";

type ButtonVariant = "primary" | "glass" | "ghost" | "accent";
type ButtonSize = "md" | "sm";

const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2 border border-transparent font-semibold whitespace-nowrap transition-[transform,background,border-color,box-shadow,filter] duration-200 ease-out active:translate-y-0 [&_svg]:size-[1.08em] [&_svg]:shrink-0";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-linear-to-b from-[#6f9fff] to-[#4a7df0] text-white shadow-[0_10px_28px_rgba(77,126,240,.38),inset_0_1px_0_rgba(255,255,255,.25)] hover:-translate-y-0.5 hover:from-[#80adff] hover:to-[#5889f5] hover:shadow-[0_14px_34px_rgba(77,126,240,.5),inset_0_1px_0_rgba(255,255,255,.28)]",
  glass:
    "border-white/20 bg-white/7 text-[#e8f0ff] hover:-translate-y-0.5 hover:border-white/32 hover:bg-white/13",
  ghost:
    "border-white/[.16] bg-white/4 text-[#e8f0ff] hover:-translate-y-0.5 hover:border-white/32 hover:bg-white/13",
  accent:
    "bg-[var(--accent-card)] font-bold text-[#071120] shadow-none hover:brightness-[1.07] hover:shadow-[0_10px_24px_var(--accent-soft)]",
};

const SIZES: Record<ButtonSize, string> = {
  md: "rounded-[14px] px-5 py-3 text-[.95rem] leading-none",
  sm: "rounded-[11px] px-3.5 py-2.5 text-[.86rem] leading-none",
};

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonLinkProps = ButtonStyleProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cx(BASE, VARIANTS[variant], SIZES[size], className)}
      {...rest}
    >
      {children}
    </a>
  );
}

type ButtonProps = ButtonStyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(BASE, VARIANTS[variant], SIZES[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
