import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function SectionHeader({ title, subtitle, href, linkLabel = "View all" }: { title: string; subtitle?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div><h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h2>{subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}</div>
      {href && <Link href={href} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[var(--blue)] hover:underline">{linkLabel}<ArrowRight size={14} /></Link>}
    </div>
  );
}
