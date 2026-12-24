import './setupTests';
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';
import { storeContext } from './utils/store';

test('the signed-out home page offers registration', () => {
  render(<storeContext.Provider value={{ user: {} }}><App /></storeContext.Provider>);
  expect(screen.getByRole('button', { name: 'Join Now' })).toBeInTheDocument();
});
