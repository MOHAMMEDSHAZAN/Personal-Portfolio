import { FileText, Printer, Mail, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/animations/Reveal';

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="relative border-t border-midnight-border bg-midnight-secondary/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Recruiter Summary"
            title="Resume & Quick Overview"
            subtitle="Structured ATS-friendly snapshot of Mohammed Shazan's verified background. Place your latest approved PDF at public/resume/Mohammed_Shazan_Resume.pdf to enable direct PDF preview and download."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass-panel rounded-2xl p-6 sm:p-10">
            {/* Header actions */}
            <div className="flex flex-col justify-between gap-4 border-b border-midnight-border pb-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl font-bold text-text-primary">
                  {PROFILE.name}
                </h3>
                <p className="text-sm text-accent-cyan">{PROFILE.education.degree}</p>
                <p className="mt-1 text-xs text-text-secondary">
                  {PROFILE.education.college} &middot; {PROFILE.education.cgpa} CGPA (through Sem 6)
                  &middot; Class of {PROFILE.education.graduationYear}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-lg border border-midnight-border bg-midnight-card px-4 py-2 text-xs font-semibold text-text-primary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Summary
                </button>
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Request for Latest Resume — Mohammed Shazan')}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Request PDF Copy
                </a>
              </div>
            </div>

            {/* Structured resume columns */}
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="space-y-6">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan">
                    Core Technical Skills
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    <li>
                      <strong className="text-text-primary">Languages:</strong> Java, Python,
                      TypeScript, SQL
                    </li>
                    <li>
                      <strong className="text-text-primary">Frontend:</strong> React, HTML5, CSS3,
                      Tailwind CSS, Vite
                    </li>
                    <li>
                      <strong className="text-text-primary">Backend:</strong> FastAPI, SQLAlchemy,
                      Pydantic, JWT, Spring Boot
                    </li>
                    <li>
                      <strong className="text-text-primary">AI / ML:</strong> scikit-learn, XGBoost,
                      NumPy, Pandas, Explainable AI
                    </li>
                    <li>
                      <strong className="text-text-primary">Databases &amp; Tools:</strong> MySQL,
                      PostgreSQL, SQLite, Git, GitHub Actions, Docker, Vitest, Playwright
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan">
                    Internship &amp; Activities
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    <li>
                      <strong className="text-text-primary">
                        SAP &amp; Microsoft TechSaksham Internship
                      </strong>{' '}
                      (Feb–Mar 2025)
                    </li>
                    <li>
                      <strong className="text-text-primary">Smart India Hackathon 2026</strong> —
                      Team Blue Shark (RetinaGuard AI)
                    </li>
                    <li>
                      <strong className="text-text-primary">TechFusion 2.0 Hackathon</strong> — Team
                      Vajra Coders
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-cyan">
                    Selected Projects
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-text-secondary">
                    <li>
                      <strong className="text-text-primary">AnesthAI SafeDose:</strong> Academic
                      clinical decision-support platform with FastAPI, React, XGBoost &amp; XAI.
                    </li>
                    <li>
                      <strong className="text-text-primary">OpsSentinel AI:</strong> AIOps, SRE
                      &amp; DevSecOps observability platform with human-approved remediation.
                    </li>
                    <li>
                      <strong className="text-text-primary">CrisisVerse AI:</strong> 3D
                      disaster-response digital twin with Java Spring Boot, React &amp; Three.js.
                    </li>
                    <li>
                      <strong className="text-text-primary">FinTech Payment Analytics:</strong>{' '}
                      Full-stack analytics &amp; rule-based anomaly detection with MySQL + FastAPI.
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-midnight-border bg-midnight-secondary/70 p-4">
                  <p className="font-mono text-[11px] text-text-secondary">
                    Note: Outdated or unverified resume PDFs were intentionally excluded. Drop your
                    approved ATS PDF at{' '}
                    <code className="text-accent-cyan">public/resume/Mohammed_Shazan_Resume.pdf</code>{' '}
                    to enable embedded preview and one-click download.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-1 text-xs">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 text-text-secondary hover:text-accent-cyan"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {PROFILE.email}
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-text-secondary hover:text-accent-cyan"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-text-secondary hover:text-accent-cyan"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
