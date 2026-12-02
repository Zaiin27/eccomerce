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

export type CartItem = {
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
};

type CartContextValue = {
  items: CartItem[];
  hydrated: boolean;
  isOpen: boolean;
  count: number;
  subtotal: number;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  lastAdded: string | null;
};

const STORAGE_KEY = "zenvocraft.cart.v1";

const CartContext = createContext<CartContextValue | null>(null);

export function lineKey(item: Pick<CartItem, "slug" | "variant">) {
  return `${item.slug}::${item.variant ?? ""}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as unknown;
          if (Array.isArray(parsed)) {
            const restored = parsed.filter((item): item is CartItem => {
              if (!item || typeof item !== "object") return false;
              const candidate = item as Partial<CartItem>;
              return (
                typeof candidate.slug === "string" &&
                /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(candidate.slug) &&
                typeof candidate.name === "string" &&
                candidate.name.length <= 160 &&
                typeof candidate.image === "string" &&
                candidate.image.length <= 2_000 &&
                Number.isSafeInteger(candidate.unitPrice) &&
                (candidate.unitPrice ?? -1) >= 0 &&
                Number.isSafeInteger(candidate.quantity) &&
                (candidate.quantity ?? 0) >= 1 &&
                (candidate.quantity ?? 100) <= 99 &&
                (candidate.variant === undefined ||
                  (typeof candidate.variant === "string" && candidate.variant.length <= 300))
              );
            });
            setItems(restored);
          }
        }
      } catch {
        // Ignore malformed storage.
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage full or unavailable.
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      const quantity = Math.max(1, item.quantity ?? 1);
      setItems((current) => {
        const key = lineKey(item);
        const existing = current.find((line) => lineKey(line) === key);
        if (existing) {
          return current.map((line) =>
            lineKey(line) === key
              ? { ...line, quantity: Math.min(99, line.quantity + quantity) }
              : line,
          );
        }
        return [...current, { ...item, quantity }];
      });
      setLastAdded(item.slug);
      setIsOpen(true);
    },
    [],
  );

  const removeItem = useCallback((key: string) => {
    setItems((current) => current.filter((line) => lineKey(line) !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((line) => lineKey(line) !== key)
        : current.map((line) =>
            lineKey(line) === key ? { ...line, quantity: Math.min(99, quantity) } : line,
          ),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    return {
      items,
      hydrated,
      isOpen,
      count,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      clear,
      openCart,
      closeCart,
      lastAdded,
    };
  }, [
    items,
    hydrated,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    openCart,
    closeCart,
    lastAdded,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
