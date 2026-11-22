"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { getProduct, getStock } from "@/lib/catalog";

export type CartLine = {
  productSlug: string;
  variantId: string;
  size: string;
  quantity: number;
};

type StoreSnapshot = {
  cart: CartLine[];
  wishlist: string[];
  recentlyViewed: string[];
  ready: boolean;
};

const CART_KEY = "city21-preview-cart-v1";
const WISHLIST_KEY = "city21-preview-wishlist-v1";
const RECENTLY_VIEWED_KEY = "city21-preview-recent-products-v1";
const serverSnapshot: StoreSnapshot = { cart: [], wishlist: [], recentlyViewed: [], ready: false };
let snapshot = serverSnapshot;
let initialized = false;
const listeners = new Set<() => void>();

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Record<string, unknown>;
  if (
    typeof line.productSlug !== "string" ||
    typeof line.variantId !== "string" ||
    typeof line.size !== "string" ||
    typeof line.quantity !== "number" ||
    !Number.isInteger(line.quantity) ||
    line.quantity < 1
  ) {
    return false;
  }
  const product = getProduct(line.productSlug);
  return !!product && getStock(product, line.variantId, line.size) >= line.quantity;
}

function readStoredValue<T>(key: string, validate: (value: unknown) => value is T): T[] {
  try {
    const stored = window.localStorage.getItem(key);
    if (!stored) return [];
    const value: unknown = JSON.parse(stored);
    if (Array.isArray(value)) return value.filter(validate);
    console.error(`Ignoring invalid ${key} data in local storage.`);
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error);
  }
  return [];
}

function refreshSnapshot() {
  snapshot = {
    cart: readStoredValue(CART_KEY, isCartLine),
    wishlist: readStoredValue(WISHLIST_KEY, (value): value is string =>
      typeof value === "string" && !!getProduct(value),
    ),
    recentlyViewed: readStoredValue(RECENTLY_VIEWED_KEY, (value): value is string =>
      typeof value === "string" && !!getProduct(value),
    ).slice(0, 8),
    ready: true,
  };
  initialized = true;
}

function getSnapshot() {
  if (typeof window !== "undefined" && !initialized) refreshSnapshot();
  return snapshot;
}

function getServerSnapshot() {
  return serverSnapshot;
}

function notify() {
  for (const listener of listeners) listener();
}

function onStorage(event: StorageEvent) {
  if (event.key === CART_KEY || event.key === WISHLIST_KEY || event.key === RECENTLY_VIEWED_KEY || event.key === null) {
    refreshSnapshot();
    notify();
  }
}

function persist(next: StoreSnapshot) {
  snapshot = next;
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(next.cart));
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(next.wishlist));
    window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next.recentlyViewed));
  } catch (error) {
    console.error("Unable to persist the preview bag and wishlist.", error);
  }
  notify();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function sameLine(left: CartLine, right: CartLine) {
  return left.productSlug === right.productSlug && left.variantId === right.variantId && left.size === right.size;
}

function addToBag(line: CartLine) {
  const current = getSnapshot();
  const product = getProduct(line.productSlug);
  const stock = product ? getStock(product, line.variantId, line.size) : 0;
  if (!product || !Number.isInteger(line.quantity) || line.quantity < 1 || stock < 1) {
    return { ok: false, message: "That size is not available in this preview." };
  }
  const existing = current.cart.find((item) => sameLine(item, line));
  const nextQuantity = (existing?.quantity ?? 0) + line.quantity;
  if (nextQuantity > stock) return { ok: false, message: `Only ${stock} available in this preview.` };
  const cart = existing
    ? current.cart.map((item) => (sameLine(item, line) ? { ...item, quantity: nextQuantity } : item))
    : [...current.cart, line];
  persist({ ...current, cart, ready: true });
  return { ok: true, message: "Added to your bag." };
}

function updateQuantity(line: CartLine, quantity: number) {
  const current = getSnapshot();
  const product = getProduct(line.productSlug);
  const stock = product ? getStock(product, line.variantId, line.size) : 0;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > stock) return;
  const cart = current.cart.map((item) => (sameLine(item, line) ? { ...item, quantity } : item));
  persist({ ...current, cart, ready: true });
}

function removeFromBag(line: CartLine) {
  const current = getSnapshot();
  persist({
    ...current,
    cart: current.cart.filter((item) => !sameLine(item, line)),
    ready: true,
  });
}

function clearCart() {
  const current = getSnapshot();
  persist({ ...current, cart: [], ready: true });
}

function toggleWishlist(slug: string) {
  if (!getProduct(slug)) return;
  const current = getSnapshot();
  const wishlist = current.wishlist.includes(slug)
    ? current.wishlist.filter((item) => item !== slug)
    : [...current.wishlist, slug];
  persist({ ...current, wishlist, ready: true });
}

function recordViewed(slug: string) {
  if (!getProduct(slug)) return;
  const current = getSnapshot();
  const recentlyViewed = [slug, ...current.recentlyViewed.filter((item) => item !== slug)].slice(0, 8);
  persist({ ...current, recentlyViewed, ready: true });
}

export function StoreProvider({ children }: { children: ReactNode }) {
  return children;
}

export function useStore() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    ...current,
    itemCount: current.cart.reduce((total, item) => total + item.quantity, 0),
    addToBag,
    updateQuantity,
    removeFromBag,
    clearCart,
    toggleWishlist,
    recordViewed,
    isWishlisted: (slug: string) => current.wishlist.includes(slug),
  };
}
