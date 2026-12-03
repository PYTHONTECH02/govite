import type { Metadata } from "next";
import Browse from "@/components/Browse";
import { getByType, categories } from "@/lib/downloads";
export const metadata: Metadata = { title: "Games", description: "Browse Games with search, filters and sorting." };
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; cat?: string }> }) {
  const { q, cat } = await searchParams;
  return (<div className="mx-auto max-w-6xl px-4 py-10"><h1 className="mb-6 text-3xl font-extrabold">Games</h1>
    <Browse items={getByType("Game")} categories={categories.Game} initialQ={q} initialCat={cat} /></div>);
}
