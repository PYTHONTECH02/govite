import type { Download } from "@/types/download";
import DownloadCard from "./DownloadCard";
export default function DownloadGrid({ items }: { items: Download[] }) {
  if (!items.length) return (
    <div className="rounded-2xl border border-dashed border-[var(--line)] py-16 text-center text-slate-400">
      <p className="font-semibold text-white">No results found</p><p className="mt-1 text-sm">Try a different search or clear the filters.</p>
    </div>);
  return <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map((i) => <DownloadCard key={i.id} item={i} />)}</div>;
}
