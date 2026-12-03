import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: [string, string][];
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="font-mono text-xs text-[var(--blue)]">LEGAL & POLICY</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white">
        {title}
      </h1>
      <p className="mt-2 font-mono text-xs text-[var(--muted)]">
        Last updated: {siteConfig.legalUpdated}
      </p>

      <div className="mt-8 space-y-8 border-t border-[var(--line)] pt-8">
        {sections.map(([heading, body]) => (
          <section key={heading}>
            <h2 className="font-display text-lg font-bold text-white">{heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] md:text-base">
              {body}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-10 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]">
        Questions or takedown requests?{" "}
        <Link href="/contact" className="font-semibold text-[var(--blue)] hover:underline">
          Contact our team
        </Link>
        {siteConfig.contactEmail && (
          <>
            {" "}
            or email{" "}
            <a
              className="font-semibold text-[var(--blue)] hover:underline"
              href={`mailto:${siteConfig.contactEmail}`}
            >
              {siteConfig.contactEmail}
            </a>
          </>
        )}
        .
      </div>
    </article>
  );
}
