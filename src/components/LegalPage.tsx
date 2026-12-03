import { siteConfig } from "@/config/site";
export default function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">Last updated: {siteConfig.legalUpdated}</p>
      {sections.map(([h, t]) => (<section key={h} className="mt-8"><h2 className="text-xl font-bold">{h}</h2><p className="mt-2 leading-relaxed text-slate-300">{t}</p></section>))}
      {siteConfig.contactEmail && <p className="mt-10 text-slate-300">Questions? Contact <a className="text-[var(--blue)] underline" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p>}
    </article>
  );
}
