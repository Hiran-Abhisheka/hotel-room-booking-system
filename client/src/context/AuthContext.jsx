// Authentication session for the staff portal.
//
// The token lives in sessionStorage (per-tab) and is validated for "exp" on
// load. The JWT signature is checked by the server; the client only reads the
// expiry so an obviously stale session is not shown as logged in.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { login as apiLogin } from '../services/authApi';
import { resetUnauthorizedState, setUnauthorizedHandler } from '../services/apiClient';
import { isTokenExpired } from '../utils/jwt';

const STORAGE_KEY = 'hotel.auth';

const AuthContext = createContext(null);

function readStoredSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw);

    if (!parsed || typeof parsed.token !== 'string' || !parsed.user) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

function clearStoredSession() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage can be unavailable in private modes; the in-memory state still works.
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    const stored = readStoredSession();

    if (!stored || isTokenExpired(stored.token)) {
      clearStoredSession();
      return null;
    }

    return stored;
  });
  const [status, setStatus] = useState(() => (session ? 'authenticated' : 'anonymous'));

  const logout = useCallback(() => {
    clearStoredSession();
    setSession(null);
    setStatus('anonymous');
  }, []);

  // A 401 from any authenticated request invalidates this session once.
  useEffect(() => {
    setUnauthorizedHandler(logout);
  }, [logout]);

  const login = useCallback(async (email, password) => {
    const result = await apiLogin(email, password);
    const next = { token: result.token, user: result.user };

    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Still keep the session in memory when storage is blocked.
    }

    resetUnauthorizedState();
    setSession(next);
    setStatus('authenticated');

    return next;
  }, []);

  const value = useMemo(
    () => ({
      status,
      user: session ? session.user : null,
      token: session ? session.token : null,
      login,
      logout,
    }),
    [status, session, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }

  return context;
}
