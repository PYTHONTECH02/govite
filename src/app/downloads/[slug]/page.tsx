import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import DownloadDetailActions from "@/components/DownloadDetailActions";
import DownloadGrid from "@/components/DownloadGrid";
import Gallery from "@/components/Gallery";
import SectionHeader from "@/components/SectionHeader";
import {
  formatDate,
  getAll,
  getBySlug,
  getCollectionBySlug,
  getRelatedDownloads,
  hostOf,
  isSafeUrl,
} from "@/lib/downloads";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => getAll().map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getBySlug((await params).slug);
  return item
    ? {
        title: `${item.title} (${item.version})`,
        description: item.shortDescription,
      }
    : {};
}

export default async function DownloadDetailsPage({ params }: Props) {
  const item = getBySlug((await params).slug);
  if (!item) notFound();

  const backHref = item.type === "Game" ? "/games" : "/software";
  const safeDownloadUrl = isSafeUrl(item.downloadUrl) ? item.downloadUrl : null;
  const hostname = safeDownloadUrl ? hostOf(safeDownloadUrl) : null;
  const related = getRelatedDownloads(item, 4);
  const memberCollections = item.collectionSlugs
    .map((slug) => getCollectionBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const specs = [
    ["Version", `v${item.version}`, true],
    ["File Size", item.fileSize, true],
    ["Developer", item.developer, false],
    ["Publisher", item.publisher, false],
    ["Release Date", formatDate(item.releaseDate), true],
    ["Last Updated", formatDate(item.updatedAt), true],
    ["Platforms", item.platforms.join(", "), false],
    ["License", item.license, false],
  ] as const;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-white"
        >
          <ArrowLeft size={15} />
          Back to {item.type === "Game" ? "Games" : "Software"}
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`${backHref}?cat=${encodeURIComponent(item.category)}`}
          className="text-sm text-[var(--muted)] transition-colors hover:text-white"
        >
          {item.category}
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0 space-y-10">
          <div>
            <Gallery key={item.id} item={item} />

            <div className="mt-6">
              <p className="text-xs font-semibold text-[var(--blue)]">
                {item.type} · {item.category} · {item.releaseYear}
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                {item.title}
              </h1>
              <p className="mt-2 text-base font-medium text-slate-200">
                {item.shortDescription}
              </p>
              <p className="mt-4 max-w-prose text-sm leading-relaxed text-[var(--muted)] md:text-base">
                {item.description}
              </p>

              {item.tags.length > 0 && (
                <p className="mt-5 text-xs text-[var(--muted)]">
                  Topics: <span className="text-slate-300">{item.tags.join(" · ")}</span>
                </p>
              )}
            </div>
          </div>

          <section aria-labelledby="requirements-heading" className="border-t border-[var(--line)]/70 pt-8">
            <h2 id="requirements-heading" className="font-display text-xl font-bold text-white">
              {item.type === "Game" ? "System Requirements" : "Software Requirements"}
            </h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5">
                <h3 className="font-display text-sm font-bold text-white">Minimum</h3>
                <dl className="mt-3 space-y-2.5 text-xs">
                  <div>
                    <dt className="text-[var(--muted)]">Operating System</dt>
                    <dd className="mt-0.5 font-medium text-slate-200">{item.requirements.minimum.os}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--muted)]">Processor</dt>
                    <dd className="mt-0.5 font-medium text-slate-200">{item.requirements.minimum.processor}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--muted)]">Memory</dt>
                    <dd className="mt-0.5 font-mono text-slate-200 tabular-nums">{item.requirements.minimum.memory}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--muted)]">Graphics</dt>
                    <dd className="mt-0.5 font-medium text-slate-200">{item.requirements.minimum.graphics}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--muted)]">Storage</dt>
                    <dd className="mt-0.5 font-mono text-slate-200 tabular-nums">{item.requirements.minimum.storage}</dd>
                  </div>
                </dl>
              </div>

              {item.requirements.recommended && (
                <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5">
                  <h3 className="font-display text-sm font-bold text-[var(--blue)]">Recommended</h3>
                  <dl className="mt-3 space-y-2.5 text-xs">
                    <div>
                      <dt className="text-[var(--muted)]">Operating System</dt>
                      <dd className="mt-0.5 font-medium text-slate-200">{item.requirements.recommended.os}</dd>
                    </div>
                    <div>
                      <dt className="text-[var(--muted)]">Processor</dt>
                      <dd className="mt-0.5 font-medium text-slate-200">{item.requirements.recommended.processor}</dd>
                    </div>
                    <div>
                      <dt className="text-[var(--muted)]">Memory</dt>
                      <dd className="mt-0.5 font-mono text-slate-200 tabular-nums">{item.requirements.recommended.memory}</dd>
                    </div>
                    <div>
                      <dt className="text-[var(--muted)]">Graphics</dt>
                      <dd className="mt-0.5 font-medium text-slate-200">{item.requirements.recommended.graphics}</dd>
                    </div>
                    <div>
                      <dt className="text-[var(--muted)]">Storage</dt>
                      <dd className="mt-0.5 font-mono text-slate-200 tabular-nums">{item.requirements.recommended.storage}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </section>

          {item.changelog.length > 0 && (
            <section aria-labelledby="changelog-heading" className="border-t border-[var(--line)]/70 pt-8">
              <h2 id="changelog-heading" className="font-display text-xl font-bold text-white">
                Version History & Changelog
              </h2>

              <div className="mt-4 space-y-4">
                {item.changelog.map((release) => (
                  <div
                    key={release.version}
                    className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-mono text-sm font-semibold text-white tabular-nums">
                        {release.version}
                      </h3>
                      <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                        {formatDate(release.date)}
                      </span>
                    </div>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[var(--muted)]">
                      {release.highlights.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="h-fit space-y-5 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
            <DownloadDetailActions
              slug={item.slug}
              title={item.title}
              downloadUrl={safeDownloadUrl}
              sourceName={item.sourceName}
              hostname={hostname}
            />
          </div>

          <dl className="grid grid-cols-2 gap-3">
            {specs.map(([label, value, isMono]) => (
              <div
                key={label}
                className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3.5"
              >
                <dt className="text-xs text-[var(--muted)]">{label}</dt>
                <dd
                  className={`mt-1 text-sm font-semibold text-white ${
                    isMono ? "font-mono tabular-nums" : ""
                  }`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          {memberCollections.length > 0 && (
            <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4">
              <p className="text-xs font-semibold text-[var(--muted)]">Featured in Collections</p>
              <div className="mt-2.5 space-y-2">
                {memberCollections.map((col) => (
                  <Link
                    key={col.id}
                    href={`/collections/${col.slug}`}
                    className="flex items-center justify-between rounded-lg border border-[var(--line)]/60 bg-[var(--bg)]/50 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[var(--blue)] hover:text-[var(--blue)]"
                  >
                    <span>{col.title}</span>
                    <ArrowRight size={13} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-xl border border-[var(--line)]/70 bg-[var(--panel)]/40 p-4 text-xs text-[var(--muted)]">
            Found an outdated version or broken publisher URL?{" "}
            <Link href={`/contact?item=${encodeURIComponent(item.title)}`} className="font-semibold text-[var(--blue)] hover:underline">
              Report an issue
            </Link>
            .
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-[var(--line)]/70 pt-12">
          <SectionHeader
            title={`Similar ${item.type === "Game" ? "games" : "software"} & recommendations`}
            subtitle={`Other verified listings related to ${item.category} and ${item.title}.`}
            href={backHref}
            linkLabel={`Explore all ${item.type.toLowerCase()}s`}
          />
          <DownloadGrid items={related} />
        </section>
      )}
    </div>
  );
}
