import { useCallback, useRef, useState } from "react";

import { Container } from "../../../shared/ui/Container";
import { SectionHeading } from "../../../shared/ui/SectionHeading";
import { RESUMES, type ResumeAccent } from "../model/resumes";
import { ResumeCard } from "./ResumeCard";
import { ResumeModal } from "./ResumeModal";

export function ResumesSection() {
  const [activeResumeId, setActiveResumeId] = useState<ResumeAccent | null>(
    null,
  );
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const activeResume =
    RESUMES.find((resume) => resume.id === activeResumeId) ?? null;

  const openModal = useCallback(
    (id: ResumeAccent, trigger: HTMLButtonElement) => {
      triggerRef.current = trigger;
      setActiveResumeId(id);
    },
    [],
  );

  const closeModal = useCallback(() => {
    setActiveResumeId(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <section id="resumes">
      <Container>
        <SectionHeading eyebrow="Резюме" title="Три взгляда на один опыт" />

        <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {RESUMES.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              onOpen={(trigger) => openModal(resume.id, trigger)}
            />
          ))}
        </div>
      </Container>

      <ResumeModal resume={activeResume} onClose={closeModal} />
    </section>
  );
}
