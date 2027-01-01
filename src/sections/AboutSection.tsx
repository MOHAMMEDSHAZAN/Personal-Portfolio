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

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-7">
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

          <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
            <figure className="signature-about-photo">
              <img src={PROFILE.portraitPath} alt="Mohammed Shazan, Computer Science and Engineering student" width={1086} height={1448} loading="lazy" decoding="async" />
              <figcaption><strong>Mohammed Shazan</strong><small>KSIT · Computer Science and Engineering</small></figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Equal-width detail cards, independently responsive beneath the biography and portrait. */}
        <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2 lg:mt-10 lg:gap-6">
          <Reveal className="min-w-0">
            <article className="glass-panel flex h-full min-w-0 flex-col rounded-2xl p-5 sm:p-6 lg:p-7">
              <div className="mb-5 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold leading-snug text-text-primary">Education</h3>
                  <p className="mt-1 text-xs text-text-secondary">Academic record</p>
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-text-secondary">Bachelor of Engineering in</p>
                <p className="mt-1 break-words text-balance font-display text-lg font-bold leading-snug text-text-primary sm:text-xl">
                  {PROFILE.education.degree.replace('Bachelor of Engineering in ', '')}
                </p>
                <p className="mt-3 break-words text-sm leading-relaxed text-text-secondary">{PROFILE.education.college}</p>
                <p className="break-words text-sm leading-relaxed text-text-secondary">{PROFILE.education.university}</p>
              </div>

              <div className="mt-5 grid min-w-0 grid-cols-1 gap-3 min-[370px]:grid-cols-2">
                <div className="min-w-0 rounded-xl border border-midnight-border bg-midnight-elevated p-3 sm:p-4">
                  <p className="break-words text-xs font-medium text-text-secondary">CGPA</p>
                  <p className="mt-1 font-display text-3xl font-bold leading-tight text-accent-cyan">
                    {PROFILE.education.cgpa}
                  </p>
                  <p className="mt-1 break-words text-xs leading-relaxed text-text-secondary">{PROFILE.education.cgpaNote}</p>
                </div>
                <div className="min-w-0 rounded-xl border border-midnight-border bg-midnight-elevated p-3 sm:p-4">
                  <p className="break-words text-xs font-medium text-text-secondary">Graduation year</p>
                  <p className="mt-1 font-display text-3xl font-bold leading-tight text-text-primary">
                    {PROFILE.education.graduationYear}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">Expected</p>
                </div>
              </div>
              <p className="mt-4 flex items-start gap-2 border-t border-midnight-border pt-4 text-xs leading-relaxed text-text-secondary sm:text-sm">
                <span className="signature-dot mt-1.5" aria-hidden="true" />{PROFILE.education.status}
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <article className="glass-panel flex h-full min-w-0 flex-col rounded-2xl p-5 sm:p-6 lg:p-7">
              <div className="mb-5 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan">
                  <Target className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold leading-snug text-text-primary">Target Opportunities</h3>
                  <p className="mt-1 text-xs text-text-secondary">Internships &amp; Graduate Roles</p>
                </div>
              </div>
              <ul className="grid min-w-0 flex-1 auto-rows-fr grid-cols-1 gap-2.5 min-[370px]:grid-cols-2">
                {PROFILE.targetRoles.map((role) => (
                  <li
                    key={role}
                    className="flex min-w-0 items-center rounded-lg border border-midnight-border bg-midnight-elevated px-3 py-2.5 text-xs font-medium leading-snug text-text-primary sm:text-sm"
                  >
                    <span className="min-w-0 break-words">{role}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
