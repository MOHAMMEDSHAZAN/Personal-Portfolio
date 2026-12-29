import { ExternalLink, Github, RefreshCw, Star } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useGitHub } from '../hooks/useGitHub';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/animations/Reveal';

export function GitHubSection() {
  const username =
    (import.meta.env.VITE_GITHUB_USERNAME as string | undefined)?.trim() || PROFILE.githubUsername;
  const { data, loading, error, reload } = useGitHub(username);

  return (
    <section
      id="github"
      className="relative border-t border-midnight-border bg-midnight-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal>
            <SectionHeader
              eyebrow="Open Source"
              title="Live Public GitHub Activity"
              subtitle={`Fetched dynamically from the public GitHub API for @${username}. Private repositories are never queried or exposed.`}
              className="mb-0"
            />
          </Reveal>
          <div className="mb-8 flex items-center gap-2 sm:mb-2">
            <button
              type="button"
              onClick={() => void reload()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-midnight-border bg-midnight-card px-3.5 py-2 font-mono text-xs text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-blue/80"
            >
              <Github className="h-3.5 w-3.5" />
              View Profile
            </a>
          </div>
        </div>

        <div className="mt-10">
          {loading && (
            <div className="grid gap-4 sm:grid-cols-3">
              {[0, 1, 2].map((n) => (
                <div
                  key={n}
                  className="glass-panel h-28 animate-pulse rounded-2xl bg-midnight-card/60"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="glass-panel rounded-2xl border-status-warning/30 p-6 text-sm text-text-secondary">
              <p className="font-medium text-text-primary">Could not load live GitHub data</p>
              <p className="mt-1">{error}</p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-accent-cyan hover:underline"
              >
                Browse repositories directly on GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          {!loading && !error && data && (
            <>
              {/* Metrics row */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="glass-panel rounded-2xl p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                    Public Repositories
                  </p>
                  <p className="mt-2 font-display text-4xl font-bold text-text-primary">
                    {data.publicReposCount}
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                    Public Stars Received
                  </p>
                  <p className="mt-2 font-display text-4xl font-bold text-accent-cyan">
                    {data.totalStars}
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                    Top Public Languages
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {data.languages.map((lang) => (
                      <span
                        key={lang.name}
                        className="rounded-md border border-midnight-border bg-midnight-elevated px-2.5 py-1 font-mono text-[11px] text-text-primary"
                      >
                        {lang.name} ({lang.count})
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Latest updated repos */}
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {data.recentRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-text-primary">
                          {repo.name}
                        </h3>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-text-secondary" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-secondary">
                        {repo.description || 'Public repository on GitHub.'}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-text-secondary">
                      <span>{repo.language || 'Mixed'}</span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-status-warning" />
                        {repo.stargazers_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
              {data.fromCache && (
                <p className="mt-4 font-mono text-[10px] text-text-secondary">
                  Serving cached public GitHub snapshot to respect API rate limits.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
