import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as authService from '../services/authService';
import { TOKEN_STORAGE_KEY, AUTH_UNAUTHORIZED_EVENT } from '../services/api';

const AuthContext = createContext(null);

/**
 * Authentication Context Provider
 * Manages user authentication state, token persistence, and session lifecycle.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const clearLocalSession = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
    setUser(null);
    setToken(null);
  }, []);

  /**
   * Subscribe to mid-session 401 unauthorized events from Axios interceptor
   * so React auth state stays synchronized without triggering extra API calls.
   */
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleUnauthorized = () => {
      clearLocalSession();
      setIsLoading(false);
    };

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => {
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
    };
  }, [clearLocalSession]);

  /**
   * Refreshes the active user's profile from the backend session endpoint
   */
  const refreshUser = useCallback(async () => {
    try {
      const res = await authService.getCurrentUser();
      const freshUser = res?.data?.user || res?.user || null;
      setUser(freshUser);
      return freshUser;
    } catch (err) {
      if (err?.statusCode === 401) {
        clearLocalSession();
      }
      throw err;
    }
  }, [clearLocalSession]);

  /**
   * Session Initialization: Restore authenticated session if a valid token exists
   */
  useEffect(() => {
    let isMounted = true;

    const initializeAuth = async () => {
      let storedToken = null;
      try {
        storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
      } catch {
        storedToken = null;
      }

      if (!storedToken) {
        if (isMounted) {
          setIsLoading(false);
        }
        return;
      }

      try {
        if (isMounted) {
          setToken(storedToken);
        }
        const res = await authService.getCurrentUser();
        if (isMounted) {
          const authenticatedUser = res?.data?.user || res?.user || null;
          setUser(authenticatedUser);
        }
      } catch (err) {
        // Only invalidate stored token on explicit 401/403 auth rejection;
        // preserve stored token across transient network/500 outages
        if (err?.statusCode === 401 || err?.statusCode === 403) {
          clearLocalSession();
        } else if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      isMounted = false;
    };
  }, [clearLocalSession]);

  /**
   * Login handler
   * @param {object} credentials
   * @param {string} credentials.email
   * @param {string} credentials.password
   */
  const login = useCallback(async ({ email, password }) => {
    const res = await authService.login({ email, password });
    const accessToken = res?.data?.accessToken || res?.accessToken;
    const authenticatedUser = res?.data?.user || res?.user;

    if (accessToken) {
      try {
        localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
      } catch {
        // Safe fallback
      }
      setToken(accessToken);
    }

    if (authenticatedUser) {
      setUser(authenticatedUser);
    }

    return res;
  }, []);

  /**
   * Register handler
   * @param {object} registrationData
   */
  const register = useCallback(async ({ name, email, password, phone }) => {
    return await authService.register({ name, email, password, phone });
  }, []);

  /**
   * Logout handler
   * Acknowledges session termination on backend and wipes local session state
   */
  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Regardless of backend response, always clear client session
    } finally {
      clearLocalSession();
    }
  }, [clearLocalSession]);

  const value = {
    user,
    token,
    isAuthenticated: Boolean(user && token),
    isLoading,
    login,
    register,
    logout,
    refreshUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to consume authentication context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
