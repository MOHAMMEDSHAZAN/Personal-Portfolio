import { useMemo, useState } from 'react';
import { LayoutGrid, List, Search, X } from 'lucide-react';
import { ADDITIONAL_PROJECTS, FEATURED_PROJECTS, PROJECT_FILTERS, type ProjectCategory, type ProjectItem } from '../data/projects';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProjectCard } from '../components/portfolio/ProjectCard';

const ALL_PROJECTS = [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('All Projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibility, setVisibility] = useState<'all' | 'public' | 'case-studies'>('all');
  const [layout, setLayout] = useState<'gallery' | 'list'>('gallery');
  const matches = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ALL_PROJECTS.filter(project => {
      const categoryMatches = filter === 'All Projects' || project.filters.includes(filter);
      const haystack = [project.title, project.subtitle, project.summary, project.categoryLabel, ...project.technologies].join(' ').toLowerCase();
      const visibilityMatches = visibility === 'all' || (visibility === 'public' ? project.visibility === 'Public' : project.visibility !== 'Public');
      return categoryMatches && visibilityMatches && (!query || haystack.includes(query));
    });
  }, [filter, searchQuery, visibility]);
  const major = matches.find(project => project.slug === 'anesthai-safedose');
  const featured = matches.filter(project => project.featured && project !== major);
  const additional = matches.filter(project => !project.featured);
  const reset = () => { setFilter('All Projects'); setSearchQuery(''); setVisibility('all'); };

  function renderGroup(title: string, projects: ProjectItem[]) {
    if (!projects.length) return null;
    return (
      <div className="project-gallery-group">
        <div className="project-gallery-group-heading"><h3>{title}</h3><span>{projects.length} {projects.length === 1 ? 'project' : 'projects'}</span></div>
        <div className={`project-gallery-grid ${title === 'Selected engineering work' ? 'project-gallery-featured' : ''} ${layout === 'list' ? 'project-gallery-list' : ''}`}>
          {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    );
  }

  return (
    <section id="projects" className="project-gallery-section relative border-t border-midnight-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Selected Work" title="My Projects" subtitle="Explore my academic research, software engineering projects, AI systems and full-stack applications." />
        <div className="project-gallery-toolbar">
          <div className="project-search-wrap">
            <Search size={18} aria-hidden="true" />
            <input type="search" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="Find a project or technology..." aria-label="Search projects" />
            {searchQuery && <button type="button" onClick={() => setSearchQuery('')} aria-label="Clear project search"><X size={17} /></button>}
          </div>
          <div className="project-layout-toggle" role="group" aria-label="Project display">
            <button type="button" aria-pressed={layout === 'gallery'} onClick={() => setLayout('gallery')}><LayoutGrid size={16} /> Gallery</button>
            <button type="button" aria-pressed={layout === 'list'} onClick={() => setLayout('list')}><List size={17} /> List</button>
          </div>
          <div className="project-visibility-filter" role="group" aria-label="Filter project availability">
            {([['all', 'All work'], ['public', 'Public repositories'], ['case-studies', 'Case studies']] as const).map(([value, label]) => <button key={value} type="button" aria-pressed={visibility === value} onClick={() => setVisibility(value)}>{label}</button>)}
          </div>
          <div className="project-gallery-filter" role="group" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map(category => <button type="button" key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>)}
          </div>
          <div className="project-result-count" role="status">{matches.length} of {ALL_PROJECTS.length} projects{(filter !== 'All Projects' || searchQuery || visibility !== 'all') && <button type="button" onClick={reset}>Clear filters</button>}</div>
        </div>
        {major && <ProjectCard project={major} spotlight />}
        {renderGroup('Selected engineering work', featured)}
        {renderGroup('More projects & research', additional)}
        {matches.length === 0 && <div className="project-gallery-empty"><Search size={30}/><h3>No matching projects</h3><p>Try another keyword or category.</p><button type="button" onClick={reset}>Reset filters</button></div>}
      </div>
    </section>
  );
}
