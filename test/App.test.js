import { render, screen } from '@testing-library/react';
import App from '../src/App';

jest.mock('../src/router/AppRouter', () => function AppRouterMock() {
  return <main>Ecommerce application</main>;
});

jest.mock('../src/context/cartContext', () => ({
  CartProvider: ({ children }) => children,
}));

jest.mock('../src/context/loginContext', () => ({
  LoginProvider: ({ children }) => children,
}));

test('renders the ecommerce application', () => {
  render(<App />);

  expect(screen.getByRole('main')).toHaveTextContent('Ecommerce application');
});
