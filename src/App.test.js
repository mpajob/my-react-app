import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('<input type="text" placeholder="Search...">', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/search.../i);
  expect(inputElement).toBeInTheDocument();
});

test('renders product table with correct headers', () => {
  render(<App />);
  const nameHeader = screen.getByText(/name/i);
  const priceHeader = screen.getByText(/price/i);
  expect(nameHeader).toBeInTheDocument();
  expect(priceHeader).toBeInTheDocument();
});

test('renders products in the table', () => {
  render(<App />);
  const appleProduct = screen.getByText(/apple/i);
  const dragonfruitProduct = screen.getByText(/dragonfruit/i);
  expect(appleProduct).toBeInTheDocument();
  expect(dragonfruitProduct).toBeInTheDocument();
});

test('filters products based on search input', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/search.../i);
  fireEvent.change(inputElement, { target: { value: 'apple' } });
  const appleProduct = screen.getByText(/apple/i);
  const dragonfruitProduct = screen.queryByText(/dragonfruit/i);
  expect(appleProduct).toBeInTheDocument();
  expect(dragonfruitProduct).not.toBeInTheDocument();
});

test('filters products based on stock checkbox', () => {
  render(<App />);
  const checkboxElement = screen.getByLabelText(/only show products in stock/i);
  fireEvent.click(checkboxElement);
  const appleProduct = screen.getByText(/apple/i);
  const passionfruitProduct = screen.queryByText(/passionfruit/i);
  expect(appleProduct).toBeInTheDocument();
  expect(passionfruitProduct).not.toBeInTheDocument();
});
