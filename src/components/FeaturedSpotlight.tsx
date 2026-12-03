import Link from "next/link";
import { ArrowRight, HardDrive, Package, Star } from "lucide-react";
import type { Download } from "@/types/download";
import CoverImage from "./CoverImage";
export default function FeaturedSpotlight({ item }: { item: Download }) {
  return (
    <article className="group grid overflow-hidden rounded-3xl border border-[var(--line)] bg-gradient-to-br from-[var(--panel)] to-[#1a1442] transition hover:border-[var(--violet)] md:grid-cols-5">
      <div className="md:col-span-3"><CoverImage key={item.coverImage} item={item} className="aspect-video h-full w-full md:aspect-auto md:min-h-[320px]" /></div>
      <div className="flex flex-col justify-center gap-3 p-6 md:col-span-2 md:p-8">
        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[var(--violet)]/20 px-3 py-1 text-xs font-semibold text-violet-200"><Star size={12} />Featured {item.type.toLowerCase()}</span>
        <h3 className="text-2xl font-extrabold md:text-3xl">{item.title}</h3>
        <p className="line-clamp-3 text-slate-300">{item.shortDescription}</p>
        <p className="flex gap-4 text-sm text-slate-400"><span className="inline-flex items-center gap-1"><Package size={14} />v{item.version}</span><span className="inline-flex items-center gap-1"><HardDrive size={14} />{item.fileSize}</span></p>
        <Link href={`/downloads/${item.slug}`} className="mt-2 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--violet)] to-[var(--blue)] px-5 py-3 font-bold transition hover:brightness-110">View details<ArrowRight size={16} /></Link>
      </div>
    </article>
  );
}
