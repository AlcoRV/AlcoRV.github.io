import { AboutSection } from "./features/about/ui/AboutSection";
import { ContactsSection } from "./features/contacts/ui/ContactsSection";
import { Hero } from "./features/hero/ui/Hero";
import { ProjectsSection } from "./features/projects/ui/ProjectsSection";
import { ResumesSection } from "./features/resumes/ui/ResumesSection";
import { StackSection } from "./features/stack/ui/StackSection";
import { useReveal } from "./shared/hooks/useReveal";
import { SiteFooter } from "./shared/ui/SiteFooter";

export function App() {
  useReveal();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-[10px] focus:bg-ink focus:px-4 focus:py-2.5 focus:font-semibold focus:text-[#081120] focus:no-underline"
      >
        Перейти к содержанию
      </a>
      <Hero />
      <main id="main">
        <ResumesSection />
        <ProjectsSection />
        <StackSection />
        <AboutSection />
        <ContactsSection />
      </main>
      <SiteFooter />
    </>
  );
}
