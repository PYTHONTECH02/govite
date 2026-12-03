import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Download } from "@/types/download";
import CoverImage from "./CoverImage";

export default function FeaturedSpotlight({ item }: { item: Download }) {
  return (
    <article className="group grid items-stretch overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] transition-colors duration-200 hover:border-[var(--blue)]/70 md:grid-cols-5">
      <div className="md:col-span-3">
        <CoverImage
          key={item.coverImage}
          item={item}
          className="aspect-video h-full w-full md:aspect-auto md:min-h-[340px]"
        />
      </div>

      <div className="flex flex-col justify-center gap-3 p-6 md:col-span-2 md:p-8">
        <p className="text-xs font-semibold text-[var(--blue)]">
          Featured {item.type} · {item.category}
        </p>

        <h3 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
          <Link href={`/downloads/${item.slug}`} className="transition-colors hover:text-[var(--blue)]">
            {item.title}
          </Link>
        </h3>

        <p className="line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
          {item.shortDescription}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400 tabular-nums">
          <span>v{item.version}</span>
          <span aria-hidden="true">·</span>
          <span>{item.fileSize}</span>
          <span aria-hidden="true">·</span>
          <span className="font-sans">{item.platforms.join(" / ")}</span>
        </div>

        <div className="pt-2">
          <Link
            href={`/downloads/${item.slug}`}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[var(--violet)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9]"
          >
            View details
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
