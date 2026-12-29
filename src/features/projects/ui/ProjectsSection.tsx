import { Container } from "../../../shared/ui/Container";
import { SectionHeading } from "../../../shared/ui/SectionHeading";
import { PROJECTS } from "../model/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section id="projects">
      <Container>
        <SectionHeading
          eyebrow="Избранные проекты"
          title="Что я делал в продакшене"
          lead="Несколько задач, в которых сошлись бэкенд, данные, интерфейс и немного ML."
        />

        <div className="mt-8 grid grid-cols-2 gap-5 max-[840px]:grid-cols-1">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
