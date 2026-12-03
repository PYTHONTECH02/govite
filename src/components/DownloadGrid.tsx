import type { Download } from "@/types/download";
import DownloadCard from "./DownloadCard";

export default function DownloadGrid({
  items,
  viewMode = "grid",
  columns = 4,
}: {
  items: Download[];
  viewMode?: "grid" | "list";
  columns?: 3 | 4;
}) {
  if (!items.length) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--panel)]/40 px-6 py-14 text-center">
        <p className="font-display text-base font-semibold text-white">No matching listings found</p>
        <p className="mt-1.5 text-sm text-[var(--muted)]">
          Try broadening your search terms or clearing active filters.
        </p>
      </div>
    );
  }

  if (viewMode === "list") {
    return (
      <div className="space-y-3">
        {items.map((item) => (
          <DownloadCard key={item.id} item={item} variant="list" />
        ))}
      </div>
    );
  }

  const gridCols =
    columns === 3
      ? "grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`grid ${gridCols}`}>
      {items.map((item) => (
        <DownloadCard key={item.id} item={item} variant="grid" />
      ))}
    </div>
  );
}
