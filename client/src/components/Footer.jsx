import React from 'react';
import { NavLink } from 'react-router-dom';
import Container from './Container';

/**
 * Refined Global Footer Component
 * Customer-facing footer with showroom discovery, account management, and copyright.
 */
const Footer = () => {
  const footerNavigation = {
    platform: [
      { label: 'Explore Showrooms', to: '/showrooms' },
      { label: 'Motorcycle Catalogue', to: '/bikes' },
      { label: 'Model Comparison', to: '/compare' },
    ],
    account: [
      { label: 'Sign In', to: '/login' },
      { label: 'Create Account', to: '/register' },
      { label: 'Dashboard', to: '/dashboard' },
    ]
  };

  return (
    <footer className="w-full border-t border-border bg-white text-surface-200 mt-auto">
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 pb-12 border-b border-border">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-card bg-brand-red flex items-center justify-center font-display font-black text-white text-base shadow-glow-red">
                H
              </div>
              <span className="font-display font-bold text-surface-50 text-base tracking-wider uppercase">
                HERO SHOWROOM
              </span>
            </div>
            <p className="typography-small text-xs leading-relaxed max-w-sm">
              Premium automotive showroom discovery platform connecting riders with dealership showrooms, specifications, and test rides.
            </p>
          </div>

          {/* Navigation Columns */}
          <div>
            <h4 className="typography-label text-surface-50 mb-4 font-bold">Discovery</h4>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.platform.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="text-surface-200 hover:text-brand-red transition-colors"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="typography-label text-surface-50 mb-4 font-bold">Customer Account</h4>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.account.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="text-surface-200 hover:text-brand-red transition-colors"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 Hero Showroom. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
