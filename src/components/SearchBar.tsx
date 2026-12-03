"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
export default function SearchBar({ autoFocus = false, onDone }: { autoFocus?: boolean; onDone?: () => void }) {
  const r = useRouter(); const [q, setQ] = useState("");
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); r.push(`/search?q=${encodeURIComponent(q.trim())}`); onDone?.(); }}
      className="mx-auto flex w-full max-w-xl items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-2 focus-within:border-[var(--violet)]">
      <Search size={18} className="ml-2 shrink-0 text-slate-400" />
      <input autoFocus={autoFocus} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search games and software" placeholder="Search games and software" className="min-w-0 flex-1 bg-transparent px-1 py-2 outline-none placeholder:text-slate-500" />
      <button className="rounded-xl bg-gradient-to-r from-[var(--violet)] to-[var(--blue)] px-4 py-2 text-sm font-semibold hover:brightness-110">Search</button>
    </form>
  );
}
