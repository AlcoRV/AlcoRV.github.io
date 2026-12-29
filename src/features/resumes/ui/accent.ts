import type { CSSProperties } from "react";

import { RESUME_ACCENTS, type ResumeAccent } from "../model/resumes";

/** CSS-переменные акцента для карточки и модалки резюме. */
export function resumeAccentStyle(id: ResumeAccent): CSSProperties {
  const accent = RESUME_ACCENTS[id];
  return {
    "--accent-card": accent.card,
    "--accent-soft": accent.soft,
  } as CSSProperties;
}
