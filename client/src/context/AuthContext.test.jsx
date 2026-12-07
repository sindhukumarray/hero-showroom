import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, act, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import api, { TOKEN_STORAGE_KEY } from '../services/api';
import * as authService from '../services/authService';
import { AuthProvider, useAuth } from './AuthContext';
import ProtectedRoute from '../components/auth/ProtectedRoute';

const SessionInspector = () => {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  if (isLoading) return <div data-testid="auth-loading">Loading session...</div>;
  return (
    <div>
      <div data-testid="auth-status">{isAuthenticated ? 'authenticated' : 'anonymous'}</div>
      <div data-testid="auth-user">{user ? user.email : 'none'}</div>
      <button type="button" onClick={logout}>
        Sign Out
      </button>
    </div>
  );
};

describe('AuthContext & 401 Synchronization', () => {
  const originalAdapter = api.defaults.adapter;

  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    api.defaults.adapter = originalAdapter;
  });

  afterEach(() => {
    api.defaults.adapter = originalAdapter;
  });

  it('restores valid session from localStorage token', async () => {
    localStorage.setItem(TOKEN_STORAGE_KEY, 'valid-jwt-token');
    const getCurrentUserSpy = vi.spyOn(authService, 'getCurrentUser').mockResolvedValue({
      success: true,
      data: { user: { _id: 'u1', name: 'Aarav', email: 'aarav@example.com', role: 'customer' } }
    });

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div data-testid="login-screen">Login Screen</div>} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <div data-testid="protected-dashboard">Protected Dashboard</div>
                  <SessionInspector />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByTestId('protected-dashboard')).toBeInTheDocument();
    expect(screen.getByTestId('auth-status')).toHaveTextContent('authenticated');
    expect(screen.getByTestId('auth-user')).toHaveTextContent('aarav@example.com');
    expect(localStorage.getItem(TOKEN_STORAGE_KEY)).toBe('valid-jwt-token');
    expect(getCurrentUserSpy).toHaveBeenCalledTimes(1);
  });

  it('clears AuthContext state and redirects ProtectedRoute on mid-session 401 from api interceptor', async () => {
    localStorage.setItem(TOKEN_STORAGE_KEY, 'expired-mid-session-token');
    vi.spyOn(authService, 'getCurrentUser').mockResolvedValue({
      success: true,
      data: { user: { _id: 'u1', name: 'Aarav', email: 'aarav@example.com', role: 'customer' } }
    });

    api.defaults.adapter = async (config) => {
      const error = new Error('Unauthorized');
      error.config = config;
      error.response = {
        status: 401,
        data: { success: false, message: 'Token expired' }
      };
      return Promise.reject(error);
    };

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div data-testid="login-screen">Login Screen</div>} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <div data-testid="protected-dashboard">Protected Dashboard</div>
                  <SessionInspector />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByTestId('protected-dashboard')).toBeInTheDocument();

    // Trigger a protected API request that responds with HTTP 401 through real api.js interceptor
    await act(async () => {
      await expect(api.get('/leads/my')).rejects.toMatchObject({ statusCode: 401 });
    });

    await waitFor(() => {
      expect(screen.getByTestId('login-screen')).toBeInTheDocument();
    });
    expect(screen.queryByTestId('protected-dashboard')).not.toBeInTheDocument();
    expect(localStorage.getItem(TOKEN_STORAGE_KEY)).toBeNull();
  });

  it('does NOT remove stored token on transient 500 or network failure during boot or active session', async () => {
    localStorage.setItem(TOKEN_STORAGE_KEY, 'valid-token-during-outage');
    const getCurrentUserSpy = vi
      .spyOn(authService, 'getCurrentUser')
      .mockRejectedValueOnce({ statusCode: 500, message: 'Internal Server Error' });

    render(
      <MemoryRouter initialEntries={['/']}>
        <AuthProvider>
          <SessionInspector />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId('auth-status')).toHaveTextContent('anonymous');
    });
    // Token preserved for transient 500 error on restore
    expect(localStorage.getItem(TOKEN_STORAGE_KEY)).toBe('valid-token-during-outage');

    // Now test an active authenticated session encountering a 500 error from api.js
    getCurrentUserSpy.mockResolvedValueOnce({
      success: true,
      data: { user: { _id: 'u1', name: 'Aarav', email: 'aarav@example.com', role: 'customer' } }
    });

    api.defaults.adapter = async (config) => {
      const error = new Error('Server Error');
      error.config = config;
      error.response = {
        status: 500,
        data: { success: false, message: 'Server Unavailable' }
      };
      return Promise.reject(error);
    };

    const { unmount } = render(
      <MemoryRouter initialEntries={['/']}>
        <AuthProvider>
          <SessionInspector />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByTestId('auth-user').some((el) => el.textContent === 'aarav@example.com')).toBe(true);
    });

    await act(async () => {
      await expect(api.get('/leads/my')).rejects.toMatchObject({ statusCode: 500 });
    });

    // Session remains authenticated and token remains intact
    expect(screen.getAllByTestId('auth-user').some((el) => el.textContent === 'aarav@example.com')).toBe(true);
    expect(localStorage.getItem(TOKEN_STORAGE_KEY)).toBe('valid-token-during-outage');
    unmount();
  });

  it('synchronizes logout state and clears localStorage token', async () => {
    localStorage.setItem(TOKEN_STORAGE_KEY, 'active-token');
    vi.spyOn(authService, 'getCurrentUser').mockResolvedValue({
      success: true,
      data: { user: { _id: 'u1', name: 'Aarav', email: 'aarav@example.com', role: 'customer' } }
    });
    const logoutSpy = vi.spyOn(authService, 'logout').mockResolvedValue({ success: true });

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div data-testid="login-screen">Login Screen</div>} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <SessionInspector />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('aarav@example.com')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /sign out/i }));

    await waitFor(() => {
      expect(screen.getByTestId('login-screen')).toBeInTheDocument();
    });
    expect(logoutSpy).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem(TOKEN_STORAGE_KEY)).toBeNull();
  });
});
