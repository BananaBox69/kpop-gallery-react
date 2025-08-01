import React from 'react';
// We no longer need the useBasket hook here
import { type Card } from '../types';

// --- Define the props that FloatingBasket now accepts ---
interface FloatingBasketProps {
  basket: Card[];
}

const FloatingBasket: React.FC<FloatingBasketProps> = ({ basket }) => {
  const itemCount = basket.length;
  const totalPrice = basket.reduce((total, item) => total + item.price, 0);

  if (itemCount === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-11/12 max-w-lg bg-gray-800/80 backdrop-blur-sm text-white p-4 rounded-full shadow-lg flex justify-between items-center z-50">
      <div>
        <span className="font-bold">{itemCount}</span> item{itemCount > 1 ? 's' : ''} in basket
      </div>
      <div className="flex items-center gap-4">
        <span className="font-bold text-lg">Total: €{totalPrice.toFixed(2)}</span>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full">
          View Basket
        </button>
      </div>
    </div>
  );
};

export default FloatingBasket;