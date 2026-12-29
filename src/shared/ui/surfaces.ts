/** Общие классы стеклянных поверхностей и карточек (blur оставлен только на hero, навигации и модалке). */
export const CARD_SURFACE =
  "border border-line bg-linear-to-b from-white/[.085] to-white/[.045] shadow-[0_18px_40px_rgba(2,8,22,.28)] transition-[transform,border-color,box-shadow] duration-250";

export const CARD_LIFT =
  "hover:-translate-y-[3px] hover:shadow-[0_24px_52px_rgba(2,8,22,.4)]";

export const ARTICLE_CARD_LIFT =
  "hover:-translate-y-1 hover:shadow-[0_26px_56px_rgba(2,8,22,.46)]";

export const PANEL_SURFACE =
  "border border-line bg-linear-to-b from-white/[.075] to-white/[.035] shadow-[0_18px_40px_rgba(2,8,22,.28)]";

export const ACCENT_STRIPE =
  "absolute inset-x-0 top-0 h-[3px] bg-linear-to-r from-[var(--accent-card)] to-transparent";
