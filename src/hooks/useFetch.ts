import { useState, useEffect } from 'react';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function useFetch<T>(url: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      setState(prev => ({ ...prev, loading: true, error: null }));

      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        const json = await response.json() as T;
        setState(prev => ({ ...prev, data: json, loading: false }));
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
        setState(prev => ({ ...prev, error: errorMessage, loading: false }));
      }
    };

    fetchData();
  }, [url]);

  return state;
}

export default useFetch;