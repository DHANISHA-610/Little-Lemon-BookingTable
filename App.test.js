// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Little Lemon heading', () => {
  render(<App />);
  const titleElement = screen.getByText(/Little Lemon/i);
  expect(titleElement).toBeInTheDocument();
});
