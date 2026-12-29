import { Link } from 'react-router-dom';
import {
  Activity, AlertTriangle, ArrowUpRight, AudioLines, BookOpen, Braces, Camera, ChartNoAxesCombined,
  CircleCheck, CodeXml, Database, ExternalLink, Eye, Gamepad2, Github, HeartPulse, Kanban,
  Lock, MonitorCheck, Network, ShieldCheck, Users, Wallet, Workflow, type LucideIcon,
} from 'lucide-react';
import type { CSSProperties } from 'react';
import type { ProjectItem } from '../../data/projects';

const ICONS: Record<string, LucideIcon> = {
  'anesthai-safedose': HeartPulse, 'opssentinel-ai': Activity, 'codeimpact-ai': Network,
  'testpilot-ai': MonitorCheck, 'crisisverse-ai': AlertTriangle, 'fintech-payment-analytics': Wallet,
  tradesphere: ChartNoAxesCombined, assumptionzero: ShieldCheck, 'techverse-ai': Gamepad2,
  corpverse: Users, 'hireverse-ai': CircleCheck, tasknova: Kanban, 'retinaguard-ai': Eye,
  'photowise-ai': Camera, 'heartcheck-dl': HeartPulse, 'als-voice-screening': AudioLines,
  smartgig: Workflow, 'quran-website': BookOpen, 'advanced-java-eventapp': Database,
};

function ProjectArtwork({ project }: { project: ProjectItem }) {
  const Icon = ICONS[project.slug] ?? Braces;
  return (
    <div className="project-emblem" aria-hidden="true" style={{ '--project-tint': project.accentSecondary } as CSSProperties}>
      <div className="project-emblem-orbit" />
      <div className="project-emblem-platform" />
      <div className="project-emblem-back" />
      <div className="project-emblem-face"><Icon strokeWidth={1.55} /></div>
      <div className="project-emblem-satellite"><CodeXml size={13} /></div>
    </div>
  );
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  return (
    <div className="project-card-actions">
      <Link className="project-case-link" to={`/projects/${project.slug}`} aria-label={`View case study: ${project.title}`}>
        Case study <ArrowUpRight size={15} />
      </Link>
      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub repository`} className="project-secondary-link"><Github size={15} /><span>GitHub</span></a>}
      {project.liveDemoUrl && <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className="project-secondary-link"><ExternalLink size={15} /><span>Live demo</span></a>}
    </div>
  );
}

export function ProjectCard({ project, spotlight = false }: { project: ProjectItem; spotlight?: boolean }) {
  const privateProject = project.visibility === 'Private (Sanitized Case Study)';
  return (
    <article className={`project-gallery-card ${spotlight ? 'project-gallery-major' : ''}`}>
      <div className="project-card-information">
        <div className="project-card-labels">
          {spotlight && <span className="project-major-label">Major academic project</span>}
          <span className="project-visibility">{privateProject ? <Lock size={12} /> : <Github size={12} />}{privateProject ? 'Private case study' : 'Public project'}</span>
        </div>
        <div className="project-card-copy">
          <h3><Link className="project-title-link" to={`/projects/${project.slug}`}>{project.title}</Link></h3>
          <p className="project-card-description">{spotlight ? project.summary : project.subtitle}</p>
          {spotlight && <ul className="project-major-features">{project.keyFeatures.slice(0, 3).map(feature => <li key={feature}><CircleCheck size={14} />{feature}</li>)}</ul>}
        </div>
        <div className="project-card-stack">
          {project.technologies.slice(0, spotlight ? 6 : 3).map(tech => <span key={tech}>{tech}</span>)}
          {project.technologies.length > (spotlight ? 6 : 3) && <span title={project.technologies.join(', ')}>+{project.technologies.length - (spotlight ? 6 : 3)}</span>}
        </div>
        <p className="project-card-status">{project.status}</p>
        {project.disclaimer && <p className="project-card-disclaimer"><AlertTriangle size={13}/><span>{project.disclaimer}</span></p>}
        <ProjectLinks project={project} />
      </div>
      {spotlight ? (
        <div className="project-major-preview">
          <div className="project-preview-device">
            <div className="project-preview-topbar"><span/><span/><span/><strong>AnesthAI SafeDose</strong></div>
            <img src="/projects/anesthai-dashboard.webp" alt="Actual AnesthAI SafeDose perioperative command center demonstration with synthetic data" width={1400} height={788} loading="lazy" decoding="async" />
          </div>
          <p className="project-preview-caption">Application screenshot · Synthetic demonstration data</p>
        </div>
      ) : <ProjectArtwork project={project} />}
    </article>
  );
}
