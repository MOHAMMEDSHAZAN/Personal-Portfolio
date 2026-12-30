import { useMemo, useState } from 'react';
import { FileText, Maximize2 } from 'lucide-react';
import {
  CERT_CATEGORIES,
  CERTIFICATES,
  RESEARCH_ENTRY,
  type CertCategory,
  type CertificateItem,
} from '../data/certificates';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/animations/Reveal';
import { CertModal } from '../components/portfolio/CertModal';
import { cn } from '../utils/cn';

export function CertificationsSection() {
  const [category, setCategory] = useState<CertCategory>('All');
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  const filtered = useMemo(
    () => (category === 'All' ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === category)),
    [category],
  );

  const selectedIndex = selected ? filtered.findIndex(c => c.id === selected.id) : -1;
  const move = (direction: number) => { if (selectedIndex >= 0 && filtered.length) setSelected(filtered[(selectedIndex + direction + filtered.length) % filtered.length]); };

  return (
    <section
      id="achievements"
      className="relative border-t border-midnight-border bg-midnight-secondary/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Credentials & Research"
            title="Certifications, Achievements & Research"
            subtitle="Browse my course completion and participation certificates. Select a certificate to view the original document."
          />
        </Reveal>

        {/* Filter tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CERT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={cn(
                'rounded-full border px-3.5 py-1.5 font-mono text-xs transition',
                category === cat
                  ? 'border-accent-cyan bg-accent-cyan/15 text-accent-cyan'
                  : 'border-midnight-border bg-midnight-card/70 text-text-secondary hover:border-accent-cyan/40 hover:text-text-primary',
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificate cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelected(cert)}
              className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-4 text-left certificate-card"
            >
              <div className="certificate-card-thumb">
                <img src={cert.assetPath} alt={`${cert.title} original certificate thumbnail`} loading="lazy" decoding="async" />
                <span><Maximize2 size={14}/> View certificate</span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2"><Badge variant="default">{cert.category}</Badge><span className="text-[11px] text-text-secondary">{cert.issueDate}</span></div>
              <h3 className="mt-3 font-display text-base font-bold text-text-primary">{cert.title}</h3>
              <p className="mt-1 text-xs text-text-secondary">{cert.issuer}</p>
              <p className="mt-3 text-xs leading-relaxed text-text-secondary">{cert.notes}</p>
            </button>
          ))}
        </div>

        {/* Research & Publication placeholder card */}
        <Reveal delay={0.1} className="mt-14">
          <div className="glass-panel rounded-2xl border-accent-indigo/35 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-indigo/15 text-accent-cyan">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan">
                  Research Presentation
                </p>
                <h3 className="font-display text-xl font-bold text-text-primary">
                  {RESEARCH_ENTRY.title}
                </h3>
              </div>
              <Badge variant="warning" className="sm:ml-auto">
                {RESEARCH_ENTRY.status}
              </Badge>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              {RESEARCH_ENTRY.summary}
            </p>
            <p className="mt-2 font-mono text-xs text-text-secondary">
              Venue: {RESEARCH_ENTRY.venue}
            </p>
          </div>
        </Reveal>
      </div>

      <CertModal certificate={selected} onClose={() => setSelected(null)} onPrevious={() => move(-1)} onNext={() => move(1)} position={`${selectedIndex + 1} of ${filtered.length}`} />
    </section>
  );
}
