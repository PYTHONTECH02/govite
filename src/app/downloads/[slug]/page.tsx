import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, ExternalLink, HardDrive, Monitor, Package, ShieldCheck, Tag, User } from "lucide-react";
import Gallery from "@/components/Gallery";
import { formatDate, getAll, getBySlug, hostOf, isSafeUrl } from "@/lib/downloads";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getAll().map((d) => ({ slug: d.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const d = getBySlug((await params).slug);
  return d ? { title: d.title, description: d.shortDescription } : {};
}
export default async function Details({ params }: P) {
  const d = getBySlug((await params).slug);
  if (!d) notFound();
  const back = d.type === "Game" ? "/games" : "/software";
  const info = [
    [Package, "Version", d.version], [HardDrive, "File size", d.fileSize], [User, "Developer", d.developer],
    [Monitor, "Platforms", d.platforms.join(", ")], [Tag, "Category", d.category], [Calendar, "Updated", formatDate(d.updatedAt)],
  ] as const;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link href={back} className="mb-6 inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} />Back to {d.type === "Game" ? "games" : "software"}</Link>
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Gallery key={d.id} item={d} />
          <span className="mt-8 inline-block rounded-full bg-[var(--violet)]/20 px-3 py-1 text-xs font-semibold text-violet-200">{d.type}</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{d.title}</h1>
          <p className="mt-4 max-w-prose leading-relaxed text-slate-300">{d.description}</p>
        </div>
        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[var(--violet)]/50 bg-gradient-to-br from-[var(--panel)] to-[#1a1442] p-5">
            {isSafeUrl(d.downloadUrl) ? (
              <a href={d.downloadUrl} target="_blank" rel="noopener noreferrer nofollow" className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--violet)] to-[var(--blue)] py-4 text-lg font-extrabold shadow-lg shadow-violet-900/40 transition hover:brightness-110">
                <ExternalLink size={20} />Download from {d.sourceName}
              </a>
            ) : (
              <p className="rounded-xl border border-dashed border-[var(--line)] py-4 text-center font-semibold text-slate-400">Download link coming soon</p>
            )}
            <p className="mt-3 flex items-start gap-2 text-xs text-slate-400"><ShieldCheck size={16} className="shrink-0 text-[var(--blue)]" />
              <span>Source: <strong className="text-slate-200">{d.sourceName}</strong>{isSafeUrl(d.downloadUrl) && <> ({hostOf(d.downloadUrl)})</>}. This is an external link. NEXDROP does not host files.</span></p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {info.map(([Icon, k, v]) => (
              <div key={k} className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3">
                <dt className="flex items-center gap-1 text-xs text-slate-400"><Icon size={13} />{k}</dt><dd className="mt-1 text-sm font-semibold">{v}</dd>
              </div>))}
          </dl>
        </aside>
      </div>
    </div>
  );
}
