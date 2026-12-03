"use client";

import { useEffect } from "react";
import { Bookmark, Check, ExternalLink, ShieldCheck } from "lucide-react";
import { useLocalLibrary } from "@/lib/storage";

export default function DownloadDetailActions({
  slug,
  title,
  downloadUrl,
  sourceName,
  hostname,
}: {
  slug: string;
  title: string;
  downloadUrl: string | null;
  sourceName: string;
  hostname: string | null;
}) {
  const { hydrated, isSaved, toggleSaved, recordView } = useLocalLibrary();
  const saved = hydrated && isSaved(slug);

  useEffect(() => {
    recordView(slug);
  }, [recordView, slug]);

  return (
    <div className="space-y-3">
      {downloadUrl ? (
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--violet)] px-5 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#6d28d9]"
        >
          <ExternalLink size={18} />
          Download from {sourceName}
        </a>
      ) : (
        <p className="rounded-xl border border-dashed border-[var(--line)] py-3.5 text-center text-sm font-semibold text-[var(--muted)]">
          Official download link unavailable
        </p>
      )}

      <button
        type="button"
        onClick={() => toggleSaved(slug)}
        aria-pressed={saved}
        className={`flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
          saved
            ? "border-[var(--blue)] bg-[var(--blue)]/10 text-[var(--blue)]"
            : "border-[var(--line)] bg-[var(--panel-elevated)] text-white hover:border-white/30"
        }`}
      >
        {saved ? <Check size={16} /> : <Bookmark size={16} />}
        {saved ? `Saved ${title}` : "Save to My Library"}
      </button>

      <div className="flex items-start gap-2.5 border-t border-[var(--line)]/60 pt-3 text-xs leading-relaxed text-[var(--muted)]">
        <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[var(--blue)]" />
        <p>
          Verified HTTPS destination:{" "}
          <strong className="font-semibold text-white">{sourceName}</strong>
          {hostname && (
            <>
              {" "}
              (<span className="font-mono text-slate-300">{hostname}</span>)
            </>
          )}
          . NEXDROP does not host installer binaries.
        </p>
      </div>
    </div>
  );
}
