import { cx } from "../../../shared/lib/cx";
import { ChipList } from "../../../shared/ui/Chip";
import { CARD_LIFT, CARD_SURFACE } from "../../../shared/ui/surfaces";
import type { ProjectItem } from "../model/projects";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className={cx(
        "reveal flex flex-col gap-3 rounded-[22px] p-6.5 hover:border-[#8fc0ff]/40 max-[680px]:p-4.5",
        CARD_SURFACE,
        CARD_LIFT,
      )}
      data-reveal
    >
      <div className="flex flex-wrap justify-between gap-x-3.5 gap-y-1 text-[.78rem] tracking-[.02em] text-muted">
        <span className="font-semibold text-sky">{project.where}</span>
        <span>{project.period}</span>
      </div>

      <h3 className="m-0 text-[clamp(1.15rem,1.9vw,1.36rem)] leading-[1.25] font-bold tracking-[-.01em] text-white">
        {project.title}
      </h3>

      <p className="m-0 text-[.94rem] leading-[1.62] text-muted">
        {project.description}
      </p>

      {project.metrics && project.metrics.length > 0 ? (
        <div className="mt-0.5 flex flex-wrap gap-2.5">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex-[1_1_170px] rounded-[14px] border border-[#7db2ff]/20 bg-[#7db2ff]/[.08] px-3.5 py-3"
            >
              <b className="block text-[1.25rem] leading-[1.15] font-extrabold tracking-[-.01em] text-white">
                {metric.value}
              </b>
              <span className="mt-[3px] block text-[.8rem] leading-[1.42] text-muted">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      ) : null}

      <ChipList
        items={project.chips}
        label="Технологии"
        className="mt-auto pt-1"
      />
    </article>
  );
}
