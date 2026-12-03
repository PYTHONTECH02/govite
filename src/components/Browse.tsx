"use client";
import { useMemo, useState } from "react";
import type { Download } from "@/types/download";
import DownloadGrid from "./DownloadGrid";
const sel = "rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm";
export default function Browse({ items, categories, initialQ = "", initialCat = "All" }: { items: Download[]; categories: string[]; initialQ?: string; initialCat?: string }) {
  const [q, setQ] = useState(initialQ), [cat, setCat] = useState(initialCat), [plat, setPlat] = useState("All"), [sort, setSort] = useState("latest");
  const platforms = useMemo(() => [...new Set(items.flatMap((i) => i.platforms))], [items]);
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items
      .filter((i) => (!t || `${i.title} ${i.shortDescription} ${i.category}`.toLowerCase().includes(t)) && (cat === "All" || i.category === cat) && (plat === "All" || i.platforms.includes(plat)))
      .sort((a, b) => (sort === "az" ? a.title.localeCompare(b.title) : b.updatedAt.localeCompare(a.updatedAt)));
  }, [items, q, cat, plat, sort]);
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" placeholder="Search…" className={`${sel} min-w-[200px] flex-1`} />
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category" className={sel}>{["All", ...categories].map((c) => <option key={c}>{c}</option>)}</select>
        <select value={plat} onChange={(e) => setPlat(e.target.value)} aria-label="Platform" className={sel}>{["All", ...platforms].map((c) => <option key={c}>{c}</option>)}</select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className={sel}><option value="latest">Latest</option><option value="az">A–Z</option></select>
      </div>
      <p className="mb-4 text-sm text-slate-400" aria-live="polite">{shown.length} result{shown.length === 1 ? "" : "s"}</p>
      <DownloadGrid items={shown} />
    </>
  );
}
