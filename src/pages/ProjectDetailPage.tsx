import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Lock,
  ShieldAlert,
} from 'lucide-react';
import { ALL_PROJECTS } from '../data/projects';
import { Badge } from '../components/ui/Badge';
import { ProjectVisual } from '../components/portfolio/ProjectVisual';
import { ArchitectureDiagram } from '../components/portfolio/ArchitectureDiagram';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = ALL_PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.title} | Mohammed Shazan`;
    }
    return () => {
      document.title = 'Mohammed Shazan | Software Engineer, Full-Stack & AI/ML Developer';
    };
  }, [project]);

  if (!project) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center px-4 pt-24 text-center">
        <div className="glass-panel max-w-md rounded-2xl p-8">
          <h1 className="font-display text-2xl font-bold text-text-primary">
            Project Not Found
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            This case study link does not match a published project.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent-blue px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-accent-blue/80"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="min-h-screen bg-midnight-bg pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition hover:text-accent-cyan"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge variant="cyan">{project.categoryLabel}</Badge>
            <Badge variant={project.visibility === 'Public' ? 'success' : 'warning'}>
              {project.visibility === 'Private (Sanitized Case Study)' && (
                <Lock className="h-3 w-3" />
              )}
              {project.status}
            </Badge>
          </div>

          <h1
            className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl"
          >
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-text-secondary sm:text-xl">{project.subtitle}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-midnight-border bg-midnight-card px-5 py-2.5 text-sm font-semibold text-text-primary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
              >
                <Github className="h-4 w-4" />
                View Public Repository
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-blue px-5 py-2.5 text-sm font-semibold text-white shadow-glow-blue transition hover:bg-accent-blue/80"
              >
                <ExternalLink className="h-4 w-4" />
                Open Live Demo
              </a>
            )}
          </div>

          {project.liveDemoNote && (
            <p className="mt-3 font-mono text-xs text-text-secondary">{project.liveDemoNote}</p>
          )}

          {project.disclaimer && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-status-warning/35 bg-status-warning/10 p-4 text-sm text-amber-200">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-status-warning" />
              <span>{project.disclaimer}</span>
            </div>
          )}
        </header>

        {/* Visual */}
        {project.slug === 'anesthai-safedose' ? (
          <figure className="mb-12 overflow-hidden rounded-2xl border border-midnight-border bg-midnight-card">
            <img src="/projects/anesthai-dashboard.webp" alt="AnesthAI SafeDose command center with synthetic demonstration data" width={1400} height={788} className="w-full" decoding="async" />
            <figcaption className="px-4 py-3 text-xs text-text-secondary">Actual application screenshot from the academic project report. Synthetic demonstration data, not a clinical deployment.</figcaption>
          </figure>
        ) : <ProjectVisual project={project} className="mb-12 min-h-[260px]" />}

        {/* Overview & Problem */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-text-primary">Overview</h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.summary}</p>
          </section>
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-text-primary">Problem Statement</h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              {project.problemStatement}
            </p>
          </section>
        </div>

        {/* Architecture */}
        {project.architecture.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 font-display text-2xl font-bold text-text-primary">
              System Architecture
            </h2>
            <ArchitectureDiagram layers={project.architecture} workflow={project.workflow} />
          </section>
        )}

        {/* Objectives & Contributions */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-text-primary">Objectives</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              {project.objectives.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-text-primary">My Contributions</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              {project.contributions.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-status-success" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Key Features & Tech Stack */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-text-primary">Key Features</h2>
            <ul className="mt-4 space-y-2 text-sm text-text-secondary">
              {project.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-text-primary">Technology Stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-midnight-border bg-midnight-elevated px-3 py-1.5 font-mono text-xs text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
            {project.datasets && project.datasets.length > 0 && (
              <div className="mt-5 border-t border-midnight-border pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan">
                  Research Datasets Referenced
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.datasets.map((ds) => (
                    <Badge key={ds} variant="indigo">
                      {ds}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Challenges, Solutions, Limitations, Future */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-text-primary">
              Challenges &amp; Solutions
            </h2>
            <div className="mt-4 space-y-3 text-sm text-text-secondary">
              {project.challenges.map((c, i) => (
                <div key={c} className="rounded-xl border border-midnight-border bg-midnight-secondary/70 p-3.5">
                  <p className="font-medium text-text-primary">Challenge: {c}</p>
                  {project.solutions[i] && (
                    <p className="mt-1.5 text-xs text-accent-cyan">
                      Solution: {project.solutions[i]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-text-primary">
              Testing, Limitations &amp; Roadmap
            </h2>
            <p className="mt-3 text-sm text-text-secondary">
              <strong className="text-text-primary">Verification:</strong> {project.testingNotes}
            </p>
            <h3 className="mt-4 font-mono text-xs uppercase tracking-wider text-status-warning">
              Current Limitations
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-text-secondary">
              {project.limitations.map((l) => (
                <li key={l}>&bull; {l}</li>
              ))}
            </ul>
            <h3 className="mt-4 font-mono text-xs uppercase tracking-wider text-accent-cyan">
              Future Improvements
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-text-secondary">
              {project.futureImprovements.map((f) => (
                <li key={f}>&bull; {f}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
