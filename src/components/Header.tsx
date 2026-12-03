"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import SearchBar from "./SearchBar";

const links = [
  { href: "/", label: "Home" },
  { href: "/games", label: "Games" },
  { href: "/software", label: "Software" },
  { href: "/categories", label: "Categories" },
  { href: "/collections", label: "Collections" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[#080c18]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4">
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap font-display text-xl font-extrabold tracking-tight text-white"
        >
          NEX<span className="text-[var(--blue)]">DROP</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {links.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors ${
                  active
                    ? "border-[var(--blue)] text-white"
                    : "border-transparent text-[var(--muted)] hover:border-white/25 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen((v) => !v);
              setMenuOpen(false);
            }}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[var(--blue)]"
          >
            {searchOpen ? <X size={15} /> : <Search size={15} />}
            <span className="hidden sm:inline">{searchOpen ? "Close" : "Search"}</span>
          </button>

          <button
            type="button"
            className="rounded-lg border border-[var(--line)] p-2 text-white transition-colors hover:bg-white/5 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((v) => !v);
              setSearchOpen(false);
            }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-[var(--line)] bg-[#080c18]/98 px-4 py-4">
          <SearchBar autoFocus onDone={() => setSearchOpen(false)} />
        </div>
      )}

      {menuOpen && (
        <nav
          className="border-t border-[var(--line)] bg-[#080c18] px-4 py-3 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-1">
            {links.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[var(--panel)] text-white"
                      : "text-[var(--muted)] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--muted)] hover:bg-white/5 hover:text-white"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--muted)] hover:bg-white/5 hover:text-white"
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
