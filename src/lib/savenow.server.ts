import { createHash } from "node:crypto";
import { FORMAT_IDS, type AudioBitrate } from "@/lib/formats";
import { parseYoutubeUrl } from "@/lib/youtube";

const HOST = "https://p.savenow.to";
const PUBLIC_KEY = "dfcb6d76f2f6a9894gjkege8a4ab232222";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

/**
 * The public client key is accepted only when the call looks like SaveNow's own page
 * (origin, referrer, and client hints). Those headers stay on the server.
 */
const SITE_HEADERS: Record<string, string> = {
  "User-Agent": UA,
  Accept: "application/json, text/plain, */*",
  "Accept-Language": "en-US,en;q=0.9",
  Origin: "https://savenow.to",
  Referer: "https://savenow.to/en/",
  "sec-ch-ua": '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
  "sec-ch-ua-mobile": "?0",
  "sec-ch-ua-platform": '"Windows"',
  "sec-fetch-dest": "empty",
  "sec-fetch-mode": "cors",
  "sec-fetch-site": "same-site",
};

type Upstream = {
  success?: boolean | number;
  download_url?: string;
  progress_url?: string;
  progress?: number | string;
  title?: string;
  text?: string;
  message?: string;
  error?: string | { message?: string };
  format?: string;
  full_format?: string;
  thumbnail_url?: string;
  info?: { title?: string; image?: string };
};

export type DownloadSnapshot = {
  status: "working" | "ready" | "failed";
  title: string | null;
  thumbnail: string | null;
  formatLabel: string | null;
  text: string | null;
  progress: number;
  downloadUrl: string | null;
  progressId: string | null;
};

export type DownloadRequest = {
  url: string;
  format: string;
  audioQuality?: AudioBitrate;
  extended?: boolean;
  apiKey?: string;
};

let token: string | null = null;
let tokenExp = 0;
let inflight: Promise<string> | null = null;

