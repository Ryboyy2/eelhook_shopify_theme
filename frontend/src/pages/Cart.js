import React from 'react';
import { useCart } from '../App';

const Cart = () => {
  const { cart } = useCart();

  return (
    <div className="min-h-screen" data-testid="cart-page">
      <div className="hh-container py-16">
        <h1 className="text-4xl font-bold text-chrome mb-8">Your Cart</h1>
        
        {cart.items && cart.items.length > 0 ? (
          <div className="hh-glass p-8 rounded-2xl">
            <p className="text-muted">Cart items: {cart.items.length}</p>
            <p className="text-accent font-bold text-2xl mt-4">
              Total: ${cart.total_amount?.toFixed(2) || '0.00'}
            </p>
          </div>
        ) : (
          <div className="hh-glass p-8 rounded-2xl text-center">
            <h2 className="text-2xl font-semibold text-chrome mb-4">Your cart is empty</h2>
            <p className="text-muted">Add some HeelHook products to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;