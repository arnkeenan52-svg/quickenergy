"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { BUNDLES, type Bundle, type BundleId } from "@/lib/product";

export interface CartLine {
  bundleId: BundleId;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  hydrated: boolean;
  addLine: (bundleId: BundleId) => void;
  setQty: (bundleId: BundleId, qty: number) => void;
  removeLine: (bundleId: BundleId) => void;
  openCart: () => void;
  closeCart: () => void;
  subtotal: number;
  count: number;
}

const CartContext = createContext<CartState | null>(null);

const STORAGE_KEY = "quick-cart-v1";

export function bundleFor(id: BundleId): Bundle {
  return BUNDLES.find((b) => b.id === id) ?? BUNDLES[0];
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) {
          setLines(
            parsed.filter(
              (l) => BUNDLES.some((b) => b.id === l.bundleId) && l.qty > 0,
            ),
          );
        }
      }
    } catch {
      /* corrupted storage — start empty */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    }
  }, [lines, hydrated]);

  const addLine = useCallback((bundleId: BundleId) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.bundleId === bundleId);
      if (existing) {
        return prev.map((l) =>
          l.bundleId === bundleId ? { ...l, qty: l.qty + 1 } : l,
        );
      }
      return [...prev, { bundleId, qty: 1 }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((bundleId: BundleId, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.bundleId !== bundleId)
        : prev.map((l) => (l.bundleId === bundleId ? { ...l, qty } : l)),
    );
  }, []);

  const removeLine = useCallback((bundleId: BundleId) => {
    setLines((prev) => prev.filter((l) => l.bundleId !== bundleId));
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + bundleFor(l.bundleId).price * l.qty, 0),
    [lines],
  );
  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);

  const value = useMemo(
    () => ({
      lines,
      isOpen,
      hydrated,
      addLine,
      setQty,
      removeLine,
      openCart,
      closeCart,
      subtotal,
      count,
    }),
    [lines, isOpen, hydrated, addLine, setQty, removeLine, openCart, closeCart, subtotal, count],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
