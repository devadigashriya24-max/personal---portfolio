import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio identity and featured project', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /shriya devadiga/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /thermalguard ai/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /view on github/i })).toHaveAttribute(
    'href',
    'https://github.com/devadigashriya24-max/Thermalguard-ai'
  );
});
