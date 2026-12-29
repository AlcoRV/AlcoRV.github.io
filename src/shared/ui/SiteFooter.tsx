import { SITE } from "../config/site";
import { Container } from "./Container";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-[clamp(48px,7vw,88px)] border-t border-white/7 pt-6 pb-8.5 text-[.82rem] text-muted">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5">
        <p className="m-0">
          © {year} {SITE.name}
        </p>
        <p className="m-0 opacity-80">
          React, TypeScript и Tailwind CSS. Собрано на Arch Linux, кстати.
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-semibold text-[#cfe0ff] no-underline hover:text-white"
        >
          Наверх <span aria-hidden="true">↑</span>
        </a>
      </Container>
    </footer>
  );
}
