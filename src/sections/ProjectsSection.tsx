import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
} from '../data/projects';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/animations/Reveal';
import { ProjectCard } from '../components/portfolio/ProjectCard';
import { cn } from '../utils/cn';

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('All Projects');
  const [searchQuery, setSearchQuery] = useState('');

  const matchProject = (title: string, summary: string, techs: string[], filters: string[]) => {
    const matchesCategory = filter === 'All Projects' || filters.includes(filter);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      title.toLowerCase().includes(q) ||
      summary.toLowerCase().includes(q) ||
      techs.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  };

  const featuredFiltered = useMemo(
    () =>
      FEATURED_PROJECTS.filter((p) =>
        matchProject(p.title, p.summary, p.technologies, p.filters),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filter, searchQuery],
  );

  const additionalFiltered = useMemo(
    () =>
      ADDITIONAL_PROJECTS.filter((p) =>
        matchProject(p.title, p.summary, p.technologies, p.filters),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filter, searchQuery],
  );

  return (
    <section
      id="projects"
      className="relative border-t border-midnight-border bg-midnight-secondary/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Selected Work"
            title="My Engineering Projects"
            subtitle="Selected work across healthcare AI, software reliability, developer tools and full-stack engineering."
          />
        </Reveal>

        {/* Controls */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 font-mono text-xs transition',
                  filter === cat
                    ? 'border-accent-cyan bg-accent-cyan/15 text-accent-cyan'
                    : 'border-midnight-border bg-midnight-card/70 text-text-secondary hover:border-accent-cyan/40 hover:text-text-primary',
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-midnight-border bg-midnight-card py-2.5 pl-9 pr-4 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-accent-cyan focus:outline-none"
            />
          </div>
        </div>

        {/* Featured grid */}
        {featuredFiltered.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredFiltered.map((project, idx) => (
              <Reveal key={project.slug} delay={Math.min(idx * 0.05, 0.2)} className={project.slug === "anesthai-safedose" ? "min-w-0 md:col-span-2" : "min-w-0"}>
                <ProjectCard project={project} spotlight={project.slug === "anesthai-safedose"} />
              </Reveal>
            ))}
          </div>
        )}

        {/* Additional gallery */}
        {additionalFiltered.length > 0 && (
          <div className="mt-16">
            <div className="mb-6 flex items-center justify-between border-b border-midnight-border pb-3">
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Additional Projects &amp; Research
              </h3>
              <span className="font-mono text-xs text-text-secondary">
                {additionalFiltered.length} items
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {additionalFiltered.map((project) => (
                <ProjectCard key={project.slug} project={project} compact />
              ))}
            </div>
          </div>
        )}

        {featuredFiltered.length === 0 && additionalFiltered.length === 0 && (
          <div className="glass-panel rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-text-primary">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-text-secondary">
              Try clearing your search or switching back to &ldquo;All Projects&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All Projects');
                setSearchQuery('');
              }}
              className="mt-5 rounded-lg bg-accent-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-blue/80"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
