import { cx } from "../../../shared/lib/cx";
import { Container } from "../../../shared/ui/Container";
import { Icon } from "../../../shared/ui/Icon";
import { SectionHeading } from "../../../shared/ui/SectionHeading";
import { CARD_LIFT, CARD_SURFACE } from "../../../shared/ui/surfaces";
import { ABOUT_ITEMS, type AboutItem } from "../model/about";

function AboutIcon({ icon }: { icon: string }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-[46px] shrink-0 place-items-center rounded-[14px] border border-white/12 bg-white/6 text-[1.4rem] leading-none"
    >
      {icon === "rune" ? (
        <Icon name="rune" className="size-6 text-sun" />
      ) : (
        icon
      )}
    </span>
  );
}

function AboutCard({ item }: { item: AboutItem }) {
  if (item.id === "cats") {
    return (
      <article
        className="reveal relative min-h-[210px] overflow-hidden rounded-[22px] border border-[#ead9bc] bg-linear-to-b from-[#f7efdf] to-[#eee0c6] px-5.5 pt-5.5 pb-5.5 text-[#13213a] shadow-[0_16px_36px_rgba(2,8,22,.25)] transition-[transform,box-shadow] duration-250 hover:-translate-y-[3px] hover:shadow-[0_22px_44px_rgba(2,8,22,.35)]"
        data-reveal
      >
        <div className="relative z-[1] max-w-[calc(100%-104px)]">
          <span
            aria-hidden="true"
            className="mb-4 grid size-[46px] place-items-center rounded-[14px] border border-[#13213a]/10 bg-white/55 text-[1.4rem] leading-none"
          >
            {item.icon}
          </span>
          <h3 className="mb-2 text-[1.08rem] font-bold text-[#0f1d36]">
            {item.title}
          </h3>
          <p className="m-0 text-[.9rem] leading-[1.55] text-[#44526b]">
            {item.text}
          </p>
        </div>
        <img
          src="/assets/cat-walk.svg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1200}
          height={1025}
          className="pointer-events-none absolute right-[6px] bottom-[4px] w-[112px]"
        />
      </article>
    );
  }

  if (item.id === "homelab") {
    return (
      <article
        className={cx(
          "reveal col-span-2 flex items-start gap-4 rounded-[22px] px-5.5 py-5.5 hover:border-[#8fc0ff]/40 max-[680px]:col-span-1 max-[680px]:flex-col",
          CARD_SURFACE,
          CARD_LIFT,
        )}
        data-reveal
      >
        <AboutIcon icon={item.icon} />
        <div>
          <h3 className="mb-2 text-[1.08rem] font-bold text-white">
            {item.title}
          </h3>
          <p className="m-0 text-[.93rem] leading-[1.6] text-muted">
            {item.text}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cx(
        "reveal rounded-[22px] px-5.5 py-6 hover:border-[#ffb37a]/34",
        CARD_SURFACE,
        CARD_LIFT,
      )}
      data-reveal
    >
      <div className="mb-4">
        <AboutIcon icon={item.icon} />
      </div>
      <h3 className="mb-2 text-[1.08rem] font-bold text-white">{item.title}</h3>
      <p className="m-0 text-[.93rem] leading-[1.6] text-muted">{item.text}</p>
    </article>
  );
}

export function AboutSection() {
  return (
    <section id="about">
      <Container>
        <SectionHeading
          eyebrow="Не только код"
          title="Человек за терминалом"
          lead="Немного о том, что происходит за пределами pull request’ов."
        />

        <div className="mt-6 grid grid-cols-[minmax(250px,330px)_minmax(0,1fr)] items-start gap-7 max-[900px]:grid-cols-1">
          <div className="relative mx-auto w-full max-w-[340px] pt-[62px] max-[900px]:max-w-[360px]">
            <img
              src="/assets/cat-peek.svg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              width={933}
              height={751}
              className="pointer-events-none absolute top-0 right-[14px] z-10 w-[104px] drop-shadow-[0_8px_18px_rgba(0,0,0,.35)]"
            />
            <figure className="relative m-0 overflow-hidden rounded-[26px] border border-white/14 bg-linear-to-b from-white/[.09] to-white/[.04] p-2.5 shadow-[0_24px_60px_rgba(2,8,22,.45)]">
              <div className="overflow-hidden rounded-[19px] bg-[#0d1a35]">
                <picture>
                  <source srcSet="/assets/photo.webp" type="image/webp" />
                  <img
                    src="/assets/photo.jpg"
                    alt="photo in shirt"
                    width={500}
                    height={500}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </picture>
              </div>
              <figcaption className="px-3 pt-3.5 pb-2 text-center">
                <p className="m-0 text-[1rem] font-bold tracking-[-.01em] text-white">
                  Александр Коршунов
                </p>
                <p className="mt-1 mb-0 text-[.8rem] leading-[1.45] text-muted">
                  Backend / Fullstack / AI-инженер
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-2 gap-[18px] max-[680px]:grid-cols-1">
            {ABOUT_ITEMS.map((item) => (
              <AboutCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
