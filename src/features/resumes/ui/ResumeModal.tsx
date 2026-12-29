import { useEffect, useRef, type ReactNode } from "react";

import { SITE } from "../../../shared/config/site";
import { cx } from "../../../shared/lib/cx";
import { ButtonLink } from "../../../shared/ui/Button";
import { Icon } from "../../../shared/ui/Icon";
import type { ResumeItem } from "../model/resumes";
import { resumeAccentStyle } from "./accent";

function ModalHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={cx(
        "mb-2.5 border-b border-white/10 pb-1.5 text-[.74rem] font-bold tracking-[.14em] text-[var(--accent-card)] uppercase",
        className,
      )}
    >
      {children}
    </h3>
  );
}

interface ResumeModalProps {
  resume: ResumeItem | null;
  onClose: () => void;
}

/** Модалка с полным резюме поверх карточки. Нативный <dialog>: фокус-трап и Escape из коробки. */
export function ResumeModal({ resume, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !resume) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [resume]);

  if (!resume) return null;

  const { detail } = resume;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[min(900px,calc(100dvh-40px))] w-[min(920px,calc(100%-32px))] overflow-hidden rounded-[26px] border border-white/16 bg-[#0b1428] p-0 text-ink shadow-[0_40px_120px_rgba(0,0,0,.7)] backdrop:bg-[#02060f]/85 open:flex open:flex-col max-[680px]:m-0 max-[680px]:h-dvh max-[680px]:max-h-none max-[680px]:w-screen max-[680px]:max-w-none max-[680px]:rounded-none max-[680px]:border-0"
      style={resumeAccentStyle(resume.id)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[var(--accent-card)] to-transparent"
      />

      <header className="relative shrink-0 border-b border-white/10 bg-[linear-gradient(135deg,rgba(125,178,255,.10),rgba(255,255,255,.02)_55%,rgba(255,170,120,.06))] px-7 pt-6 pb-5 max-[680px]:px-4.5 max-[680px]:pt-4 max-[680px]:pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="m-0 flex items-center gap-2.5 text-[.74rem] font-bold tracking-[.14em] text-[var(--accent-card)] uppercase">
              <span
                aria-hidden="true"
                className="h-px w-5 bg-current opacity-70"
              />
              Резюме · {resume.num} · {resume.tech}
            </p>
            <h2
              id="resume-modal-title"
              className="mt-2 mb-0 text-[clamp(1.35rem,2.6vw,1.9rem)] leading-[1.15] font-extrabold tracking-[-.02em] text-white"
            >
              {resume.fullTitle}
            </h2>
            <p className="mt-1.5 mb-0 text-[.84rem] leading-[1.45] text-muted">
              {SITE.name} · {SITE.modalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть резюме"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/5 text-muted transition-colors hover:border-white/35 hover:bg-white/10 hover:text-white"
          >
            <Icon name="close" className="size-4.5" />
          </button>
        </div>
      </header>

      <div className="min-h-0 flex-1 [transform:translateZ(0)] overflow-y-auto px-7 py-6 will-change-transform max-[680px]:px-4.5 max-[680px]:py-5">
        <section aria-label="Профиль">
          <p className="m-0 text-[.95rem] leading-[1.65] text-[#c3cee4]">
            <strong className="font-bold text-white">
              {detail.profileLead}
            </strong>{" "}
            {detail.profileText}
          </p>
        </section>

        <section aria-label="Ключевые навыки" className="mt-6">
          <ModalHeading>Ключевые навыки</ModalHeading>
          <ul className="m-0 grid list-none gap-1.5 p-0 text-[.9rem] leading-[1.55]">
            {detail.skills.map((skill) => (
              <li key={skill.label} className="text-[#c3cee4]">
                <b className="font-semibold text-white">{skill.label}:</b>{" "}
                {skill.items}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Опыт работы" className="mt-6">
          <ModalHeading className="mb-3">Опыт работы</ModalHeading>
          <div className="flex flex-col gap-5">
            {detail.jobs.map((job) => (
              <article
                key={`${job.company}-${job.dates}`}
                className="border-l-2 border-white/10 pl-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="m-0 text-[1rem] leading-snug font-bold text-white">
                    {job.role}
                  </h4>
                  <span className="text-[.8rem] whitespace-nowrap text-muted tabular-nums">
                    {job.dates}{" "}
                    <span className="text-[#7f8ba1]">· {job.duration}</span>
                  </span>
                </div>
                <div className="mt-0.5 text-[.88rem] font-semibold text-[var(--accent-card)]">
                  {job.company}
                </div>
                {job.context ? (
                  <p className="mt-2 mb-0 text-[.88rem] leading-[1.6] text-[#b9c5dc]">
                    {job.context}
                  </p>
                ) : null}
                <ul className="mt-2 mb-0 list-disc space-y-1.5 pl-4.5 text-[.88rem] leading-[1.58] text-[#c3cee4] marker:text-[var(--accent-card)]">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {job.note ? (
                  <p className="mt-2 mb-0 text-[.82rem] text-muted italic">
                    {job.note}
                  </p>
                ) : null}
                <p className="mt-2 mb-0 text-[.8rem] leading-[1.5] text-[#8592ab]">
                  <b className="font-semibold text-[#a8b6d0]">Стек:</b>{" "}
                  {job.stack}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-label="Образование и языки" className="mt-6">
          <ModalHeading>Образование</ModalHeading>
          <p className="m-0 text-[.9rem] text-[#c3cee4]">{detail.education}</p>
          <p className="mt-1.5 mb-0 text-[.9rem] text-[#c3cee4]">
            <b className="font-semibold text-white">Языки:</b>{" "}
            {detail.languages}
          </p>
        </section>
      </div>

      <footer className="flex shrink-0 flex-wrap items-center gap-2 border-t border-white/10 bg-[#080f20]/85 px-7 py-4 max-[680px]:px-4.5 max-[680px]:py-3">
        <ButtonLink href={resume.pdf} download variant="accent" size="sm">
          <Icon name="download" />
          Скачать PDF
        </ButtonLink>
        <ButtonLink
          href={resume.hhUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="sm"
        >
          hh.ru <span aria-hidden="true">↗</span>
        </ButtonLink>
        <ButtonLink
          href={SITE.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="sm"
          className="max-[680px]:flex-1"
        >
          <Icon name="telegram" />
          Написать в Telegram
        </ButtonLink>
        <span className="ml-auto hidden text-[.76rem] text-[#7f8ba1] min-[760px]:inline">
          PDF · 2 стр. · A4
        </span>
      </footer>
    </dialog>
  );
}
