"use client";
import { useState } from "react";
import type { Download } from "@/types/download";
import CoverImage from "./CoverImage";
export default function Gallery({ item }: { item: Download }) {
  const shots = item.screenshots.length ? item.screenshots : [""];
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="group rounded-2xl border border-[var(--line)] overflow-hidden"><CoverImage key={shots[i] + i} item={item} src={shots[i]} className="aspect-video" /></div>
      {shots.length > 1 && (
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5" role="list">
          {shots.map((s, n) => (
            <button key={n} onClick={() => setI(n)} aria-label={`Show screenshot ${n + 1}`} aria-pressed={n === i}
              className={`group overflow-hidden rounded-lg border-2 transition ${n === i ? "border-[var(--blue)]" : "border-transparent opacity-70 hover:opacity-100"}`}>
              <CoverImage key={s} item={item} src={s} className="aspect-video" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
