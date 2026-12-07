import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import * as AuthContextModule from '../../context/AuthContext';

describe('ProtectedRoute Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderWithRouter = ({
    initialEntry = '/protected',
    allowedRoles = undefined,
    childContent = <div data-testid="protected-content">Secret Dashboard</div>
  } = {}) => {
    return render(
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/login" element={<div data-testid="login-page">Login Page</div>} />
          <Route path="/" element={<div data-testid="home-page">Public Home</div>} />
          <Route
            path="/protected"
            element={<ProtectedRoute allowedRoles={allowedRoles}>{childContent}</ProtectedRoute>}
          />
        </Routes>
      </MemoryRouter>
    );
  };

  it('renders loading indicator while session authentication is in progress', () => {
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: null,
      isAuthenticated: false,
      isLoading: true
    });

    renderWithRouter();

    expect(screen.getByRole('status', { name: /authenticating session/i })).toBeInTheDocument();
    expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    expect(screen.queryByTestId('login-page')).not.toBeInTheDocument();
  });

  it('redirects unauthenticated visitor to /login', () => {
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: null,
      isAuthenticated: false,
      isLoading: false
    });

    renderWithRouter();

    expect(screen.getByTestId('login-page')).toBeInTheDocument();
    expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
  });

  it('redirects authenticated user without authorized role to /', () => {
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: { name: 'Customer User', role: 'customer' },
      isAuthenticated: true,
      isLoading: false
    });

    renderWithRouter({ allowedRoles: ['admin'] });

    expect(screen.getByTestId('home-page')).toBeInTheDocument();
    expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
  });

  it('renders protected child content when user is authenticated and authorized', () => {
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: { name: 'Admin User', role: 'admin' },
      isAuthenticated: true,
      isLoading: false
    });

    renderWithRouter({ allowedRoles: ['admin'] });

    expect(screen.getByTestId('protected-content')).toBeInTheDocument();
    expect(screen.queryByTestId('login-page')).not.toBeInTheDocument();
  });

  it('allows access to general protected route without role restrictions', () => {
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: { name: 'Customer User', role: 'customer' },
      isAuthenticated: true,
      isLoading: false
    });

    renderWithRouter(); // No allowedRoles specified

    expect(screen.getByTestId('protected-content')).toBeInTheDocument();
  });
});
