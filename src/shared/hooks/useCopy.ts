import { useCallback, useEffect, useRef, useState } from "react";

import { copyText } from "../lib/clipboard";

interface ToastState {
  message: string;
  visible: boolean;
}

/** Копирует значение в буфер и показывает короткий тост. */
export function useCopy() {
  const [toast, setToast] = useState<ToastState>({
    message: "",
    visible: false,
  });
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setToast((previous) => ({ ...previous, visible: false }));
    }, 2200);
  }, []);

  const copy = useCallback(
    (value: string) => {
      copyText(value)
        .then(() => showToast(`Скопировано: ${value}`))
        .catch(() => showToast("Не удалось скопировать — выделите вручную"));
    },
    [showToast],
  );

  return { ...toast, copy };
}
