import Hero from "@/components/Hero";
import DownloadGrid from "@/components/DownloadGrid";
import DownloadCard from "@/components/DownloadCard";
import FeaturedSpotlight from "@/components/FeaturedSpotlight";
import TrendingList from "@/components/TrendingList";
import SectionHeader from "@/components/SectionHeader";
import Link from "next/link";
import { getFeatured, getLatest, getTrending, categories } from "@/lib/downloads";
const wrap = "mx-auto mt-20 max-w-6xl px-4";
export default function Home() {
  const [lead, ...rest] = getFeatured();
  const cats = [...categories.Game.map((c) => [c, "games"]), ...categories.Software.map((c) => [c, "software"])];
  return (<>
    <Hero />
    {lead && <section className={wrap}><SectionHeader title="Featured downloads" subtitle="Hand-picked games and software." />
      <FeaturedSpotlight item={lead} />
      {rest.length > 0 && <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{rest.slice(0, 3).map((i) => <DownloadCard key={i.id} item={i} />)}</div>}</section>}
    <section className={wrap}><SectionHeader title="Trending now" subtitle="Chosen by the NEXDROP team." /><TrendingList items={getTrending()} /></section>
    <section className={wrap}><SectionHeader title="Latest additions" subtitle="Recently added or updated." href="/search" /><DownloadGrid items={getLatest()} /></section>
    <section className={wrap}><SectionHeader title="Browse by category" />
      <div className="flex flex-wrap gap-3">{cats.map(([c, p]) => <Link key={c} href={`/${p}?cat=${c}`} className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-5 py-3 font-medium transition hover:border-[var(--blue)] hover:text-[var(--blue)]">{c}</Link>)}</div></section>
  </>);
}
