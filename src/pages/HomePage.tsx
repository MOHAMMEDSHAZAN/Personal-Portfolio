import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { TimelineSection } from '../sections/TimelineSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { GitHubSection } from '../sections/GitHubSection';
import { ResumeSection } from '../sections/ResumeSection';
import { ContactSection } from '../sections/ContactSection';

export function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <TimelineSection />
      <CertificationsSection />
      <GitHubSection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
}
