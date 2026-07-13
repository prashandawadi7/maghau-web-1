"use client";

import type { Product } from "@/types/product";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface CartLine {
  product: Product;
  quantity: number;
  note?: string;
}

interface CartState {
  lines: CartLine[];
  savedLines: CartLine[];
}

interface CartContextValue {
  lines: CartLine[];
  savedLines: CartLine[];
  itemCount: number;
  subtotal: number;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  getQuantity: (productId: string) => number;
  setNote: (productId: string, note: string) => void;
  saveForLater: (productId: string) => void;
  moveToCart: (productId: string) => void;
  removeSaved: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "maghau:cart";

function readInitialState(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lines: [], savedLines: [] };
    const parsed = JSON.parse(raw);
    // Backward-compat: earlier versions stored a bare CartLine[].
    if (Array.isArray(parsed)) return { lines: parsed, savedLines: [] };
    return { lines: parsed.lines ?? [], savedLines: parsed.savedLines ?? [] };
  } catch {
    return { lines: [], savedLines: [] };
  }
}

/**
 * Client-only cart state for now — no `carts` table exists yet. Shaped so
 * that swapping localStorage for a Supabase-backed cart later only means
 * changing this provider's persistence layer, not every call site that
 * uses useCart().
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [savedLines, setSavedLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const state = readInitialState();
    setLines(state.lines);
    setSavedLines(state.savedLines);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ lines, savedLines }));
  }, [lines, savedLines, hydrated]);

  const addItem = useCallback((product: Product, quantity = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        return prev.map((l) =>
          l.product.id === product.id ? { ...l, quantity: l.quantity + quantity } : l,
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setLines((prev) => prev.filter((l) => l.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setLines((prev) => {
      if (quantity <= 0) return prev.filter((l) => l.product.id !== productId);
      return prev.map((l) => (l.product.id === productId ? { ...l, quantity } : l));
    });
  }, []);

  const getQuantity = useCallback(
    (productId: string) => lines.find((l) => l.product.id === productId)?.quantity ?? 0,
    [lines],
  );

  const setNote = useCallback((productId: string, note: string) => {
    setLines((prev) =>
      prev.map((l) => (l.product.id === productId ? { ...l, note } : l)),
    );
  }, []);

  const saveForLater = useCallback((productId: string) => {
    setLines((prev) => {
      const line = prev.find((l) => l.product.id === productId);
      if (!line) return prev;
      setSavedLines((saved) => {
        const withoutDup = saved.filter((l) => l.product.id !== productId);
        return [...withoutDup, line];
      });
      return prev.filter((l) => l.product.id !== productId);
    });
  }, []);

  const moveToCart = useCallback((productId: string) => {
    setSavedLines((prev) => {
      const line = prev.find((l) => l.product.id === productId);
      if (!line) return prev;
      setLines((cart) => {
        const existing = cart.find((l) => l.product.id === productId);
        if (existing) {
          return cart.map((l) =>
            l.product.id === productId ? { ...l, quantity: l.quantity + line.quantity } : l,
          );
        }
        return [...cart, line];
      });
      return prev.filter((l) => l.product.id !== productId);
    });
  }, []);

  const removeSaved = useCallback((productId: string) => {
    setSavedLines((prev) => prev.filter((l) => l.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  const itemCount = useMemo(() => lines.reduce((sum, l) => sum + l.quantity, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      savedLines,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      getQuantity,
      setNote,
      saveForLater,
      moveToCart,
      removeSaved,
      clearCart,
    }),
    [
      lines,
      savedLines,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      getQuantity,
      setNote,
      saveForLater,
      moveToCart,
      removeSaved,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
