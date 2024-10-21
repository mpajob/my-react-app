import { render, screen } from '@testing-library/react';
import App from './App';

test('<input type="text" placeholder="Search...">', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/search.../i);
  expect(inputElement).toBeInTheDocument();
});
