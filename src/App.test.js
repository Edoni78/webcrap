import { render, screen } from '@testing-library/react';
import App from './App';

test('renders clinic search screen', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', {
      name: /kosovo business finder/i,
    }),
  ).toBeInTheDocument();
});
