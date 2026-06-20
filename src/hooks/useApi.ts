"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { AxiosError } from "axios";
import { api } from "@/lib/api/client";

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiOptions {
  onSuccess?: (data: unknown) => void;
  onError?: (error: string) => void;
}

export function useApi<T>(options?: UseApiOptions) {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const optionsRef = useRef(options);
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const execute = useCallback(
    async (
      apiCall: () => Promise<T>
    ): Promise<{ success: boolean; data?: T; error?: string }> => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const data = await apiCall();
        setState({ data, loading: false, error: null });
        optionsRef.current?.onSuccess?.(data);
        return { success: true, data };
      } catch (err) {
        const error =
          err instanceof AxiosError
            ? err.response?.data?.message || err.message
            : "An unexpected error occurred";

        setState((prev) => ({ ...prev, loading: false, error }));
        optionsRef.current?.onError?.(error);
        return { success: false, error };
      }
    },
    []
  );

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    ...state,
    execute,
    reset,
  };
}

export function useGet<T>(url: string, options?: UseApiOptions) {
  const { execute, ...rest } = useApi<T>(options);

  const fetch = useCallback(
    (params?: object) => execute(() => api.get<T>(url, params)),
    [execute, url]
  );

  return { ...rest, fetch };
}

export function usePost<T, D = object>(url: string, options?: UseApiOptions) {
  const { execute, ...rest } = useApi<T>(options);

  const submit = useCallback(
    (data: D) => execute(() => api.post<T>(url, data as object)),
    [execute, url]
  );

  return { ...rest, submit };
}

export function usePut<T, D = object>(url: string, options?: UseApiOptions) {
  const { execute, ...rest } = useApi<T>(options);

  const update = useCallback(
    (data: D) => execute(() => api.put<T>(url, data as object)),
    [execute, url]
  );

  return { ...rest, update };
}

export function useDelete<T>(url: string, options?: UseApiOptions) {
  const { execute, ...rest } = useApi<T>(options);

  const remove = useCallback(
    () => execute(() => api.delete<T>(url)),
    [execute, url]
  );

  return { ...rest, remove };
}

export function useFormSubmit<T, D = object>(
  url: string,
  options?: UseApiOptions
) {
  const { submit, ...rest } = usePost<T, D>(url, options);

  const handleSubmit = useCallback(
    async (formData: D) => {
      const result = await submit(formData);
      return result;
    },
    [submit]
  );

  return { ...rest, handleSubmit };
}
