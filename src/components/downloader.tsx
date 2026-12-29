import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  AudioLines,
  Check,
  CircleAlert,
  Clapperboard,
  Copy,
  Download,
  LoaderCircle,
  Link2,
} from "lucide-react";
import { pollDownload, startDownload } from "@/lib/download.functions";
import {
  AUDIO_BITRATES,
  FORMATS,
  formatById,
  type AudioBitrate,
  type FormatOption,
  type MediaKind,
} from "@/lib/formats";
import { parseYoutubeUrl } from "@/lib/youtube";

type Phase = "idle" | "working" | "ready" | "error";

type JobView = {
  title: string | null;
  thumbnail: string | null;
  formatLabel: string | null;
  text: string | null;
  progress: number;
  downloadUrl: string | null;
};

type HistoryItem = {
  id: string;
  youtubeUrl: string;
  title: string;
  formatLabel: string;
  downloadUrl: string;
  at: number;
};

const HISTORY_KEY = "cinder.history";
const KEY_KEY = "cinder.apikey";

function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryItem[];
    return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
  } catch {
    return [];
  }
}

function errorText(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return "The download did not start. Try again.";
}

function percentOf(progress: number, ready: boolean): number {
  if (ready) return 100;
  if (!Number.isFinite(progress) || progress <= 0) return 8;
  if (progress >= 1000) return 100;
  if (progress > 100) return Math.max(8, Math.min(96, Math.round(progress / 10)));
  return Math.max(8, Math.min(96, Math.round(progress)));
}

