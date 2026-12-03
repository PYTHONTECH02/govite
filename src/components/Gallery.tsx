"use client";

import { useState } from "react";
import type { Download } from "@/types/download";
import CoverImage from "./CoverImage";

export default function Gallery({ item }: { item: Download }) {
  const mediaList = [
    ...(item.coverImage ? [item.coverImage] : []),
    ...item.screenshots.filter((s) => s && s !== item.coverImage),
  ];
  const slides = mediaList.length > 0 ? mediaList : [""];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)]">
        <CoverImage
          key={`${item.id}-${activeIndex}`}
          item={item}
          src={slides[activeIndex]}
          className="aspect-video w-full"
        />
      </div>

      {slides.length > 1 && (
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5" role="list">
          {slides.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View media ${idx + 1}`}
              aria-pressed={idx === activeIndex}
              className={`group overflow-hidden rounded-lg border-2 transition-colors ${
                idx === activeIndex
                  ? "border-[var(--blue)]"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <CoverImage item={item} src={src} className="aspect-video w-full" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
