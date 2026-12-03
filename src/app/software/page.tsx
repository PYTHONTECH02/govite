import type { Metadata } from "next";
import Browse from "@/components/Browse";
import { getByType, categories } from "@/lib/downloads";
export const metadata: Metadata = { title: "Software", description: "Browse Software with search, filters and sorting." };
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; cat?: string }> }) {
  const { q, cat } = await searchParams;
  return (<div className="mx-auto max-w-6xl px-4 py-10"><h1 className="mb-6 text-3xl font-extrabold">Software</h1>
    <Browse items={getByType("Software")} categories={categories.Software} initialQ={q} initialCat={cat} /></div>);
}
