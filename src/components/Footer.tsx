import Link from "next/link";
import { siteConfig } from "@/config/site";

const col = "flex flex-col gap-2.5";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--line)] bg-[#060913] py-14 text-sm text-[var(--muted)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link href="/" className="font-display text-lg font-extrabold tracking-tight text-white">
            NEX<span className="text-[var(--blue)]">DROP</span>
          </Link>
          <p className="mt-3 max-w-md leading-relaxed text-[var(--muted)]">
            {siteConfig.tagline} We never host binaries or installers; every download opens the publisher&apos;s verified HTTPS release page.
          </p>
        </div>

        <nav aria-label="Discover" className={col}>
          <p className="font-display text-xs font-semibold tracking-wide text-white">Discover</p>
          <Link href="/" className="transition-colors hover:text-white">Home</Link>
          <Link href="/games" className="transition-colors hover:text-white">Games</Link>
          <Link href="/software" className="transition-colors hover:text-white">Software</Link>
          <Link href="/categories" className="transition-colors hover:text-white">Categories</Link>
          <Link href="/collections" className="transition-colors hover:text-white">Collections</Link>
          <Link href="/search" className="transition-colors hover:text-white">Search</Link>
        </nav>

        <nav aria-label="Platform" className={col}>
          <p className="font-display text-xs font-semibold tracking-wide text-white">Platform</p>
          <Link href="/about" className="transition-colors hover:text-white">About NEXDROP</Link>
          <Link href="/contact" className="transition-colors hover:text-white">Contact</Link>
          <Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link>
          <Link href="/disclaimer" className="transition-colors hover:text-white">Disclaimer</Link>
          {siteConfig.contactEmail && (
            <a href={`mailto:${siteConfig.contactEmail}`} className="transition-colors hover:text-white">
              {siteConfig.contactEmail}
            </a>
          )}
        </nav>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-[var(--line)]/60 px-4 pt-6 text-xs text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All trademarks belong to their respective publishers.</p>
        <p>Verified external directory · HTTPS links only</p>
      </div>
    </footer>
  );
}
