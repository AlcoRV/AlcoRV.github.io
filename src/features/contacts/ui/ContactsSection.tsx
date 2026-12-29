import { SITE } from "../../../shared/config/site";
import { useCopy } from "../../../shared/hooks/useCopy";
import { ButtonLink } from "../../../shared/ui/Button";
import { Container } from "../../../shared/ui/Container";
import { Icon } from "../../../shared/ui/Icon";
import { SectionHeading } from "../../../shared/ui/SectionHeading";
import { Toast } from "../../../shared/ui/Toast";
import { CONTACTS } from "../model/contacts";

export function ContactsSection() {
  const { message, visible, copy } = useCopy();

  return (
    <section id="contacts">
      <Container>
        <div
          className="reveal mt-8 grid grid-cols-[minmax(0,1.4fr)_minmax(200px,.6fr)] items-center gap-8 rounded-[28px] border border-white/14 bg-[linear-gradient(135deg,rgba(125,178,255,.14),rgba(255,255,255,.04)_46%,rgba(255,170,120,.10))] p-[clamp(24px,4vw,44px)] shadow-[0_24px_60px_rgba(2,8,22,.35)] max-[840px]:grid-cols-1"
          data-reveal
        >
          <div>
            <SectionHeading
              eyebrow="Контакты"
              title="Открыт к предложениям"
              lead={SITE.contactLead}
              reveal={false}
            />

            <div className="mt-[22px] flex flex-wrap gap-3 max-[680px]:flex-col">
              <ButtonLink
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="telegram" />
                Написать в Telegram
              </ButtonLink>
              <ButtonLink href={`mailto:${SITE.email}`} variant="glass">
                <Icon name="mail" />
                Написать на почту
              </ButtonLink>
            </div>

            <ul className="mt-6.5 grid list-none grid-cols-2 gap-3 p-0 max-[680px]:grid-cols-1">
              {CONTACTS.map((item) => (
                <li
                  key={item.id}
                  className="flex min-w-0 items-center gap-3 rounded-[15px] border border-white/9 bg-[rgba(7,13,28,.38)] px-3.5 py-3"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-[11px] border border-[#7db2ff]/22 bg-[#7db2ff]/10 text-sky"
                  >
                    <Icon name={item.icon} className="size-[17px]" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[.72rem] font-semibold tracking-[.08em] text-muted uppercase">
                      {item.label}
                    </span>
                    <a
                      href={item.href}
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-[.94rem] font-semibold [overflow-wrap:anywhere] text-[#f0f5ff] no-underline transition-colors hover:text-sky"
                    >
                      {item.value}
                    </a>
                  </span>
                  {item.copyValue ? (
                    <button
                      type="button"
                      onClick={() => copy(item.copyValue!)}
                      aria-label={`Скопировать ${item.label.toLowerCase()}`}
                      title={`Скопировать ${item.label.toLowerCase()}`}
                      className="grid size-[34px] shrink-0 cursor-pointer place-items-center rounded-[10px] border border-white/12 bg-white/4 text-muted transition-colors hover:border-[#7db2ff]/50 hover:bg-[#7db2ff]/12 hover:text-white"
                    >
                      <Icon name="copy" className="size-[15px]" />
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          <aside
            aria-label="QR-код на Telegram"
            className="flex flex-col items-center gap-3.5"
          >
            <div className="w-[200px] max-w-full rounded-[18px] bg-white p-3 shadow-[0_14px_34px_rgba(0,0,0,.35)]">
              <img
                src="/assets/tg-qr.svg"
                alt="QR-код для перехода в Telegram @mor1408"
                width={200}
                height={200}
                loading="lazy"
                className="w-full rounded-[6px]"
              />
            </div>
            <p className="m-0 max-w-[220px] text-center text-[.82rem] leading-[1.5] text-muted">
              Наведите камеру телефона, чтобы открыть Telegram
            </p>
          </aside>
        </div>
      </Container>

      <Toast message={message} visible={visible} />
    </section>
  );
}