export function Downloader() {
  const [rawUrl, setRawUrl] = useState("");
  const [kind, setKind] = useState<MediaKind>("video");
  const [formatId, setFormatId] = useState("1080");
  const [bitrate, setBitrate] = useState<AudioBitrate>(320);
  const [extended, setExtended] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [job, setJob] = useState<JobView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const runId = useRef(0);

  useEffect(() => {
    setHistory(loadHistory());
    try {
      setApiKey(localStorage.getItem(KEY_KEY) ?? "");
    } catch {
      /* private mode */
    }
  }, []);

  const link = useMemo(() => parseYoutubeUrl(rawUrl), [rawUrl]);
  const selected = formatById(formatId) ?? FORMATS[13];
  const visible = FORMATS.filter((item) => item.kind === kind);

  function chooseKind(next: MediaKind) {
    setKind(next);
    if (next === "audio") setFormatId("mp3");
    else if (formatById(formatId)?.kind !== "video") setFormatId("1080");
  }

  function remember(item: HistoryItem) {
    const next = [item, ...history.filter((row) => row.downloadUrl !== item.downloadUrl)].slice(0, 6);
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota */
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!link) {
      setPhase("error");
      setError("Paste a YouTube link — a watch page, Short, or youtu.be address.");
      return;
    }
    const id = runId.current + 1;
    runId.current = id;
    setPhase("working");
    setError(null);
    setCopied(false);
    setJob({
      title: null,
      thumbnail: `https://i.ytimg.com/vi/${link.id}/hqdefault.jpg`,
      formatLabel: selected.detail === "MP4" ? `${selected.label} MP4` : `${selected.label} ${selected.detail}`,
      text: "Asking the service…",
      progress: 0,
      downloadUrl: null,
    });
    try {
      localStorage.setItem(KEY_KEY, apiKey.trim());
    } catch {
      /* ignore */
    }

    try {
      let snap = await startDownload({
        data: {
          url: link.url,
          format: selected.id,
          audioQuality: selected.id === "mp3" ? bitrate : undefined,
          extended,
          apiKey: apiKey.trim() || undefined,
        },
      });
      if (runId.current !== id) return;
      let spins = 0;
      while (snap.status === "working" && snap.progressId && spins < 90) {
        setJob({
          title: snap.title,
          thumbnail: snap.thumbnail,
          formatLabel: snap.formatLabel,
          text: snap.text,
          progress: snap.progress,
          downloadUrl: null,
        });
        await new Promise((resolve) => setTimeout(resolve, 2000));
        if (runId.current !== id) return;
        snap = await pollDownload({ data: { progressId: snap.progressId } });
        spins += 1;
      }
      if (runId.current !== id) return;
      if (snap.status !== "ready" || !snap.downloadUrl) {
        setPhase("error");
        setError(
          snap.status === "working"
            ? "Still preparing after a few minutes. Try again, or pick another quality."
            : snap.text || "No download link came back. Try another quality.",
        );
        setJob({
          title: snap.title,
          thumbnail: snap.thumbnail,
          formatLabel: snap.formatLabel,
          text: snap.text,
          progress: snap.progress,
          downloadUrl: null,
        });
        return;
      }
      setPhase("ready");
      setJob({
        title: snap.title,
        thumbnail: snap.thumbnail,
        formatLabel: snap.formatLabel,
        text: "Ready to save",
        progress: 1000,
        downloadUrl: snap.downloadUrl,
      });
      remember({
        id: `${Date.now()}`,
        youtubeUrl: link.url,
        title: snap.title || "YouTube video",
        formatLabel: snap.formatLabel || selected.label,
        downloadUrl: snap.downloadUrl,
        at: Date.now(),
      });
    } catch (err) {
      if (runId.current !== id) return;
      setPhase("error");
      setError(errorText(err));
    }
  }

  function cancel() {
    runId.current += 1;
    setPhase("idle");
    setJob((current) => (current ? { ...current, text: "Cancelled" } : current));
  }

  async function copyLink(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const pct = percentOf(job?.progress ?? 0, phase === "ready");

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-md bg-ember text-ember-fg">
              <Clapperboard className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-lg leading-none">Cinder</p>
              <p className="text-xs text-muted">YouTube, any rung</p>
            </div>
          </div>
          <p className="text-xs text-muted">Personal copies</p>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 py-8 sm:py-12">
        <p className="text-xs font-medium tracking-widest text-muted uppercase">
          {FORMATS.length} published qualities
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-fg sm:text-6xl">
          Pull the picture.
          <span className="block text-muted">Or just the sound.</span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          Paste a link. Pick audio or a picture size from 144p through 8K. If the
          source doesn’t have that rung, the service sends the best one it actually got.
        </p>

        <form onSubmit={onSubmit} className="mt-8 rounded-xl border border-line bg-surface p-4 sm:p-6">
          <label htmlFor="video-url" className="text-sm font-medium text-fg">
            YouTube link
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-line bg-bg px-3">
            <Link2 className="size-4 shrink-0 text-muted" aria-hidden="true" />
            <input
              id="video-url"
              name="url"
              value={rawUrl}
              onChange={(event) => setRawUrl(event.target.value)}
              placeholder="https://www.youtube.com/watch?v=…"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className="h-12 w-full bg-transparent text-base text-fg outline-none placeholder:text-muted"
            />
          </div>
          {rawUrl.trim() && !link ? (
            <p className="mt-2 text-sm text-ember">Use a youtube.com or youtu.be link.</p>
          ) : null}

          {link ? (
            <div className="mt-4 flex gap-3">
              <img
                src={`https://i.ytimg.com/vi/${link.id}/hqdefault.jpg`}
                alt=""
                className="h-16 w-28 rounded-md object-cover"
              />
              <div className="min-w-0">
                <p className="text-xs text-muted">Recognized</p>
                <p className="truncate text-sm font-medium">{link.id}</p>
                <p className="text-sm text-muted">{selected.label} · {selected.detail}</p>
              </div>
            </div>
          ) : null}

          <div className="mt-5 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Audio or picture">
            <KindButton
              active={kind === "video"}
              onClick={() => chooseKind("video")}
              icon={<Clapperboard className="size-4" aria-hidden="true" />}
              label="Picture"
            />
            <KindButton
              active={kind === "audio"}
              onClick={() => chooseKind("audio")}
              icon={<AudioLines className="size-4" aria-hidden="true" />}
              label="Audio"
            />
          </div>

          <FormatGroups
            items={visible}
            selectedId={selected.id}
            onSelect={(id) => setFormatId(id)}
          />

          {selected.id === "mp3" ? (
            <fieldset className="mt-4">
              <legend className="text-sm text-muted">MP3 bitrate request</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {AUDIO_BITRATES.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    aria-pressed={bitrate === rate}
                    onClick={() => setBitrate(rate)}
                    className={
                      bitrate === rate
                        ? "h-11 rounded-md bg-ember px-3 text-sm font-medium text-ember-fg"
                        : "h-11 rounded-md bg-surface-2 px-3 text-sm font-medium text-fg"
                    }
                  >
                    {rate} kbps
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          <label className="mt-4 flex items-start gap-3 text-sm text-fg">
            <input
              type="checkbox"
              checked={extended}
              onChange={(event) => setExtended(event.target.checked)}
              className="mt-1 size-4 accent-ember"
            />
            <span>
              Allow long videos
              <span className="mt-1 block text-muted">
                Past the usual length cap, when the service permits it. 4K and 8K stay shorter.
              </span>
            </span>
          </label>

          <details className="mt-4 rounded-lg border border-line px-3 py-2">
            <summary className="text-sm text-muted">Use your own API key</summary>
            <p className="mt-2 text-sm text-muted">
              Leave this empty to use the built-in public client. A key from the download
              service overrides it and stays on this device.
            </p>
            <input
              value={apiKey}
              onChange={(event) => setApiKey(event.target.value)}
              autoComplete="off"
              spellCheck={false}
              placeholder="Optional key"
              className="mt-2 h-11 w-full rounded-md border border-line bg-bg px-3 text-sm text-fg outline-none"
            />
          </details>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <button
              type="submit"
              disabled={phase === "working"}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-ember px-4 text-base font-semibold text-ember-fg disabled:opacity-60"
            >
              {phase === "working" ? (
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="size-4" aria-hidden="true" />
              )}
              {phase === "working" ? "Preparing" : "Prepare download"}
            </button>
            {phase === "working" ? (
              <button
                type="button"
                onClick={cancel}
                className="h-12 rounded-lg border border-line px-4 text-sm font-medium text-fg"
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        {job && (phase === "working" || phase === "ready" || phase === "error") ? (
          <section className="mt-4 rounded-xl border border-line bg-surface p-4 sm:p-6" aria-live="polite">
            <div className="flex gap-3">
              {job.thumbnail ? (
                <img src={job.thumbnail} alt="" className="h-16 w-28 rounded-md object-cover" />
              ) : null}
              <div className="min-w-0">
                <p className="text-xs text-muted">{job.formatLabel || selected.label}</p>
                <h2 className="truncate font-display text-2xl leading-tight">
                  {job.title || (phase === "error" ? "Didn’t finish" : "Working")}
                </h2>
                <p className="text-sm text-muted">{job.text}</p>
              </div>
            </div>
            <div
              className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-2"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full bg-ember" style={{ width: `${pct}%` }} />
            </div>
            {phase === "ready" && job.downloadUrl ? (
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <a
                  href={job.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-ember px-4 text-base font-semibold text-ember-fg"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Save file
                </a>
                <button
                  type="button"
                  onClick={() => copyLink(job.downloadUrl!)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-medium"
                >
                  {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                  {copied ? "Copied" : "Copy link"}
                </button>
              </div>
            ) : null}
            {phase === "error" && error ? (
              <p className="mt-4 flex items-start gap-2 text-sm text-ember">
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </p>
            ) : null}
          </section>
        ) : null}

        <section className="mt-10">
          <h2 className="font-display text-2xl">On this device</h2>
          {history.length === 0 ? (
            <p className="mt-2 text-sm text-muted">
              Finished files land here. Links expire, and they open on the conversion host — not on Cinder.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
              {history.map((item) => (
                <li key={item.id} className="flex items-center gap-3 px-3 py-3">
                  <button
                    type="button"
                    onClick={() => setRawUrl(item.youtubeUrl)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <span className="block truncate text-sm font-medium">{item.title}</span>
                    <span className="block truncate text-xs text-muted">{item.formatLabel}</span>
                  </button>
                  <a
                    href={item.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center rounded-md bg-surface-2 px-3 text-sm font-medium"
                  >
                    Save
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="mt-10 text-sm leading-relaxed text-muted">
          Cinder asks SaveNow’s public downloader for the file and never stores the video.
          Save only what you have the right to keep. Download links are temporary and served
          by that service.
        </p>
      </main>
    </div>
  );
}

function KindButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={
        active
          ? "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-ember text-sm font-semibold text-ember-fg"
          : "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-surface-2 text-sm font-semibold text-fg"
      }
    >
      {icon}
      {label}
    </button>
  );
}

function FormatGroups({
  items,
  selectedId,
  onSelect,
}: {
  items: FormatOption[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const groups = [
    ["audio", "Audio"],
    ["mp4", "MP4"],
    ["mov", "MOV"],
    ["webm", "WebM"],
  ] as const;
  return (
    <div className="mt-4 space-y-4">
      {groups.map(([group, label]) => {
        const groupItems = items.filter((item) => item.group === group);
        if (groupItems.length === 0) return null;
        return (
          <fieldset key={group}>
            <legend className="text-xs font-medium tracking-widest text-muted uppercase">{label}</legend>
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
              {groupItems.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onSelect(item.id)}
                    className={
                      active
                        ? "h-11 rounded-md bg-fg px-3 text-sm font-medium text-bg"
                        : "h-11 rounded-md bg-surface-2 px-3 text-sm font-medium text-fg"
                    }
                  >
                    {item.label}
                    {item.group === "audio" ? (
                      <span className={active ? "ml-1 opacity-70" : "ml-1 text-muted"}>{item.detail}</span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
