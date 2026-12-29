import { cx } from "../../../shared/lib/cx";
import { ChipList } from "../../../shared/ui/Chip";
import { Icon } from "../../../shared/ui/Icon";
import {
  ACCENT_STRIPE,
  ARTICLE_CARD_LIFT,
  CARD_SURFACE,
} from "../../../shared/ui/surfaces";
import type { ResumeItem } from "../model/resumes";
import { resumeAccentStyle } from "./accent";

interface ResumeCardProps {
  resume: ResumeItem;
  onOpen: (trigger: HTMLButtonElement) => void;
}

export function ResumeCard({ resume, onOpen }: ResumeCardProps) {
  return (
    <article
      className={cx(
        "group reveal relative flex flex-col overflow-hidden rounded-[22px] px-6 pt-[26px] pb-[22px] focus-within:border-[var(--accent-card)] focus-within:shadow-[0_26px_56px_rgba(2,8,22,.46)] hover:border-[var(--accent-card)] max-[680px]:px-[18px] max-[680px]:py-[22px]",
        CARD_SURFACE,
        ARTICLE_CARD_LIFT,
      )}
      style={resumeAccentStyle(resume.id)}
      data-reveal
    >
      <span aria-hidden="true" className={ACCENT_STRIPE} />

      <div className="mb-[15px] flex items-center justify-between gap-2.5 text-[.74rem] tracking-[.08em] text-muted uppercase">
        <span className="font-bold text-[var(--accent-card)]">
          {resume.num}
        </span>
        <a
          href={resume.pdf}
          download
          aria-label={`Скачать PDF: ${resume.fullTitle}`}
          title="Скачать PDF"
          className="relative z-[2] inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-white/4 px-[9px] py-[3px] tracking-[.04em] whitespace-nowrap text-muted no-underline transition-colors hover:border-[var(--accent-card)] hover:text-white"
        >
          <Icon name="download" className="size-3.5" />
          PDF · 2 стр.
        </a>
      </div>

      <h3 className="m-0 text-[1.24rem] leading-[1.22] font-bold tracking-[-.01em] text-white">
        {resume.title}
        <span className="mt-1.5 block text-[.8rem] font-bold tracking-[.07em] text-[var(--accent-card)] uppercase">
          {resume.tech}
        </span>
      </h3>

      <p className="mt-3 text-[.93rem] leading-[1.58] text-muted">
        {resume.description}
      </p>

      <ChipList
        items={resume.chips}
        label="Ключевые технологии"
        className="mt-4"
      />

      <div className="mt-auto flex pt-5 max-[680px]:flex-col">
        <span
          aria-hidden="true"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-[11px] bg-[var(--accent-card)] px-3.5 py-2.5 text-[.86rem] leading-none font-bold text-[#071120] transition-[filter,box-shadow] group-hover:shadow-[0_10px_24px_var(--accent-soft)] group-hover:brightness-[1.06]"
        >
          Открыть резюме <span>→</span>
        </span>
      </div>

      <button
        type="button"
        onClick={(event) => onOpen(event.currentTarget)}
        aria-haspopup="dialog"
        aria-label={`Открыть резюме: ${resume.fullTitle}`}
        className="absolute inset-0 z-[1] cursor-pointer rounded-[22px] focus-visible:outline-none"
      />
    </article>
  );
}
