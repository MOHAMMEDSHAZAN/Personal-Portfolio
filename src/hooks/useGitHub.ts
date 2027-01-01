import { useCallback, useEffect, useState } from 'react';
import { fetchPublicGitHubStats, type GitHubStatsPayload } from '../services/githubApi';

export function useGitHub(username: string) {
  const [data, setData] = useState<GitHubStatsPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const stats = await fetchPublicGitHubStats(username);
      setData(stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load GitHub data.');
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    void load();
  }, [load]);

  return { data, loading, error, reload: load };
}
