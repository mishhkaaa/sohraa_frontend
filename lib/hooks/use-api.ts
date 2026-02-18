'use client';

import { useState, useCallback, useEffect } from 'react';
import { ApiError } from '../api/client';

interface UseApiState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

interface UseApiOptions {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export function useApi<T>(
  apiFunction: () => Promise<T>,
  dependencies: any[] = [],
  options?: UseApiOptions
) {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      try {
        const result = await apiFunction();
        if (isMounted) {
          setState({ data: result, isLoading: false, error: null });
          options?.onSuccess?.();
        }
      } catch (error) {
        const errorMessage =
          error instanceof ApiError
            ? error.apiMessage
            : error instanceof Error
              ? error.message
              : 'An error occurred';

        if (isMounted) {
          setState({ data: null, isLoading: false, error: errorMessage });
          options?.onError?.(errorMessage);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, dependencies);

  return state;
}

export function useMutation<T, D = any>(
  mutationFn: (data: D) => Promise<T>,
  options?: UseApiOptions
) {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    isLoading: false,
    error: null,
  });

  const mutate = useCallback(
    async (data: D) => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      try {
        const result = await mutationFn(data);
        setState({ data: result, isLoading: false, error: null });
        options?.onSuccess?.();
        return result;
      } catch (error) {
        const errorMessage =
          error instanceof ApiError
            ? error.apiMessage
            : error instanceof Error
              ? error.message
              : 'An error occurred';

        setState({ data: null, isLoading: false, error: errorMessage });
        options?.onError?.(errorMessage);
        throw error;
      }
    },
    [mutationFn, options]
  );

  return {
    ...state,
    mutate,
  };
}
