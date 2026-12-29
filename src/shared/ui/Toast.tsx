import { cx } from "../lib/cx";

interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cx(
        "fixed bottom-6 left-1/2 z-[100] max-w-[calc(100%-32px)] -translate-x-1/2 rounded-xl border border-[#7db2ff]/35 bg-[#0c1428]/94 px-4.5 py-3 text-[.9rem] text-[#eef4ff] shadow-[0_16px_40px_rgba(0,0,0,.45)] transition-[opacity,translate] duration-250",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-5 opacity-0",
      )}
    >
      {message}
    </div>
  );
}
