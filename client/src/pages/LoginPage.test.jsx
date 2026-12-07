import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LoginPage, { getSafeRedirectPath } from './LoginPage';
import * as AuthContextModule from '../context/AuthContext';
import FavoriteButton from '../components/favorites/FavoriteButton';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate
  };
});

describe('LoginPage Component', () => {
  let mockLogin;

  beforeEach(() => {
    vi.clearAllMocks();
    mockLogin = vi.fn();

    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      login: mockLogin,
      isAuthenticated: false,
      isLoading: false,
      user: null
    });
  });

  const renderLoginPage = () => {
    return render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );
  };

  it('renders login form with email, password inputs and submit button', () => {
    renderLoginPage();

    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password/i, { selector: 'input' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /create account/i })).toHaveAttribute('href', '/register');
  });

  it('validates empty email and displays validation error', async () => {
    renderLoginPage();

    const submitBtn = screen.getByRole('button', { name: /sign in/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Email address is required')).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('validates invalid email format', async () => {
    renderLoginPage();

    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'invalid-email-string' } });

    const submitBtn = screen.getByRole('button', { name: /sign in/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('validates password length minimum of 8 characters', async () => {
    renderLoginPage();

    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/^password/i, { selector: 'input' });

    fireEvent.change(emailInput, { target: { value: 'rider@example.com' } });
    fireEvent.change(passwordInput, { target: { value: '123' } });

    const submitBtn = screen.getByRole('button', { name: /sign in/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Password must be at least 8 characters')).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('submits valid form data and triggers auth login', async () => {
    mockLogin.mockResolvedValueOnce({ success: true });
    renderLoginPage();

    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/^password/i, { selector: 'input' });

    fireEvent.change(emailInput, { target: { value: 'rider@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'SecurePassword123!' } });

    const submitBtn = screen.getByRole('button', { name: /sign in/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: 'rider@example.com',
        password: 'SecurePassword123!'
      });
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
    });
  });

  it('displays API error alert when login fails', async () => {
    mockLogin.mockRejectedValueOnce(new Error('Invalid email or password'));
    renderLoginPage();

    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/^password/i, { selector: 'input' });

    fireEvent.change(emailInput, { target: { value: 'rider@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'WrongPassword123' } });

    const submitBtn = screen.getByRole('button', { name: /sign in/i });
    fireEvent.click(submitBtn);

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Invalid email or password');
  });

  it('toggles password visibility while preserving input value', () => {
    renderLoginPage();

    const passwordInput = screen.getByLabelText(/^password/i, { selector: 'input' });
    expect(passwordInput).toHaveAttribute('type', 'password');

    fireEvent.change(passwordInput, { target: { value: 'SecretRiderPass123' } });
    expect(passwordInput).toHaveValue('SecretRiderPass123');

    // Click show password button
    const toggleBtn = screen.getByRole('button', { name: /show password/i });
    fireEvent.click(toggleBtn);

    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(passwordInput).toHaveValue('SecretRiderPass123');
    expect(screen.getByRole('button', { name: /hide password/i })).toBeInTheDocument();

    // Click hide password button
    fireEvent.click(screen.getByRole('button', { name: /hide password/i }));

    expect(passwordInput).toHaveAttribute('type', 'password');
    expect(passwordInput).toHaveValue('SecretRiderPass123');
    expect(screen.getByRole('button', { name: /show password/i })).toBeInTheDocument();
  });

  it('redirects back to location.state.from preserving pathname, search, and hash', async () => {
    mockLogin.mockResolvedValue({ success: true });

    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: '/login',
            state: {
              from: {
                pathname: '/dashboard',
                search: '?tab=test-rides',
                hash: '#upcoming'
              }
            }
          }
        ]}
      >
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'rider@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/^password/i, { selector: 'input' }), {
      target: { value: 'Password123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard?tab=test-rides#upcoming', {
        replace: true
      });
    });
  });

  it('redirects back to ?redirect= query parameter after login (e.g. from LeadForm or TestRideForm)', async () => {
    mockLogin.mockResolvedValue({ success: true });
    const targetUrl = encodeURIComponent('/bikes/karizma-xmr-210?view=finance#emi');

    render(
      <MemoryRouter initialEntries={[`/login?redirect=${targetUrl}`]}>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'rider@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/^password/i, { selector: 'input' }), {
      target: { value: 'Password123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/bikes/karizma-xmr-210?view=finance#emi', {
        replace: true
      });
    });
  });

  it('redirects via FavoriteButton flow with structured location state back to original page', async () => {
    mockLogin.mockResolvedValue({ success: true });

    const { unmount } = render(
      <MemoryRouter initialEntries={['/bikes/karizma-xmr?tab=specs#reviews']}>
        <FavoriteButton entityType="bike" entityId="507f1f77bcf86cd799439011" />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /add to favorites/i }));

    expect(mockNavigate).toHaveBeenCalledWith('/login', {
      state: {
        from: expect.objectContaining({
          pathname: '/bikes/karizma-xmr',
          search: '?tab=specs',
          hash: '#reviews'
        })
      }
    });

    const navigateOptions = mockNavigate.mock.calls[0][1];
    mockNavigate.mockClear();
    unmount();

    render(
      <MemoryRouter initialEntries={[{ pathname: '/login', state: navigateOptions.state }]}>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'rider@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/^password/i, { selector: 'input' }), {
      target: { value: 'Password123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/bikes/karizma-xmr?tab=specs#reviews', {
        replace: true
      });
    });
  });

  it('rejects unsafe external/open redirects, control chars, backslash variants, and auth loops, while preserving valid internal paths', async () => {
    // External & protocol-relative URLs
    expect(getSafeRedirectPath({ search: '?redirect=https://evil.com/phish', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=//evil.com', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=///evil.com', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '', state: { from: 'https://evil.com' } })).toBe('/dashboard');

    // Backslash & encoded backslash variants
    expect(getSafeRedirectPath({ search: '?redirect=/\\evil.com', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=/%5Cevil.com', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '', state: { from: '/\\evil.com' } })).toBe('/dashboard');

    // ASCII control characters and %09 / %0A / %0D encoded variants
    expect(getSafeRedirectPath({ search: '?redirect=%2F%09%2Fevil.com', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=%2F%0A%2Fevil.com', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=%2F%0D%2Fevil.com', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '', state: { from: '/\t/evil.com' } })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '', state: { from: '/%09/evil.com' } })).toBe('/dashboard');

    // Auth route loops including query and hash variants
    expect(getSafeRedirectPath({ search: '?redirect=/login', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=/login?next=/dashboard', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=/login%23anchor', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '', state: { from: '/login#anchor' } })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=/register', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '', state: { from: '/register#anchor' } })).toBe('/dashboard');

    // Malformed & unexpected values
    expect(getSafeRedirectPath(null)).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '', state: { from: {} } })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=javascript:alert(1)', state: null })).toBe('/dashboard');
    expect(getSafeRedirectPath({ search: '?redirect=http://[::1', state: null })).toBe('/dashboard');

    // Valid internal paths, hashes, and query parameters containing external URLs as data
    expect(getSafeRedirectPath({ search: `?redirect=${encodeURIComponent('/bikes?sort=latest#results')}`, state: null })).toBe(
      '/bikes?sort=latest#results'
    );
    expect(
      getSafeRedirectPath({
        search: `?redirect=${encodeURIComponent('/bikes/karizma?ref=https://partner.example.com/offer#specs')}`,
        state: null
      })
    ).toBe('/bikes/karizma?ref=https://partner.example.com/offer#specs');
    expect(getSafeRedirectPath({ search: '', state: { from: '/showrooms/hero-premia?city=delhi#map' } })).toBe(
      '/showrooms/hero-premia?city=delhi#map'
    );

    mockLogin.mockResolvedValue({ success: true });
    render(
      <MemoryRouter initialEntries={['/login?redirect=%2F%09%2Fevil.com']}>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'rider@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/^password/i, { selector: 'input' }), {
      target: { value: 'Password123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
    });
  });
});
