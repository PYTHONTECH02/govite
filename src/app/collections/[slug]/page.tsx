import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import DownloadGrid from "@/components/DownloadGrid";
import { getCollectionBySlug, getCollectionItems, getCollections } from "@/lib/downloads";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () =>
  getCollections().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const col = getCollectionBySlug((await params).slug);
  return col ? { title: col.title, description: col.description } : {};
}

export default async function CollectionDetailPage({ params }: Props) {
  const col = getCollectionBySlug((await params).slug);
  if (!col) notFound();

  const items = getCollectionItems(col.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/collections"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-white"
      >
        <ArrowLeft size={15} />
        Back to collections
      </Link>

      <header className="mb-10 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 md:p-8">
        <p className="font-mono text-xs text-[var(--blue)] tabular-nums">
          CURATED COLLECTION · {items.length} ITEM{items.length === 1 ? "" : "S"}
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          {col.title}
        </h1>
        <p className="mt-2 text-base font-medium text-slate-200">{col.subtitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
          {col.description}
        </p>
      </header>

      <DownloadGrid items={items} columns={3} />
    </div>
  );
}
