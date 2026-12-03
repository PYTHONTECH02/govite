"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { AppWindow, Gamepad2 } from "lucide-react";
import type { Download } from "@/types/download";
import { gradient } from "@/lib/downloads";
// Shows the image, or a themed gradient fallback when the URL is empty or fails. Put it inside a `group` parent for the hover zoom.
export default function CoverImage({ item, src, className = "" }: { item: Download; src?: string; className?: string }) {
  const url = src ?? item.coverImage;
  const [failed, setFailed] = useState(false);
  const Icon = item.type === "Game" ? Gamepad2 : AppWindow;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: gradient(item) }}>
      {url && !failed ? (
        <img src={url} alt={item.title} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
      ) : (
        <div className="flex h-full w-full items-center justify-center" role="img" aria-label={`${item.title} (no image available)`}><Icon size={44} className="text-white/35" /></div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0f1e]/70 via-transparent to-transparent" />
    </div>
  );
}
