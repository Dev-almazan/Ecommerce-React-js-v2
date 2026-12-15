import { fireEvent, render, screen } from '@testing-library/react';
import { useContext } from 'react';
import { CartContext, CartProvider } from '../../src/context/cartContext';

const CartProbe = () => {
  const {
    cart,
    addCarrito,
    isInCart,
    emptyCart,
    emptyItem,
    totalCart,
    totalCant,
  } = useContext(CartContext);

  return (
    <div>
      <span>{cart.length}</span>
      <span>{isInCart(1) ? 'in-cart' : 'not-in-cart'}</span>
      <span>{totalCart()}</span>
      <span>{totalCant()}</span>
      <button
        type="button"
        onClick={() => addCarrito({ id: 1, price: 100, cantidad: 2 })}
      >
        add
      </button>
      <button type="button" onClick={() => emptyItem(1)}>
        remove
      </button>
      <button type="button" onClick={emptyCart}>
        clear
      </button>
    </div>
  );
};

beforeEach(() => {
  localStorage.clear();
});

test('supports adding, removing and clearing cart items', () => {
  render(
    <CartProvider>
      <CartProbe />
    </CartProvider>,
  );

  expect(screen.getAllByText('0').length).toBeGreaterThan(0);
  fireEvent.click(screen.getByText('add'));
  expect(screen.getAllByText('1').length).toBeGreaterThan(0);
  expect(screen.getByText('in-cart')).toBeInTheDocument();
  expect(screen.getAllByText('200').length).toBeGreaterThan(0);
  expect(screen.getAllByText('2').length).toBeGreaterThan(0);

  fireEvent.click(screen.getByText('remove'));
  expect(screen.getAllByText('0').length).toBeGreaterThan(0);

  fireEvent.click(screen.getByText('add'));
  fireEvent.click(screen.getByText('clear'));
  expect(screen.getAllByText('0').length).toBeGreaterThan(0);
});
