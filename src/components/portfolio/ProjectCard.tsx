import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowUpRight, CircleCheck, ExternalLink, Github, Lock } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { AnesthAIScreenshots } from './AnesthAIScreenshots';
import { ProjectExperience } from './ProjectExperience';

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
  const privateProject = project.visibility !== 'Public';
  return (
    <article className={`project-gallery-card ${spotlight ? 'project-gallery-major' : ''}`}>
      {!spotlight && <ProjectExperience project={project} />}
      <div className="project-card-information">
        <div className="project-card-labels">
          {spotlight && <span className="project-major-label">Major academic project</span>}
          <span className="project-visibility">{privateProject ? <Lock size={12} /> : <Github size={12} />}{privateProject ? (project.visibility === 'Source not publicly available' ? 'Personal / academic case study' : 'Private case study') : 'Public project'}</span>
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
      {spotlight && <AnesthAIScreenshots />}
    </article>
  );
}
