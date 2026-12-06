import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { CartItem, PaymentMethod } from '@/types';
import { trackGa } from '@/lib/ga';

interface CartContextValue {
  cart: CartItem[];
  paymentMethod: PaymentMethod;
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  grandTotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('chreol_cart');
      if (saved) setCart(JSON.parse(saved));
    } catch {}
  }, []);

  const persist = (items: CartItem[]) => {
    localStorage.setItem('chreol_cart', JSON.stringify(items));
  };

  const addToCart = useCallback((item: CartItem) => {
    trackGa("add_to_cart", {
      currency: "XAF",
      value: item.totalPrice,
      items: [{ item_name: item.title, price: item.totalPrice, quantity: item.qty || 1 }],
    });
    setCart(prev => {
      const next = [...prev, item];
      persist(next);
      return next;
    });
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setCart(prev => {
      const next = prev.filter((_, i) => i !== index);
      persist(next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    persist([]);
  }, []);

  const grandTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <CartContext.Provider value={{ cart, paymentMethod, addToCart, removeFromCart, clearCart, setPaymentMethod, grandTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
