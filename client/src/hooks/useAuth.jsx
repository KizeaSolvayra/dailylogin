import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ApiError, api } from '../lib/api.js';

const AuthContext = createContext(null);

export function getBrowserTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta';
  } catch {
    return 'Asia/Jakarta';
  }
}

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [sessionExpired, setSessionExpired] = useState(false);

  const meQuery = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      try {
        const res = await api.getMe();
        return res.user;
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) {
          return null;
        }
        throw err;
      }
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  const user = meQuery.data || null;

  useEffect(() => {
    if (user) {
      setSessionExpired(false);
    }
  }, [user]);

  const markSessionExpired = useCallback(() => {
    setSessionExpired(true);
    queryClient.setQueryData(['auth', 'me'], null);
    queryClient.removeQueries({ queryKey: ['progress'] });
  }, [queryClient]);

  const loginWithGoogle = useCallback(
    async (credential) => {
      const timezone = getBrowserTimeZone();
      const res = await api.loginWithGoogle(credential, timezone);
      setSessionExpired(false);
      queryClient.setQueryData(['auth', 'me'], res.user);
      await queryClient.invalidateQueries({ queryKey: ['progress'] });
      return res.user;
    },
    [queryClient]
  );

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch (err) {
      // If session already expired on server, still clear local UI state
      if (!(err instanceof ApiError && err.status === 401)) {
        throw err;
      }
    }
    setSessionExpired(false);
    queryClient.setQueryData(['auth', 'me'], null);
    queryClient.removeQueries({ queryKey: ['progress'] });
  }, [queryClient]);

  const deleteAccount = useCallback(async () => {
    await api.deleteAccount();
    setSessionExpired(false);
    queryClient.setQueryData(['auth', 'me'], null);
    queryClient.removeQueries({ queryKey: ['progress'] });
  }, [queryClient]);

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isLoading: meQuery.isLoading,
    authError: meQuery.error,
    sessionExpired,
    markSessionExpired,
    loginWithGoogle,
    logout,
    deleteAccount,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus dipakai di dalam AuthProvider');
  }
  return ctx;
}
