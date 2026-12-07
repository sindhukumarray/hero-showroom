import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

// Capture original HTMLMediaElement prototype descriptors prior to mocking
const originalPlayDescriptor =
  typeof window !== 'undefined' && window.HTMLMediaElement
    ? Object.getOwnPropertyDescriptor(window.HTMLMediaElement.prototype, 'play')
    : undefined;

const originalPauseDescriptor =
  typeof window !== 'undefined' && window.HTMLMediaElement
    ? Object.getOwnPropertyDescriptor(window.HTMLMediaElement.prototype, 'pause')
    : undefined;

const restoreMediaDescriptor = (methodName, originalDescriptor) => {
  if (typeof window === 'undefined' || !window.HTMLMediaElement) return;
  if (originalDescriptor) {
    Object.defineProperty(window.HTMLMediaElement.prototype, methodName, originalDescriptor);
  } else {
    delete window.HTMLMediaElement.prototype[methodName];
  }
};

const installMediaMocks = () => {
  if (typeof window === 'undefined' || !window.HTMLMediaElement) return;
  Object.defineProperty(window.HTMLMediaElement.prototype, 'play', {
    configurable: true,
    writable: true,
    value: vi.fn().mockImplementation(() => Promise.resolve())
  });
  Object.defineProperty(window.HTMLMediaElement.prototype, 'pause', {
    configurable: true,
    writable: true,
    value: vi.fn().mockImplementation(() => {})
  });
};

// Install initial media mocks
installMediaMocks();

// Re-install fresh mocks before every test so call history never leaks and direct overwrites cannot persist
beforeEach(() => {
  installMediaMocks();
});

// Automatically unmount React trees and restore original prototype descriptors after each test run
afterEach(() => {
  cleanup();
  restoreMediaDescriptor('play', originalPlayDescriptor);
  restoreMediaDescriptor('pause', originalPauseDescriptor);
});

// Mock browser window APIs that jsdom does not natively support
if (typeof window !== 'undefined') {
  // Mock window.matchMedia for Framer Motion and responsive hooks
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => { },
      removeListener: () => { },
      addEventListener: () => { },
      removeEventListener: () => { },
      dispatchEvent: () => false
    })
  });

  // Mock window.scrollTo
  Object.defineProperty(window, 'scrollTo', {
    writable: true,
    value: () => { }
  });

  // Mock IntersectionObserver
  class MockIntersectionObserver {
    observe() { }
    unobserve() { }
    disconnect() { }
  }
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    value: MockIntersectionObserver
  });

  // Mock ResizeObserver
  class MockResizeObserver {
    observe() { }
    unobserve() { }
    disconnect() { }
  }
  Object.defineProperty(window, 'ResizeObserver', {
    writable: true,
    value: MockResizeObserver
  });
}
