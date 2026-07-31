import { useCallback, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { dedupeByRegNumber } from '../utils/dedupe';
import type { Recruit } from '../types/recruit';

interface UseRecruitsResult {
  recruits: Recruit[];
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refresh: () => Promise<void>;
}

export function useRecruits(): UseRecruitsResult {
  const [recruits, setRecruits] = useState<Recruit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchRecruits = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setError(
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to a .env.local file and restart the dev server.',
      );
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('recruits')
        .select('*')
        .order('submitted_at', { ascending: false });

      if (fetchError) throw fetchError;

      setRecruits(dedupeByRegNumber((data ?? []) as Recruit[]));
      setLastUpdated(new Date());
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to reach the Supabase connection.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecruits();
  }, [fetchRecruits]);

  return { recruits, loading, error, lastUpdated, refresh: fetchRecruits };
}
