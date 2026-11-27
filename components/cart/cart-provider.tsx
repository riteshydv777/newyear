'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
  badge?: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalQuantity: number;
  subtotal: number;
  customWish: string;
  wishTag: string;
  setCustomWish: (wish: string) => void;
  setWishTag: (tag: string) => void;
  addToCart: (product: { id: string; name: string; price: number; originalPrice?: number; image: string }, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const DEFAULT_ITEMS: CartItem[] = [
  {
    id: 'make-your-wish-sky-lantern',
    name: 'MAKE YOUR WISH — Celestial Sky Lantern',
    price: 1499,
    originalPrice: 1999,
    quantity: 1,
    image: '/images/product-1.png',
    badge: 'Best Seller',
  },
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [customWish, setCustomWish] = useState('');
  const [wishTag, setWishTag] = useState('New Year Blessing');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('myw_cart');
      const savedWish = localStorage.getItem('myw_wish');
      const savedTag = localStorage.getItem('myw_tag');
      if (saved) {
        setItems(JSON.parse(saved));
      } else {
        setItems(DEFAULT_ITEMS);
      }
      if (savedWish) setCustomWish(savedWish);
      if (savedTag) setWishTag(savedTag);
    } catch {
      setItems(DEFAULT_ITEMS);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('myw_cart', JSON.stringify(items));
      localStorage.setItem('myw_wish', customWish);
      localStorage.setItem('myw_tag', wishTag);
    } catch (e) {
      console.error(e);
    }
  }, [items, customWish, wishTag, isLoaded]);

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product: { id: string; name: string; price: number; originalPrice?: number; image: string }, qty: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, quantity: Math.min(20, i.quantity + qty) } : i));
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          quantity: qty,
          image: product.image,
        },
      ];
    });
    setIsOpen(true);
  };

  const updateQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: Math.min(20, qty) } : i)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        totalQuantity,
        subtotal,
        customWish,
        wishTag,
        setCustomWish,
        setWishTag,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        openCart,
        closeCart,
        toggleCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
