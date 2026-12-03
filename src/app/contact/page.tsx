import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the NEXDROP team to suggest official listings, report outdated links, or request publisher updates.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ item?: string }>;
}) {
  const { item } = await searchParams;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <header className="mb-8">
        <p className="font-mono text-xs text-[var(--blue)]">GET IN TOUCH</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Contact NEXDROP
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Suggest an authorized PC game or desktop application, report a broken external publisher link, or submit a copyright or listing update request.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
        <ContactForm initialSubject={item ?? ""} />

        <aside className="space-y-4">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
            <h2 className="font-display text-base font-bold text-white">Submission Guidelines</h2>
            <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-[var(--muted)]">
              <li>Only submit direct official publisher, foundation, or verified repository download URLs.</li>
              <li>All external links must support HTTPS.</li>
              <li>Include version numbers and supported desktop platforms when reporting updates.</li>
            </ul>
          </div>

          {siteConfig.contactEmail && (
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
              <h2 className="font-display text-base font-bold text-white">Direct Email</h2>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Reach editorial & rights review directly at{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="font-semibold text-[var(--blue)] hover:underline"
                >
                  {siteConfig.contactEmail}
                </a>
                .
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 text-xs text-[var(--muted)]">
            Review our{" "}
            <Link href="/disclaimer" className="font-semibold text-[var(--blue)] hover:underline">
              Disclaimer
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-semibold text-[var(--blue)] hover:underline">
              Privacy Policy
            </Link>{" "}
            for directory policies.
          </div>
        </aside>
      </div>
    </div>
  );
}
