import { Briefcase, GraduationCap, Trophy } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/experience';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/animations/Reveal';

export function TimelineSection() {
  const iconFor = (type: 'Education' | 'Internship' | 'Hackathon') => {
    if (type === 'Education') return <GraduationCap className="h-4 w-4" />;
    if (type === 'Internship') return <Briefcase className="h-4 w-4" />;
    return <Trophy className="h-4 w-4" />;
  };

  return (
    <section
      id="experience"
      className="relative border-t border-midnight-border bg-midnight-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Journey"
            title="Education, Internship & Hackathons"
            subtitle="Verified academic progress, internship training, and hackathon participation — without inflated titles or fabricated employment claims."
          />
        </Reveal>

        <div className="relative space-y-8 border-l border-midnight-border pl-6 sm:pl-10">
          {TIMELINE_ENTRIES.map((entry, idx) => (
            <Reveal key={entry.id} delay={idx * 0.06}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-accent-cyan/50 bg-midnight-card text-accent-cyan shadow-glow-cyan sm:-left-[55px] sm:h-8 sm:w-8"
                >
                  {iconFor(entry.type)}
                </span>

                <div className="glass-panel rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="cyan">{entry.type}</Badge>
                      {entry.badge && <Badge variant="success">{entry.badge}</Badge>}
                    </div>
                    <span className="font-mono text-xs text-text-secondary">{entry.period}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-text-primary">
                    {entry.title}
                  </h3>
                  <p className="text-sm font-medium text-accent-cyan">{entry.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-text-secondary">
                    {entry.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
