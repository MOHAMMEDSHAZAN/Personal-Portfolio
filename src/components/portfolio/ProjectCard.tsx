import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github, Lock, ShieldAlert } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { Badge } from '../ui/Badge';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
  spotlight?: boolean;
}

export function ProjectCard({ project, compact = false, spotlight = false }: ProjectCardProps) {
  return (
    <article className={`glass-panel glass-panel-hover group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl p-5 sm:p-6 ${spotlight ? "signature-project-spotlight" : ""}` }>
      {!compact && <ProjectVisual project={project} className="mb-5 signature-project-visual" />}

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant="cyan">{project.categoryLabel}</Badge>
        <Badge variant={project.visibility === 'Public' ? 'success' : 'warning'}>
          {project.visibility === 'Private (Sanitized Case Study)' && (
            <Lock className="h-3 w-3" />
          )}
          {project.status}
        </Badge>
      </div>

      <h3 className="font-display text-xl font-bold tracking-tight text-text-primary transition group-hover:text-accent-cyan sm:text-2xl">
        {project.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
        {project.summary}
      </p>

      {project.disclaimer && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-status-warning/25 bg-status-warning/10 p-2.5 text-[11px] leading-relaxed text-amber-200">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-status-warning" />
          <span>{project.disclaimer}</span>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, compact ? 4 : 6).map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-midnight-border bg-midnight-elevated/80 px-2 py-0.5 font-mono text-[11px] text-text-secondary"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-midnight-border pt-4">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-blue/80"
        >
          View Case Study
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-midnight-border bg-midnight-card px-3 py-2 text-xs font-medium text-text-primary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        )}

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-accent-cyan/40 bg-accent-cyan/10 px-3 py-2 text-xs font-medium text-accent-cyan transition hover:bg-accent-cyan/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}
