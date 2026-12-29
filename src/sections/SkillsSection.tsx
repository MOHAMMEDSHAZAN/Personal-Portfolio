import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/animations/Reveal';
import { SkillCarousel } from '../components/portfolio/SkillCarousel';

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-t border-midnight-border bg-midnight-bg py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Technical Arsenal"
            title="Interactive 3D Skills Showcase"
            subtitle="Skills are grouped honestly by tier — Core, Project-Used, and Currently Learning — with supporting evidence and associated projects. No invented proficiency percentages."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <SkillCarousel />
        </Reveal>
      </div>
    </section>
  );
}
