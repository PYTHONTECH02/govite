"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { AppWindow, Gamepad2 } from "lucide-react";
import type { Download } from "@/types/download";
import { gradient } from "@/lib/downloads";

export default function CoverImage({
  item,
  src,
  className = "",
}: {
  item: Download;
  src?: string;
  className?: string;
}) {
  const url = src !== undefined ? src : item.coverImage;
  const [failed, setFailed] = useState(false);
  const Icon = item.type === "Game" ? Gamepad2 : AppWindow;

  return (
    <div
      className={`relative overflow-hidden bg-[var(--panel-elevated)] ${className}`}
      style={{ background: gradient(item) }}
    >
      {url && !failed ? (
        <img
          src={url}
          alt={`${item.title} artwork`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center p-4"
          role="img"
          aria-label={`${item.title} cover artwork`}
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id={`grid-${item.id}`}
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#grid-${item.id})`} />
          </svg>
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-black/25">
            <Icon size={24} className="text-white/80" />
          </div>
          <span className="relative mt-2.5 max-w-[85%] truncate font-display text-xs font-semibold tracking-wide text-white/75">
            {item.title}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080c18]/80 via-transparent to-transparent" />
    </div>
  );
}
