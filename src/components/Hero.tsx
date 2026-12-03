import Link from "next/link";
import SearchBar from "./SearchBar";
export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-20 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">Discover. Download. <span className="bg-gradient-to-r from-[var(--violet)] to-[var(--blue)] bg-clip-text text-transparent">Enjoy.</span></h1>
      <p className="mx-auto mt-5 max-w-xl text-slate-300">Find PC games and software in one place, with clear details and a link to the official download page.</p>
      <div className="mt-8"><SearchBar /></div>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/games" className="rounded-xl bg-[var(--violet)] px-5 py-3 font-semibold hover:brightness-110">Explore Games</Link>
        <Link href="/software" className="rounded-xl border border-[var(--blue)] px-5 py-3 font-semibold text-[var(--blue)] hover:bg-[var(--blue)]/10">Explore Software</Link>
      </div>
    </section>
  );
}
