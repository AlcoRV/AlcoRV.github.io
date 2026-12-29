import { cx } from "../../../shared/lib/cx";
import { ChipList } from "../../../shared/ui/Chip";
import { Container } from "../../../shared/ui/Container";
import { SectionHeading } from "../../../shared/ui/SectionHeading";
import { PANEL_SURFACE } from "../../../shared/ui/surfaces";
import { STACK } from "../model/stack";

export function StackSection() {
  return (
    <section id="stack">
      <Container>
        <SectionHeading
          eyebrow="Стек"
          title="Инструменты, с которыми работаю"
          lead="От C# и .NET до Python-воркеров с компьютерным зрением — то, что реально было в проектах."
        />

        <div
          className={cx(
            "reveal mt-8 rounded-3xl px-7 py-2 max-[680px]:px-4.5 max-[680px]:py-1.5",
            PANEL_SURFACE,
          )}
          data-reveal
        >
          {STACK.map((group) => (
            <div
              key={group.title}
              className="grid grid-cols-[190px_minmax(0,1fr)] items-start gap-x-6 gap-y-2.5 border-b border-white/[.075] py-4.5 last:border-b-0 max-[900px]:grid-cols-[160px_minmax(0,1fr)] max-[680px]:grid-cols-1 max-[680px]:gap-y-2.5"
            >
              <h3 className="mt-0.5 mb-0 text-[.95rem] font-semibold tracking-[.01em] text-[#cfe0ff]">
                {group.title}
              </h3>
              <ChipList items={group.items} label={group.title} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
