export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  pushed_at: string;
  topics: string[];
  fork: boolean;
}

export interface GitHubStatsPayload {
  username: string;
  publicReposCount: number;
  totalStars: number;
  languages: Array<{ name: string; count: number }>;
  recentRepos: GitHubRepoSummary[];
  fetchedAt: number;
  fromCache: boolean;
}

const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

function getCacheKey(username: string): string {
  return `ms_github_cache_${username.toLowerCase()}`;
}

export function readCachedGitHub(username: string): GitHubStatsPayload | null {
  try {
    const raw = sessionStorage.getItem(getCacheKey(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GitHubStatsPayload;
    if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) {
      sessionStorage.removeItem(getCacheKey(username));
      return null;
    }
    return { ...parsed, fromCache: true };
  } catch {
    return null;
  }
}

function writeCachedGitHub(payload: GitHubStatsPayload): void {
  try {
    sessionStorage.setItem(getCacheKey(payload.username), JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchPublicGitHubStats(username: string): Promise<GitHubStatsPayload> {
  const cached = readCachedGitHub(username);
  if (cached) return cached;

  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
      },
    },
  );

  if (response.status === 403 || response.status === 429) {
    throw new Error('GitHub public API rate limit reached. Please retry in a few minutes.');
  }
  if (!response.ok) {
    throw new Error(`Unable to fetch public GitHub repositories (HTTP ${response.status}).`);
  }

  const repos = (await response.json()) as GitHubRepoSummary[];
  const ownRepos = repos.filter((r) => !r.fork);

  const langCounts = new Map<string, number>();
  let totalStars = 0;

  for (const repo of ownRepos) {
    totalStars += repo.stargazers_count || 0;
    if (repo.language) {
      langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
    }
  }

  const languages = Array.from(langCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const payload: GitHubStatsPayload = {
    username,
    publicReposCount: ownRepos.length,
    totalStars,
    languages,
    recentRepos: ownRepos.slice(0, 6),
    fetchedAt: Date.now(),
    fromCache: false,
  };

  writeCachedGitHub(payload);
  return payload;
}
