import Link from "next/link";
import { siteConfig } from "@/config/site";
const col = "flex flex-col gap-2";
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--line)] bg-[#080b17] py-12 text-sm text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-4">
        <div className="md:col-span-2"><p className="text-lg font-extrabold text-white">NEX<span className="text-[var(--violet)]">DROP</span></p>
          <p className="mt-2 max-w-sm">A directory of PC games and software. We don&apos;t host files; every download links to the publisher&apos;s own page.</p></div>
        <nav aria-label="Browse" className={col}><p className="font-semibold text-white">Browse</p><Link href="/">Home</Link><Link href="/games">Games</Link><Link href="/software">Software</Link><Link href="/search">Search</Link></nav>
        <nav aria-label="Company" className={col}><p className="font-semibold text-white">About</p><Link href="/privacy">Privacy Policy</Link><Link href="/disclaimer">Disclaimer</Link>
          {siteConfig.contactEmail && <a href={`mailto:${siteConfig.contactEmail}`}>Contact</a>}</nav>
      </div>
      <p className="mt-10 text-center">© {new Date().getFullYear()} {siteConfig.name}. All trademarks belong to their owners.</p>
    </footer>
  );
}
