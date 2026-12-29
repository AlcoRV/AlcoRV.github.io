import { SITE } from "../../../shared/config/site";
import { ButtonLink } from "../../../shared/ui/Button";
import { Icon } from "../../../shared/ui/Icon";
import { RESUMES } from "../../resumes/model/resumes";
import { Nav } from "./Nav";

export function Hero() {
  return (
    <div className="px-[18px] pt-[18px] max-[680px]:px-2.5 max-[680px]:pt-2.5">
      <section
        aria-label="Главный экран"
        className="relative isolate mx-auto flex min-h-[clamp(680px,calc(100svh_-_36px),900px)] max-w-[1400px] items-center justify-center overflow-hidden rounded-[30px] border border-white/22 px-5 pt-24 pb-18 shadow-[0_34px_90px_rgba(2,8,22,.55),inset_0_0_0_1px_rgba(255,255,255,.05)] max-[680px]:min-h-0 max-[680px]:rounded-3xl max-[680px]:px-3.5 max-[680px]:pt-[88px] max-[680px]:pb-14"
      >
        <img
          src="/assets/hero.svg"
          alt=""
          width={1440}
          height={900}
          fetchPriority="high"
          className="absolute inset-0 z-0 size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(5,11,26,.62)_0%,rgba(5,11,26,.16)_20%,rgba(5,11,26,0)_44%,rgba(5,11,26,.30)_100%)]"
        />

        <Nav />

        <div className="relative z-[3] w-full max-w-[690px] rounded-[28px] border border-white/22 bg-linear-to-b from-[rgba(16,28,54,.62)] to-[rgba(10,18,36,.48)] px-[38px] pt-[34px] pb-[30px] text-center shadow-[0_30px_80px_rgba(2,8,22,.55),inset_0_1px_0_rgba(255,255,255,.22),inset_0_-1px_0_rgba(255,255,255,.04)] backdrop-blur-[16px] backdrop-saturate-125 max-[680px]:rounded-[22px] max-[680px]:px-5 max-[680px]:pt-[26px] max-[680px]:pb-6">
          <p className="mb-[18px] inline-flex items-center gap-[9px] rounded-full border border-[#7db2ff]/32 bg-[#7db2ff]/13 px-[14px] py-[7px] text-[.8rem] leading-[1.25] font-semibold tracking-[.01em] text-[#dbe8ff]">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 animate-pulse-dot rounded-full bg-mint"
            />
            {SITE.status}
          </p>

          <h1 className="m-0 text-[clamp(2.1rem,5vw,3.35rem)] leading-[1.04] font-extrabold tracking-[-.03em] text-balance text-white">
            Александр Коршунов
          </h1>

          <p className="mt-[13px] text-[clamp(.95rem,1.6vw,1.08rem)] font-semibold tracking-[.01em] text-[#bed3ff] max-[680px]:flex max-[680px]:flex-wrap max-[680px]:justify-center max-[680px]:gap-x-3 max-[680px]:gap-y-1">
            {RESUMES.map((resume, index) => (
              <span key={resume.id} className="whitespace-nowrap">
                {index > 0 ? (
                  <>
                    {" "}
                    <span
                      aria-hidden="true"
                      className="px-[3px] text-sun max-[680px]:hidden"
                    >
                      ·
                    </span>{" "}
                  </>
                ) : null}
                {resume.heroLabel}
              </span>
            ))}
          </p>

          <p className="mx-auto mt-3.5 max-w-[560px] text-[.98rem] leading-[1.58] text-[#cbd7ee]">
            C#/.NET, React, Python. Шесть лет коммерческой разработки:
            проектирую API и очереди, собираю интерфейсы, встраиваю ML и
            компьютерное зрение в продакшен.
          </p>

          <div className="mt-[22px] flex flex-wrap justify-center gap-3 max-[680px]:flex-col">
            <ButtonLink href="#resumes">
              Смотреть резюме
              <Icon name="chevronDown" />
            </ButtonLink>
            <ButtonLink
              href={SITE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
            >
              <Icon name="telegram" />
              Написать в Telegram
            </ButtonLink>
          </div>

          <ul
            aria-label="Коротко об условиях"
            className="mt-5 flex list-none flex-wrap justify-center gap-x-0 gap-y-1.5 p-0 text-[.82rem] text-[#bcc9e2] max-[680px]:flex-col max-[680px]:items-center max-[680px]:gap-y-1 max-[680px]:text-[.78rem]"
          >
            {SITE.heroFacts.map((fact, index) => (
              <li
                key={fact}
                className="inline-flex items-center whitespace-nowrap"
              >
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="mx-[11px] text-sun/90 max-[680px]:hidden"
                  >
                    ·
                  </span>
                ) : null}
                {index === 0 ? (
                  <Icon name="pin" className="mr-1.5 size-3.5 text-sky" />
                ) : null}
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#resumes"
          aria-label="Листать вниз, к резюме"
          className="absolute bottom-[18px] left-1/2 z-[4] grid size-[38px] -translate-x-1/2 place-items-center rounded-full border border-white/22 bg-[rgba(8,14,30,.36)] text-white backdrop-blur-[8px] transition-colors hover:border-white/45 hover:bg-[rgba(8,14,30,.58)] max-[680px]:hidden"
        >
          <Icon name="chevronDown" className="size-4 animate-bob" />
        </a>
      </section>
    </div>
  );
}
