import { useState } from 'react';
import { ArrowDownRight, ArrowRight, BookOpen, Code2, Flag, GraduationCap, Trophy } from 'lucide-react';
import { JOURNEY_MILESTONES } from '../data/experience';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/animations/Reveal';

const MILESTONE_ICONS = [GraduationCap, Code2, Trophy, BookOpen, Flag];

export function TimelineSection() {
  const [selected, setSelected] = useState(3);
  const milestone = JOURNEY_MILESTONES[selected];
  const ActiveIcon = MILESTONE_ICONS[selected];

  return (
    <section id="experience" className="journey-section relative border-t border-midnight-border bg-midnight-bg py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader eyebrow="From learning to building" title="My Journey" subtitle="The milestones that shaped my engineering journey. Select a chapter to explore the details." />
        </Reveal>
        <Reveal>
          <div className="journey-track" role="group" aria-label="Academic and professional milestones">
            {JOURNEY_MILESTONES.map((entry, index) => {
              const Icon = MILESTONE_ICONS[index];
              return (
                <button key={entry.id} type="button" className="journey-step" data-selected={selected === index} data-status={entry.status.toLowerCase()} aria-pressed={selected === index} aria-controls="journey-details" onClick={() => setSelected(index)}>
                  <span className="journey-marker" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>
                  <span className="journey-step-body">
                    <span className="journey-period">{entry.period}</span>
                    <span className="journey-step-title">{entry.title}</span>
                    <span className="journey-step-caption">{entry.caption}</span>
                    <span className="journey-step-status">{entry.status}</span>
                  </span>
                  <ArrowDownRight className="journey-step-arrow" size={17} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <article id="journey-details" className="journey-detail" aria-live="polite" aria-atomic="true">
            <div className="journey-detail-content" key={milestone.id}>
              <div className="journey-detail-meta"><ActiveIcon size={18} aria-hidden="true" /> {milestone.period} <span className="journey-detail-status">{milestone.status}</span></div>
              <h3>{milestone.detailTitle}</h3>
              <p>{milestone.description}</p>
              <ul>{milestone.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
            </div>
            {milestone.evidence ? (
              <a className="journey-evidence" href={milestone.evidence.href}>
                <img src={milestone.evidence.src} alt={milestone.evidence.alt} loading="lazy" decoding="async" />
                <span>{milestone.evidence.caption}<ArrowRight size={17} aria-hidden="true" /></span>
              </a>
            ) : (
              <div className="journey-year-art" aria-hidden="true">
                <ActiveIcon size={36} strokeWidth={1.4} />
                <span>{milestone.period}</span>
                <small>{milestone.caption}</small>
              </div>
            )}
          </article>
        </Reveal>
      </div>
    </section>
  );
}
