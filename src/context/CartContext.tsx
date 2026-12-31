import { createContext, useContext, useEffect, useMemo, useState, useCallback, type ReactNode } from 'react';
import { getProductById, type Product } from '../data/products';
import { STORE_CONFIG, formatPrice, buildWhatsAppOrderUrl } from '../config';

const CART_STORAGE_KEY = 'liora-beauty-cart-v1';
const MAX_QUANTITY_PER_ITEM = 99;

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface DetailedCartItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}

interface CartContextValue {
  items: CartItem[];
  detailedItems: DetailedCartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  whatsappOrderUrl: string;
  lastAddedMessage: string | null;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function sanitizeCartData(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const merged = new Map<string, number>();
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const { productId, quantity } = entry as { productId?: unknown; quantity?: unknown };
    if (typeof productId !== 'string') continue;
    if (!getProductById(productId)) continue;
    if (typeof quantity !== 'number' || !Number.isFinite(quantity)) continue;
    const cleanQty = Math.min(MAX_QUANTITY_PER_ITEM, Math.max(1, Math.floor(quantity)));
    const nextQty = Math.min(MAX_QUANTITY_PER_ITEM, (merged.get(productId) ?? 0) + cleanQty);
    merged.set(productId, nextQty);
  }
  return Array.from(merged.entries()).map(([productId, quantity]) => ({ productId, quantity }));
}

function loadInitialCart(): CartItem[] {
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    return sanitizeCartData(parsed);
  } catch {
    // Missing, blocked, or corrupted localStorage falls back safely to an empty cart.
    return [];
  }
}

export function buildOrderMessage(detailedItems: DetailedCartItem[], subtotal: number): string {
  const lines = [
    `Hello ${STORE_CONFIG.brandName}, I would like to place an order:`,
    '',
    ...detailedItems.map(
      ({ product, quantity, lineTotal }) =>
        `- ${product.name} (${product.size}) × ${quantity} — ${formatPrice(lineTotal)}`
    ),
    '',
    `Subtotal: ${formatPrice(subtotal)}`,
    '',
    'Please confirm availability and delivery details. Thank you!',
  ];
  return lines.join('\n');
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [lastAddedMessage, setLastAddedMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota/privacy-mode storage errors so the UI remains usable.
    }
  }, [items]);

  useEffect(() => {
    if (!lastAddedMessage) return;
    const timer = window.setTimeout(() => setLastAddedMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [lastAddedMessage]);

  const addItem = useCallback((productId: string, quantity = 1) => {
    const product = getProductById(productId);
    if (!product) return;
    const safeAdd = Math.min(MAX_QUANTITY_PER_ITEM, Math.max(1, Math.floor(quantity)));
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(MAX_QUANTITY_PER_ITEM, item.quantity + safeAdd) }
            : item
        );
      }
      return [...prev, { productId, quantity: safeAdd }];
    });
    setLastAddedMessage(
      safeAdd > 1 ? `Added ${safeAdd} × ${product.name} to cart` : `Added ${product.name} to cart`
    );
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (!Number.isFinite(quantity)) return;
    const cleanQty = Math.floor(quantity);
    if (cleanQty <= 0) {
      setItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    const clamped = Math.min(MAX_QUANTITY_PER_ITEM, cleanQty);
    setItems((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity: clamped } : item))
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const dismissToast = useCallback(() => {
    setLastAddedMessage(null);
  }, []);

  const detailedItems = useMemo<DetailedCartItem[]>(() => {
    return items
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          product,
          quantity: item.quantity,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter((entry): entry is DetailedCartItem => entry !== null);
  }, [items]);

  const itemCount = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.quantity, 0),
    [detailedItems]
  );

  const subtotal = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [detailedItems]
  );

  const whatsappOrderUrl = useMemo(() => {
    if (detailedItems.length === 0) return '';
    return buildWhatsAppOrderUrl(buildOrderMessage(detailedItems, subtotal));
  }, [detailedItems, subtotal]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      detailedItems,
      itemCount,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      whatsappOrderUrl,
      lastAddedMessage,
      dismissToast,
    }),
    [
      items,
      detailedItems,
      itemCount,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      whatsappOrderUrl,
      lastAddedMessage,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
