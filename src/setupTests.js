import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom does not provide layout observations.
vi.stubGlobal('ResizeObserver', class {
  observe() {}
  unobserve() {}
  disconnect() {}
});
