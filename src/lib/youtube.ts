const HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
  "youtu.be",
  "www.youtu.be",
]);

export type YoutubeLink = { url: string; id: string };

export function parseYoutubeUrl(raw: string): YoutubeLink | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500) return null;
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed: URL;
  try {
    parsed = new URL(withProto);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  const host = parsed.hostname.toLowerCase();
  if (!HOSTS.has(host)) return null;

  let id = "";
  if (host === "youtu.be" || host === "www.youtu.be") {
    id = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
  } else if (parsed.pathname === "/watch") {
    id = parsed.searchParams.get("v") ?? "";
  } else {
    const match = parsed.pathname.match(/^\/(shorts|embed|live|v)\/([^/?#]+)/);
    if (match) id = match[2] ?? "";
  }
  if (!/^[\w-]{6,20}$/.test(id)) return null;

  parsed.protocol = "https:";
  parsed.hash = "";
  return { url: parsed.toString(), id };
}
