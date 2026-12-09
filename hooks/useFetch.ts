'use client';

// Hook genérico para buscar dados com loading, erro e "tentar novamente".
// As páginas usam useProducts/useProduct, que são atalhos para este hook.

import { useCallback, useEffect, useState } from 'react';
import { ApiError, friendlyMessage } from '@/lib/api';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
  retry: () => void;
}

export function useFetch<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: unknown[],
): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await fetcher(controller.signal);
        setData(result);
      } catch (err) {
        if (controller.signal.aborted) return; // componente saiu da tela
        setError(err instanceof ApiError ? err : new ApiError(friendlyMessage(0), 0));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { data, loading, error, retry };
}
