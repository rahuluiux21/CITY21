"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { Search } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { ProductCard } from "@/components/product-card";
import { formatPrice, searchProducts, type Audience } from "@/lib/catalog";

const RECENT_SEARCH_KEY = "city21-preview-searches-v1";
const emptyRecentSearches: string[] = [];
let recentSnapshot: string[] = [];
let recentInitialized = false;
const recentListeners = new Set<() => void>();

function useRecentSearches() {
  const recent = useSyncExternalStore(subscribeRecent, getRecentSnapshot, getServerRecent);
  return { recent, remember: rememberRecent, clear: clearRecent };
}

function getServerRecent() {
  return emptyRecentSearches;
}

function getRecentSnapshot() {
  if (typeof window !== "undefined" && !recentInitialized) {
    try {
      const saved = window.localStorage.getItem(RECENT_SEARCH_KEY);
      if (saved) {
        const value: unknown = JSON.parse(saved);
        if (Array.isArray(value)) recentSnapshot = value.filter((item): item is string => typeof item === "string").slice(0, 5);
      }
    } catch (error) {
      console.error("Unable to read recent preview searches.", error);
    }
    recentInitialized = true;
  }
  return recentSnapshot;
}

function subscribeRecent(listener: () => void) {
  recentListeners.add(listener);
  function onStorage(event: StorageEvent) {
    if (event.key === RECENT_SEARCH_KEY || event.key === null) {
      recentInitialized = false;
      getRecentSnapshot();
      notifyRecent();
    }
  }
  window.addEventListener("storage", onStorage);
  return () => {
    recentListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function notifyRecent() {
  for (const listener of recentListeners) listener();
}

function rememberRecent(query: string) {
  const next = [query, ...recentSnapshot.filter((item) => item.toLowerCase() !== query.toLowerCase())].slice(0, 5);
  recentSnapshot = next;
  recentInitialized = true;
  try {
    window.localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
  } catch (error) {
    console.error("Unable to save the recent preview search.", error);
  }
  notifyRecent();
}

function clearRecent() {
  recentSnapshot = [];
  recentInitialized = true;
  try {
    window.localStorage.removeItem(RECENT_SEARCH_KEY);
  } catch (error) {
    console.error("Unable to clear recent preview searches.", error);
  }
  notifyRecent();
}

export function SearchExperience({
  initialQuery = "",
  initialAudience = "all",
}: {
  initialQuery?: string;
  initialAudience?: Audience | "all";
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [audience, setAudience] = useState<Audience | "all">(initialAudience);
  const { recent, remember, clear } = useRecentSearches();
  const normalized = query.trim();
  const matches = searchProducts(normalized).filter((product) =>
    audience === "all" || product.audience === audience,
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (normalized) remember(normalized);
    router.push(getSearchUrl(normalized, audience));
  }

  return (
    <div>
      <form onSubmit={submit} role="search" className="flex max-w-2xl border-b" style={{ borderColor: "var(--border)" }}>
        <label className="sr-only" htmlFor="search-query">Search collection</label>
        <Search size={18} className="my-auto mr-3 text-secondary" />
        <input
          id="search-query"
          name="q"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search the preview edit"
          className="min-h-12 min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
        <label className="sr-only" htmlFor="search-audience">Filter by edition</label>
        <select
          id="search-audience"
          value={audience}
          onChange={(event) => {
            const value = event.currentTarget.value;
            if (value === "all" || value === "men" || value === "women") setAudience(value);
          }}
          className="max-w-28 bg-transparent text-xs"
        >
          <option value="all">All editions</option>
          <option value="women">Women</option>
          <option value="men">Men</option>
        </select>
        <button type="submit" className="text-xs font-medium uppercase tracking-[0.14em]">Search</button>
      </form>

      {!normalized && recent.length ? (
        <section className="mt-6 max-w-2xl" aria-label="Recent searches">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em]">Recent searches</h2>
            <button type="button" onClick={clear} className="text-xs underline underline-offset-4">Clear history</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {recent.map((item) => (
              <button key={item} type="button" onClick={() => { setQuery(item); router.push(getSearchUrl(item, audience)); }} className="border px-3 py-2 text-xs" style={{ borderColor: "var(--border)" }}>
                {item}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <p className="mt-6 text-xs text-secondary" aria-live="polite">
        {normalized
          ? audience === "all"
            ? `Preview matches for “${normalized}”. Select an edition to see its result count.`
            : `${matches.length} preview ${matches.length === 1 ? "piece" : "pieces"} in the ${audience} edition for “${normalized}”.`
          : "Search by product, category, audience, or description."}
      </p>
      {matches.length ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {matches.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      ) : normalized ? (
        <div className="mt-8">
          <EmptyState title={`No results for “${normalized}”`} description="Try a product name, category, or another search." />
        </div>
      ) : null}
      <p className="mt-8 text-xs leading-5 text-secondary">
        Preview data only; no live catalog is connected.
      </p>
    </div>
  );
}

function getSearchUrl(query: string, audience: Audience | "all") {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (audience !== "all") params.set("audience", audience);
  return params.size ? `/search?${params}` : "/search";
}

export function SearchQuickPanel({ onNavigate }: { onNavigate: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { recent, remember, clear } = useRecentSearches();
  const matches = query.trim() ? searchProducts(query).slice(0, 4) : [];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    if (value) remember(value);
    onNavigate();
    router.push(value ? `/search?q=${encodeURIComponent(value)}` : "/search");
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-5 sm:px-8 lg:px-12">
      <form action="/search" role="search" className="flex items-center gap-3 border-b" style={{ borderColor: "var(--border)" }} onSubmit={submit}>
        <Search size={18} className="shrink-0 text-secondary" />
        <label className="sr-only" htmlFor="site-search">Search preview collection</label>
        <input
          id="site-search"
          name="q"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search the preview edit"
          className="min-h-11 w-full bg-transparent text-sm outline-none placeholder:text-secondary"
          autoFocus
        />
        <button type="submit" className="text-xs font-medium uppercase tracking-[0.14em]">Search</button>
      </form>
      {matches.length ? (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {matches.map((product) => (
            <li key={product.slug}>
              <Link href={`/products/${product.slug}`} onClick={onNavigate} className="flex items-center gap-3 py-2">
                <span className="relative size-12 shrink-0 overflow-hidden bg-[#e6e2da]">
                  <Image src={product.images[0]} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{product.name}</span>
                  <span className="text-xs text-secondary">{product.category}</span>
                </span>
                <span className="text-xs">{formatPrice(product.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : query.trim() ? (
        <p className="mt-4 text-sm text-secondary">No preview pieces match yet.</p>
      ) : recent.length ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs text-secondary">Recent:</span>
          {recent.map((item) => (
            <Link key={item} href={`/search?q=${encodeURIComponent(item)}`} onClick={onNavigate} className="text-xs underline underline-offset-4">{item}</Link>
          ))}
          <button type="button" onClick={clear} className="ml-auto text-xs text-secondary underline underline-offset-4">Clear history</button>
        </div>
      ) : (
        <p className="mt-4 text-xs text-secondary">Search preview products, categories, or descriptions.</p>
      )}
    </div>
  );
}
