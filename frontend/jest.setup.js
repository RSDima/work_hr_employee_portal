/**
 * Jest Setup File
 * Configure global test setup
 */

// Mock window.location.href
delete window.location;
window.location = { href: jest.fn() };

// Mock fetch API
global.fetch = jest.fn();

// Mock console methods to avoid noise during tests
global.console = {
  ...console,
  error: jest.fn(),
  warn: jest.fn(),
};
