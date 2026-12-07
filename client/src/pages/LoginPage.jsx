import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { pageTransition, getAccessibleVariant } from '../animations/variants';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useSEO } from '../hooks/useSEO';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Badge from '../components/Badge';
import Input from '../components/Input';
import Button from '../components/Button';

const DEFAULT_AUTH_REDIRECT = '/dashboard';
const TRUSTED_REDIRECT_BASE = 'https://hero-showroom.local';

const hasControlCharacters = (value) => {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) {
      return true;
    }
  }
  return /%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(value);
};

/**
 * Resolve a safe internal post-login redirect path from router state or `?redirect=` query param.
 * Rejects control characters, backslash tricks, external/protocol-relative URLs, and auth loops.
 *
 * @param {object} location
 * @returns {string}
 */
export const getSafeRedirectPath = (location) => {
  const fromState = location?.state?.from;
  let candidate = '';

  if (typeof fromState === 'string') {
    candidate = fromState;
  } else if (fromState && typeof fromState === 'object' && typeof fromState.pathname === 'string') {
    const search = typeof fromState.search === 'string' ? fromState.search : '';
    const hash = typeof fromState.hash === 'string' ? fromState.hash : '';
    candidate = `${fromState.pathname}${search}${hash}`;
  } else if (typeof location?.search === 'string' && location.search) {
    try {
      const params = new URLSearchParams(location.search);
      candidate = params.get('redirect') || '';
    } catch {
      return DEFAULT_AUTH_REDIRECT;
    }
  }

  if (typeof candidate !== 'string') {
    return DEFAULT_AUTH_REDIRECT;
  }

  const trimmed = candidate.trim();
  if (!trimmed || hasControlCharacters(trimmed)) {
    return DEFAULT_AUTH_REDIRECT;
  }

  const pathPartBeforeQuery = trimmed.split(/[?#]/)[0];
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.includes('\\') ||
    /^\/+(?:%5c)/i.test(pathPartBeforeQuery)
  ) {
    return DEFAULT_AUTH_REDIRECT;
  }

  try {
    const parsed = new URL(trimmed, TRUSTED_REDIRECT_BASE);
    if (parsed.origin !== TRUSTED_REDIRECT_BASE) {
      return DEFAULT_AUTH_REDIRECT;
    }

    const normalizedPathname = parsed.pathname || '';
    if (
      !normalizedPathname.startsWith('/') ||
      normalizedPathname.startsWith('//') ||
      normalizedPathname.includes('\\') ||
      normalizedPathname === '/login' ||
      normalizedPathname.startsWith('/login/') ||
      normalizedPathname === '/register' ||
      normalizedPathname.startsWith('/register/')
    ) {
      return DEFAULT_AUTH_REDIRECT;
    }

    return `${normalizedPathname}${parsed.search}${parsed.hash}`;
  } catch {
    return DEFAULT_AUTH_REDIRECT;
  }
};

/**
 * Customer & Admin Login Page
 * Connects to real JWT authentication API with client-side validation and accessible feedback.
 */
const LoginPage = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shouldReduceMotion = usePrefersReducedMotion();
  const accessiblePageTransition = getAccessibleVariant(pageTransition, shouldReduceMotion);

  useSEO({
    title: 'Customer & Dealer Sign In',
    description: 'Access your saved bikes, booked test rides, and showroom dashboard.'
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const returnPath = getSafeRedirectPath(location);
      navigate(returnPath, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const validate = () => {
    const errors = {};
    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (formErrors[id]) {
      setFormErrors((prev) => ({ ...prev, [id]: undefined }));
    }
    if (apiError) {
      setApiError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setApiError(null);

    try {
      await login({
        email: formData.email,
        password: formData.password
      });

      const returnPath = getSafeRedirectPath(location);
      navigate(returnPath, { replace: true });
    } catch (err) {
      const errorMessage =
        err?.message ||
        (err?.errors && err.errors[0]?.message) ||
        'Unable to sign in. Please verify your credentials.';
      setApiError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container className="py-14 md:py-20">
      <motion.div
        variants={accessiblePageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="max-w-md mx-auto"
      >
        <div className="glass-surface p-8 md:p-10 rounded-card border border-border shadow-card-dark space-y-6">
          <div className="text-center space-y-2">
            <Badge variant="brand" size="sm" dot>
              Portal Access
            </Badge>
            <h1 className="typography-h2 text-surface-50">Welcome Back</h1>
            <p className="typography-small">Sign in to manage test rides and showroom operations.</p>
          </div>

          {apiError && (
            <div
              role="alert"
              aria-live="polite"
              className="p-3.5 rounded-card bg-rose-950/40 border border-rose-800/80 text-rose-200 text-xs flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              id="email"
              type="email"
              label="Email Address"
              required
              placeholder="rider@example.com"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              error={formErrors.email}
              disabled={isSubmitting}
              icon={Mail}
            />

            <div className="relative">
              {/* type="password" */}
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                label="Password"
                required
                placeholder="••••••••"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                error={formErrors.password}
                disabled={isSubmitting}
                icon={Lock}
                className="pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3.5 top-[38px] text-muted-foreground hover:text-surface-100 transition-colors cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              size="md"
              loading={isSubmitting}
              icon={LogIn}
              className="mt-2"
            >
              Sign In
            </Button>
          </form>

          <div className="pt-4 border-t border-border/80 text-center">
            <p className="typography-small text-xs text-muted-foreground">
              Don&apos;t have an account?{' '}
              <Link
                to="/register"
                className="text-brand-red font-semibold hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-red rounded"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </Container>
  );
};

export default LoginPage;
