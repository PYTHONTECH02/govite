"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import SearchBar from "./SearchBar";
const links = [["/", "Home"], ["/games", "Games"], ["/software", "Software"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[#0b0f1e]/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-extrabold tracking-tight">NEX<span className="text-[var(--violet)]">DROP</span></Link>
        <nav className="hidden gap-6 md:flex" aria-label="Main">
          {links.map(([h, l]) => <Link key={h} href={h} className="text-sm text-slate-300 hover:text-white">{l}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <button aria-label="Search" aria-expanded={searching} onClick={() => setSearching(!searching)} className="rounded-lg p-2 hover:bg-white/10"><Search size={18} /></button>
          <button className="rounded-lg p-2 hover:bg-white/10 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {searching && <div className="border-t border-[var(--line)] px-4 py-3"><SearchBar autoFocus onDone={() => setSearching(false)} /></div>}
      {open && <nav className="border-t border-[var(--line)] px-4 py-2 md:hidden" aria-label="Mobile">
        {links.map(([h, l]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="block py-3 text-slate-200">{l}</Link>)}
      </nav>}
    </header>
  );
}
