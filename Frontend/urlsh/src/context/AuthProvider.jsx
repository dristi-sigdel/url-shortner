import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants/storageKeys.js';
import { login as apiLogin, logout as apiLogout, getAccessToken } from '../api/auth.js';

export const AuthContext = createContext({
  token: null,
  isAuthenticated: false,
  login: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getAccessToken());

  useEffect(() => {
    // Keep state in sync with localStorage updates from other tabs
    const handler = () => setToken(getAccessToken());
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const login = useCallback(async ({ username, password }) => {
    const res = await apiLogin({ username, password });
    setToken(res.access_token);
    return res;
  }, []);

  const logout = useCallback(() => {
    apiLogout();
    setToken(null);
  }, []);

  const value = useMemo(() => ({
    token,
    isAuthenticated: Boolean(token),
    login,
    logout,
  }), [token, login, logout]);

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
