import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchPublicGitHubStats } from '../src/services/githubApi';

describe('githubApi', () => {
  afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('aggregates public repos and stars accurately', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => [
          {
            id: 1,
            name: 'TaskNova',
            description: 'Task board',
            html_url: 'https://github.com/MOHAMMEDSHAZAN/TaskNova',
            homepage: null,
            stargazers_count: 1,
            forks_count: 0,
            language: 'TypeScript',
            updated_at: '2026-08-14T11:55:55Z',
            pushed_at: '2026-06-11T14:56:54Z',
            topics: [],
            fork: false,
          },
          {
            id: 2,
            name: 'forked-repo',
            description: 'Ignored fork',
            html_url: 'https://github.com/x/y',
            homepage: null,
            stargazers_count: 99,
            forks_count: 0,
            language: 'Go',
            updated_at: '2026-01-01T00:00:00Z',
            pushed_at: '2026-01-01T00:00:00Z',
            topics: [],
            fork: true,
          },
        ],
      }),
    );

    const stats = await fetchPublicGitHubStats('MOHAMMEDSHAZAN');
    expect(stats.publicReposCount).toBe(1);
    expect(stats.totalStars).toBe(1);
    expect(stats.languages[0]).toEqual({ name: 'TypeScript', count: 1 });
  });

  it('surfaces rate limit errors gracefully', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 403,
      }),
    );

    await expect(fetchPublicGitHubStats('MOHAMMEDSHAZAN')).rejects.toThrow(/rate limit/i);
  });
});
