import { useState, useCallback } from 'react';

type AiAction<TInput, TOutput> = (input: TInput) => Promise<TOutput>;

interface UseAiAction<TInput, TOutput> {
  execute: (input: TInput) => void;
  data: TOutput | null;
  error: string | null;
  isLoading: boolean;
}

export const useAiAction = <TInput, TOutput>(
  action: AiAction<TInput, TOutput>
): UseAiAction<TInput, TOutput> => {
  const [data, setData] = useState<TOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const execute = useCallback(
    async (input: TInput) => {
      setIsLoading(true);
      setError(null);
      setData(null);

      try {
        const result = await action(input);
        setData(result);
      } catch (e: any) {
        setError(e.message || 'An unexpected error occurred.');
      } finally {
        setIsLoading(false);
      }
    },
    [action]
  );

  return { execute, data, error, isLoading };
};
