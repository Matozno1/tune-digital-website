import { useState } from 'react';
import { AboutSection } from '../components/AboutSection';
import { CreatorsSection } from '../components/CreatorsSection';
import { CtaSection } from '../components/CtaSection';
import { HeroSection } from '../components/HeroSection';
import { PortfolioSection } from '../components/PortfolioSection';
import { ProcessSection } from '../components/ProcessSection';
import { ProjectPreviewModal } from '../components/ProjectPreviewModal';
import { ServicesSection } from '../components/ServicesSection';
import { ValueSection } from '../components/ValueSection';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/studioData';

export function HomePage() {
  const [activeProjectId, setActiveProjectId] = useState<PortfolioProject['id'] | null>(null);

  const activeProject =
    PORTFOLIO_PROJECTS.find((project) => project.id === activeProjectId) ?? null;

  return (
    <>
      <HeroSection onOpenProject={(id) => setActiveProjectId(id)} />
      <ValueSection />
      <ServicesSection />
      <PortfolioSection onOpenProject={(id) => setActiveProjectId(id)} />
      <CreatorsSection />
      <ProcessSection />
      <AboutSection />
      <CtaSection />

      <ProjectPreviewModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
      />
    </>
  );
}