function sha256Hex(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

async function readJson(response: Response): Promise<Upstream> {
  const text = await response.text();
  let body: Upstream = {};
  try {
    body = JSON.parse(text) as Upstream;
  } catch {
    throw new Error(
      response.ok
        ? "The download service returned something that was not JSON."
        : `The download service failed (${response.status}).`,
    );
  }
  if (!response.ok || body.success === false) {
    const raw =
      body.message ||
      (typeof body.error === "string" ? body.error : body.error?.message) ||
      body.text ||
      `The download service failed (${response.status}).`;
    throw new Error(String(raw).slice(0, 220));
  }
  return body;
}

async function ensureToken(): Promise<string> {
  if (token && tokenExp - 30_000 > Date.now()) return token;
  if (inflight) return inflight;
  inflight = (async () => {
    const challengeRes = await fetch(`${HOST}/api/pow/challenge`, {
      headers: SITE_HEADERS,
      signal: AbortSignal.timeout(20_000),
    });
    const challenge = (await challengeRes.json()) as {
      salt?: string;
      difficulty?: number;
      expires_at?: number;
      signature?: string;
    };
    if (!challengeRes.ok || !challenge.salt || !challenge.signature) {
      throw new Error("Could not start the download gate. Try again.");
    }
    const difficulty = Number(challenge.difficulty || 0);
    if (difficulty < 0 || difficulty > 6) {
      throw new Error("The download gate asked for an unexpected proof.");
    }
    const prefix = "0".repeat(difficulty);
    let nonce = 0;
    while (!sha256Hex(`${challenge.salt}:${nonce}`).startsWith(prefix)) {
      nonce += 1;
      if (nonce > 2_000_000) throw new Error("The download gate took too long. Try again.");
    }
    const verifyRes = await fetch(`${HOST}/api/pow/verify`, {
      method: "POST",
      headers: { ...SITE_HEADERS, "Content-Type": "application/json" },
      body: JSON.stringify({
        salt: challenge.salt,
        difficulty: challenge.difficulty,
        expires_at: challenge.expires_at,
        signature: challenge.signature,
        nonce,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    const verified = (await verifyRes.json()) as {
      success?: boolean;
      token?: string;
      expires_at?: number;
    };
    if (!verified.success || !verified.token) {
      throw new Error("The download gate rejected the proof. Try again.");
    }
    token = verified.token;
    const exp = Number(verified.expires_at || 0);
    tokenExp = exp > 1e12 ? exp : exp * 1000;
    return token;
  })().finally(() => {
    inflight = null;
  });
  return inflight;
}

async function getJson(url: string): Promise<Upstream> {
  const auth = await ensureToken();
  const response = await fetch(url, {
    headers: { ...SITE_HEADERS, Authorization: `Bearer ${auth}` },
    signal: AbortSignal.timeout(25_000),
  });
  return readJson(response);
}

function cleanKey(value: string | undefined): string {
  const key = (value ?? "").trim();
  if (!key) return PUBLIC_KEY;
  if (!/^[A-Za-z0-9]{8,80}$/.test(key)) {
    throw new Error("API key should be 8–80 letters and numbers.");
  }
  return key;
}

function safeDownloadUrl(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:") return null;
  const host = parsed.hostname.toLowerCase();
  if (host !== "savenow.to" && !host.endsWith(".savenow.to")) return null;
  return parsed.toString();
}

function progressIdFrom(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" || parsed.hostname !== "p.savenow.to") return null;
    const id = parsed.searchParams.get("id") ?? "";
    if (!/^[A-Za-z0-9_-]{6,80}$/.test(id)) return null;
    return id;
  } catch {
    return null;
  }
}

function snapshot(body: Upstream, fallbackId: string | null): DownloadSnapshot {
  const downloadUrl = safeDownloadUrl(body.download_url);
  const progressId = progressIdFrom(body.progress_url) ?? fallbackId;
  const progress = Number(body.progress ?? 0);
  const title = body.title || body.info?.title || null;
  const thumbnail = body.thumbnail_url || body.info?.image || null;
  const formatLabel = body.full_format || body.format || null;
  const text = body.text || null;

  if (downloadUrl) {
    return {
      status: "ready",
      title,
      thumbnail,
      formatLabel,
      text: text || "Finished",
      progress: 1000,
      downloadUrl,
      progressId,
    };
  }

  if (Number.isFinite(progress) && progress >= 1000) {
    return {
      status: "failed",
      title,
      thumbnail,
      formatLabel,
      text: text || "The file finished processing but no link came back.",
      progress,
      downloadUrl: null,
      progressId,
    };
  }

  if (!progressId && !downloadUrl) {
    return {
      status: "failed",
      title,
      thumbnail,
      formatLabel,
      text: text || "The service did not start a download.",
      progress: Number.isFinite(progress) ? progress : 0,
      downloadUrl: null,
      progressId: null,
    };
  }

  return {
    status: "working",
    title,
    thumbnail,
    formatLabel,
    text: text || "Preparing",
    progress: Number.isFinite(progress) ? progress : 0,
    downloadUrl: null,
    progressId,
  };
}

export async function beginDownload(input: DownloadRequest): Promise<DownloadSnapshot> {
  const link = parseYoutubeUrl(input.url);
  if (!link) throw new Error("Paste a YouTube link — watch, shorts, or youtu.be.");
  if (!FORMAT_IDS.has(input.format)) throw new Error("Pick a format from the list.");
  const key = cleanKey(input.apiKey);
  const params = new URLSearchParams({
    url: link.url,
    format: input.format,
    apikey: key,
  });
  if (input.format === "mp3" && input.audioQuality) {
    params.set("audio_quality", String(input.audioQuality));
  }
  if (input.extended) params.set("allow_extended_duration", "1");
  const body = await getJson(`${HOST}/api/v2/download?${params.toString()}`);
  return snapshot(body, null);
}

export async function continueDownload(progressId: string): Promise<DownloadSnapshot> {
  if (!/^[A-Za-z0-9_-]{6,80}$/.test(progressId)) {
    throw new Error("That download job is not valid.");
  }
  const body = await getJson(`${HOST}/api/progress?id=${encodeURIComponent(progressId)}`);
  return snapshot(body, progressId);
}
