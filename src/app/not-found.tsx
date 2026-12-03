import Link from "next/link";
export default function NotFound() {
  return (<div className="mx-auto max-w-xl px-4 py-32 text-center"><h1 className="text-3xl font-extrabold">Page not found</h1><p className="mt-3 text-slate-400">That listing doesn&apos;t exist or was removed.</p><Link href="/" className="mt-6 inline-block rounded-xl bg-[var(--violet)] px-5 py-3 font-semibold">Back to home</Link></div>);
}
