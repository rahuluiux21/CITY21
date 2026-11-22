"use client";

import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { SearchQuickPanel } from "@/components/search-experience";
import { useStore } from "@/components/store-provider";

const navigation = [
  { label: "New Drop", href: "/#current-drop" },
  { label: "Men", href: "/collections/men" },
  { label: "Women", href: "/collections/women" },
  { label: "Collections", href: "/collections" },
  { label: "Journal", href: "/journal" },
];

type SiteHeaderProps = {
  overHero?: boolean;
};

export function SiteHeader({ overHero = false }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount, wishlist } = useStore();

  return (
    <header className={`sticky top-0 z-50 ${overHero ? "-mb-[88px] pt-4" : ""}`}>
      <div
        className={`mx-auto flex h-[72px] max-w-[1440px] items-center justify-between rounded-full border px-5 shadow-sm backdrop-blur-xl transition-colors duration-300 sm:px-8 lg:px-12 ${overHero ? "text-white" : ""}`}
        style={{
          borderColor: overHero
            ? "rgb(255 255 255 / 28%)"
            : "color-mix(in srgb, var(--border) 72%, transparent)",
          background: overHero ? "rgb(23 23 23 / 34%)" : "transparent",
          backdropFilter: "blur(18px) saturate(160%)",
          WebkitBackdropFilter: "blur(18px) saturate(160%)",
        }}
      >
        <BrandLogo light={overHero} />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full text-sm transition-opacity hover:opacity-60"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            className="grid size-11 place-items-center"
            aria-label={searchOpen ? "Close search" : "Search"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((value) => !value)}
          >
            {searchOpen ? <X size={19} strokeWidth={1.5} /> : <Search size={19} strokeWidth={1.5} />}
          </button>
          <Link href="/wishlist" className="relative hidden size-11 place-items-center sm:grid" aria-label={`Wishlist${wishlist.length ? `, ${wishlist.length} saved` : ""}`}>
            <Heart size={19} strokeWidth={1.5} />
            {wishlist.length > 0 ? <span className="absolute right-1 top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-foreground px-1 text-[9px] text-white">{wishlist.length}</span> : null}
          </Link>
          <Link href="/bag" className="relative hidden size-11 place-items-center sm:grid" aria-label={`Shopping bag${itemCount ? `, ${itemCount} items` : ""}`}>
            <ShoppingBag size={19} strokeWidth={1.5} />
            {itemCount > 0 ? <span className="absolute right-1 top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-foreground px-1 text-[9px] text-white">{itemCount}</span> : null}
          </Link>
          <Link href="/account" className="hidden size-11 place-items-center sm:grid" aria-label="Account">
            <UserRound size={19} strokeWidth={1.5} />
          </Link>
          <button
            className="grid size-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`overflow-hidden border-t ${overHero ? "text-white" : ""}`}
            style={{
              borderColor: overHero ? "rgb(255 255 255 / 28%)" : "var(--border)",
              background: overHero ? "rgb(23 23 23 / 90%)" : "var(--background)",
            }}
          >
            <SearchQuickPanel onNavigate={() => setSearchOpen(false)} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t md:hidden"
            style={{
              borderColor: overHero ? "rgb(255 255 255 / 28%)" : "var(--border)",
              background: overHero ? "rgb(23 23 23 / 90%)" : "var(--background)",
              color: overHero ? "white" : "var(--foreground)",
            }}
          >
            <div className="flex flex-col px-5 py-5 sm:px-8">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="border-b py-4 text-lg"
                  style={{ borderColor: "var(--border)" }}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="grid grid-cols-3 gap-3 pt-5 text-xs font-medium uppercase tracking-[0.12em]">
                <Link href="/wishlist" className="py-2" onClick={() => setOpen(false)}>Wishlist{wishlist.length ? ` (${wishlist.length})` : ""}</Link>
                <Link href="/bag" className="py-2" onClick={() => setOpen(false)}>Bag{itemCount ? ` (${itemCount})` : ""}</Link>
                <Link href="/account" className="py-2" onClick={() => setOpen(false)}>Account</Link>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
