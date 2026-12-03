import type { Metadata } from "next";
import Browse from "@/components/Browse";
import { getAll } from "@/lib/downloads";
export const metadata: Metadata = { title: "Search", description: "Search all games and software on NEXDROP." };
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const items = getAll();
  return (<div className="mx-auto max-w-6xl px-4 py-10"><h1 className="mb-6 text-3xl font-extrabold">Search</h1>
    <Browse key={q} items={items} categories={[...new Set(items.map((i) => i.category))]} initialQ={q} /></div>);
}
