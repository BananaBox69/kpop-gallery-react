import React, { createContext, useContext, useState, ReactNode } from 'react';
import { type Card } from '../types';

// A simpler, more direct context type
interface BasketContextType {
  basket: Card[];
  setBasket: React.Dispatch<React.SetStateAction<Card[]>>;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export const BasketProvider = ({ children }: { children: ReactNode }) => {
  const [basket, setBasket] = useState<Card[]>([]);

  // We only provide the raw state and the state setter function.
  // All other logic will be derived directly in the components that need it.
  return (
    <BasketContext.Provider value={{ basket, setBasket }}>
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => {
  const context = useContext(BasketContext);
  if (context === undefined) {
    throw new Error('useBasket must be used within a BasketProvider');
  }
  return context;
};