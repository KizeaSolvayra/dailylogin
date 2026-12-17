import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ApiError, api } from '../lib/api.js';
import { useAuth } from './useAuth.jsx';

export function useEventStatus() {
  return useQuery({
    queryKey: ['eventStatus'],
    queryFn: api.getStatus,
    staleTime: 60 * 1000,
    retry: 1,
  });
}

export function useProgress() {
  const { isAuthenticated, markSessionExpired } = useAuth();

  return useQuery({
    queryKey: ['progress'],
    queryFn: async () => {
      try {
        const res = await api.getProgress();
        return res.progress;
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) {
          markSessionExpired();
        }
        throw err;
      }
    },
    enabled: isAuthenticated,
    retry: (count, err) => {
      if (err instanceof ApiError && err.status === 401) return false;
      return count < 1;
    },
  });
}

export function useCheckInMutation({ onSuccessCallback, onErrorCallback } = {}) {
  const queryClient = useQueryClient();
  const { markSessionExpired } = useAuth();

  return useMutation({
    mutationFn: api.checkin,
    onSuccess: (data) => {
      if (data?.progress) {
        queryClient.setQueryData(['progress'], data.progress);
      } else {
        queryClient.invalidateQueries({ queryKey: ['progress'] });
      }
      onSuccessCallback?.(data);
    },
    onError: (err) => {
      if (err instanceof ApiError) {
        if (err.status === 401) {
          markSessionExpired();
        } else if (err.progress) {
          queryClient.setQueryData(['progress'], err.progress);
        }
      }
      onErrorCallback?.(err);
    },
  });
}
