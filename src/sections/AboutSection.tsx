import { GraduationCap, Sparkles, Target } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/animations/Reveal';

export function AboutSection() {
  return (
    <section id="about" className="relative border-t border-midnight-border bg-midnight-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="About Me"
            title="About Me"
            subtitle="Engineering reliable products with a practical, problem-first mindset."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <div className="signature-bio space-y-5 text-base leading-relaxed text-text-secondary">
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i} className={i === 0 ? 'text-text-primary' : undefined}>
                  {para}
                </p>
              ))}
            </div>

            {/* Focus areas */}
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-cyan">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Focus Areas</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-midnight-border bg-midnight-card px-3.5 py-2 text-xs font-medium text-text-primary"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 lg:col-span-5">
            <figure className="signature-about-photo">
              <img src={PROFILE.portraitPath} alt="Mohammed Shazan, Computer Science and Engineering student" width={1086} height={1448} loading="lazy" decoding="async" />
              <figcaption><strong>Mohammed Shazan</strong><small>KSIT · Computer Science &amp; Engineering</small></figcaption>
            </figure>
            {/* Academic summary card */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-text-primary">Education</h3>
                  <p className="font-mono text-[11px] text-accent-cyan">Academic record (résumé)</p>
                </div>
              </div>
              <p className="font-medium text-text-primary">{PROFILE.education.degree}</p>
              <p className="mt-1 text-sm text-text-secondary">{PROFILE.education.college}</p>
              <p className="text-sm text-text-secondary">{PROFILE.education.university}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-midnight-border pt-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    CGPA
                  </p>
                  <p className="font-display text-2xl font-bold text-accent-cyan">
                    {PROFILE.education.cgpa}
                  </p>
                  <p className="text-[11px] text-text-secondary">{PROFILE.education.cgpaNote}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    Expected graduation
                  </p>
                  <p className="font-display text-2xl font-bold text-text-primary">
                    {PROFILE.education.graduationYear}
                  </p>
                  <p className="text-[11px] text-text-secondary">{PROFILE.education.status}</p>
                </div>
              </div>
            </div>

            {/* Target roles card */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-blue/35 bg-accent-blue/15 text-accent-cyan">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-text-primary">
                    Target Opportunities
                  </h3>
                  <p className="font-mono text-[11px] text-text-secondary">
                    Internships &amp; Graduate Roles
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-midnight-border bg-midnight-elevated px-2.5 py-1 text-xs text-text-secondary"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
