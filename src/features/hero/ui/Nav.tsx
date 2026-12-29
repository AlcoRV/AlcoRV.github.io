import { SITE } from "../../../shared/config/site";
import { useMobileMenu } from "../../../shared/hooks/useMobileMenu";
import { cx } from "../../../shared/lib/cx";
import { ButtonLink } from "../../../shared/ui/Button";
import { Icon } from "../../../shared/ui/Icon";
import { NAV_LINKS } from "../model/site";

export function Nav() {
  const { navRef, toggleRef, isOpen, toggle, close } = useMobileMenu();

  return (
    <header
      ref={navRef}
      className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 px-[30px] py-5 max-[900px]:px-[18px] max-[900px]:py-4"
    >
      <a
        href="#top"
        aria-label="AlcoRV — наверх"
        className="inline-flex items-center gap-[11px] text-base font-bold tracking-[.04em] text-white no-underline"
      >
        <img
          src="/assets/cats-emblem.svg"
          alt=""
          width={38}
          height={38}
          className="size-[38px] shrink-0 rounded-full shadow-[0_2px_12px_rgba(0,0,0,.35)]"
        />
        <span>{SITE.brand}</span>
      </a>

      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="nav-menu"
        aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
        onClick={toggle}
        className="hidden h-11 w-11 cursor-pointer flex-col justify-center gap-[5px] rounded-xl border border-white/35 bg-[rgba(8,14,30,.35)] px-2.5 backdrop-blur-[8px] max-[900px]:inline-flex"
      >
        <span
          className={cx(
            "block h-0.5 w-full rounded-sm bg-white transition-transform duration-250",
            isOpen && "translate-y-[7px] rotate-45",
          )}
        />
        <span
          className={cx(
            "block h-0.5 w-full rounded-sm bg-white transition-opacity duration-200",
            isOpen && "opacity-0",
          )}
        />
        <span
          className={cx(
            "block h-0.5 w-full rounded-sm bg-white transition-transform duration-250",
            isOpen && "-translate-y-[7px] -rotate-45",
          )}
        />
      </button>

      <ul
        id="nav-menu"
        className={cx(
          "m-0 flex list-none items-center gap-[clamp(14px,2.2vw,30px)] p-0",
          "max-[900px]:absolute max-[900px]:inset-x-4 max-[900px]:top-[calc(100%+6px)] max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:gap-0.5 max-[900px]:rounded-[18px] max-[900px]:border max-[900px]:border-white/[.16] max-[900px]:bg-[rgba(8,14,30,.95)] max-[900px]:p-2.5 max-[900px]:shadow-[0_24px_60px_rgba(0,0,0,.5)] max-[900px]:backdrop-blur-[18px]",
          isOpen ? "max-[900px]:flex" : "max-[900px]:hidden",
        )}
      >
        {NAV_LINKS.map((link) => (
          <li key={link.href} className="max-[900px]:w-full">
            <a
              href={link.href}
              onClick={close}
              className="inline-block border-b-2 border-transparent px-0.5 py-1.5 text-[.92rem] font-medium text-white/86 no-underline transition-colors [text-shadow:0_1px_10px_rgba(2,8,22,.55)] hover:border-sky hover:text-white max-[900px]:block max-[900px]:rounded-[10px] max-[900px]:border-0 max-[900px]:px-3.5 max-[900px]:py-3 max-[900px]:text-base max-[900px]:[text-shadow:none] max-[900px]:hover:bg-white/7"
            >
              {link.label}
            </a>
          </li>
        ))}
        <li className="hidden max-[900px]:mt-1.5 max-[900px]:block max-[900px]:w-full">
          <ButtonLink
            href={SITE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            className="w-full"
          >
            <Icon name="telegram" />
            Написать в Telegram
          </ButtonLink>
        </li>
      </ul>

      <a
        href={SITE.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-[rgba(8,14,30,.26)] px-4 py-[9px] text-[.86rem] font-semibold text-white no-underline backdrop-blur-[8px] transition-colors hover:border-white hover:bg-white/16 max-[900px]:hidden"
      >
        <Icon name="telegram" className="size-[15px]" />
        Написать
      </a>
    </header>
  );
}
