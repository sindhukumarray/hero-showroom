import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RegisterPage from './RegisterPage';
import * as AuthContextModule from '../context/AuthContext';

describe('RegisterPage Component', () => {
  let mockRegister;

  beforeEach(() => {
    vi.clearAllMocks();
    mockRegister = vi.fn();

    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      register: mockRegister,
      isAuthenticated: false,
      isLoading: false,
      user: null
    });
  });

  const renderRegisterPage = () => {
    return render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    );
  };

  it('renders registration form with required inputs and submit button', () => {
    renderRegisterPage();

    expect(screen.getByRole('heading', { name: /create account/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password/i, { selector: 'input' })).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /sign in/i })).toHaveAttribute('href', '/login');
  });

  it('validates empty required fields on submit', async () => {
    renderRegisterPage();

    const submitBtn = screen.getByRole('button', { name: /create account/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Full name is required')).toBeInTheDocument();
    expect(await screen.findByText('Email address is required')).toBeInTheDocument();
    expect(await screen.findByText('Password is required')).toBeInTheDocument();
    expect(mockRegister).not.toHaveBeenCalled();
  });

  it('validates name minimum length of 2 characters', async () => {
    renderRegisterPage();

    const nameInput = screen.getByLabelText(/full name/i);
    fireEvent.change(nameInput, { target: { value: 'A' } });

    const submitBtn = screen.getByRole('button', { name: /create account/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Name must be at least 2 characters')).toBeInTheDocument();
    expect(mockRegister).not.toHaveBeenCalled();
  });

  it('validates invalid email format', async () => {
    renderRegisterPage();

    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });

    const submitBtn = screen.getByRole('button', { name: /create account/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument();
    expect(mockRegister).not.toHaveBeenCalled();
  });

  it('validates password minimum length of 8 characters', async () => {
    renderRegisterPage();

    const passwordInput = screen.getByLabelText(/^password/i, { selector: 'input' });
    fireEvent.change(passwordInput, { target: { value: 'short' } });

    const submitBtn = screen.getByRole('button', { name: /create account/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Password must be at least 8 characters long')).toBeInTheDocument();
    expect(mockRegister).not.toHaveBeenCalled();
  });

  it('submits valid form data and displays success acknowledgement', async () => {
    mockRegister.mockResolvedValueOnce({ success: true });
    renderRegisterPage();

    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Rajesh Kumar' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'rajesh@example.com' } });
    fireEvent.change(screen.getByLabelText(/^password/i, { selector: 'input' }), { target: { value: 'SecurePass123!' } });
    fireEvent.change(screen.getByLabelText(/phone number/i), { target: { value: '+91 98765 43210' } });

    const submitBtn = screen.getByRole('button', { name: /create account/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith({
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        password: 'SecurePass123!',
        phone: '+91 98765 43210'
      });
    });

    expect(await screen.findByRole('heading', { name: /registration successful!/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /proceed to sign in/i })).toHaveAttribute('href', '/login');
  });

  it('displays API error alert when registration fails', async () => {
    mockRegister.mockRejectedValueOnce(new Error('An account with this email address already exists.'));
    renderRegisterPage();

    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Rajesh Kumar' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'existing@example.com' } });
    fireEvent.change(screen.getByLabelText(/^password/i, { selector: 'input' }), { target: { value: 'SecurePass123!' } });

    const submitBtn = screen.getByRole('button', { name: /create account/i });
    fireEvent.click(submitBtn);

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('An account with this email address already exists.');
  });
});
