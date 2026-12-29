import { cx } from "../lib/cx";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lead?: string;
  reveal?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  reveal = true,
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cx("max-w-[720px]", reveal && "reveal", className)}
      data-reveal={reveal ? "" : undefined}
    >
      <p className="flex items-center gap-2.5 text-[.78rem] font-bold tracking-[.14em] text-sky uppercase">
        <span
          aria-hidden="true"
          className="h-px w-[22px] bg-current opacity-70"
        />
        {eyebrow}
      </p>
      <h2 className="mt-2.5 mb-3 text-[clamp(1.8rem,3.4vw,2.55rem)] leading-[1.1] font-extrabold tracking-[-.025em] text-balance text-white">
        {title}
      </h2>
      {lead ? (
        <p className="max-w-[660px] text-base leading-[1.65] text-muted">
          {lead}
        </p>
      ) : null}
    </header>
  );
}
