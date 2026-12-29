// node_modules/.nitro/vite/services/ssr/assets/youtube-Dmc1RpS4.js
var FORMATS = [
	{
		id: "mp3",
		label: "MP3",
		detail: "320 kbps",
		kind: "audio",
		group: "audio"
	},
	{
		id: "m4a",
		label: "M4A",
		detail: "AAC",
		kind: "audio",
		group: "audio"
	},
	{
		id: "aac",
		label: "AAC",
		detail: "ADTS",
		kind: "audio",
		group: "audio"
	},
	{
		id: "flac",
		label: "FLAC",
		detail: "Lossless",
		kind: "audio",
		group: "audio"
	},
	{
		id: "opus",
		label: "Opus",
		detail: "Audio",
		kind: "audio",
		group: "audio"
	},
	{
		id: "ogg",
		label: "OGG",
		detail: "Vorbis",
		kind: "audio",
		group: "audio"
	},
	{
		id: "wav",
		label: "WAV",
		detail: "PCM",
		kind: "audio",
		group: "audio"
	},
	{
		id: "webm",
		label: "WebM",
		detail: "Opus",
		kind: "audio",
		group: "audio"
	},
	{
		id: "144",
		label: "144p",
		detail: "MP4",
		kind: "video",
		group: "mp4"
	},
	{
		id: "240",
		label: "240p",
		detail: "MP4",
		kind: "video",
		group: "mp4"
	},
	{
		id: "360",
		label: "360p",
		detail: "MP4",
		kind: "video",
		group: "mp4"
	},
	{
		id: "480",
		label: "480p",
		detail: "MP4",
		kind: "video",
		group: "mp4"
	},
	{
		id: "720",
		label: "720p",
		detail: "MP4",
		kind: "video",
		group: "mp4"
	},
	{
		id: "1080",
		label: "1080p",
		detail: "MP4",
		kind: "video",
		group: "mp4"
	},
	{
		id: "1440",
		label: "1440p",
		detail: "MP4",
		kind: "video",
		group: "mp4"
	},
	{
		id: "mp44k",
		label: "4K",
		detail: "MP4",
		kind: "video",
		group: "mp4"
	},
	{
		id: "mp48k",
		label: "8K",
		detail: "MP4",
		kind: "video",
		group: "mp4"
	},
	{
		id: "MOV360",
		label: "360p",
		detail: "MOV",
		kind: "video",
		group: "mov"
	},
	{
		id: "MOV480",
		label: "480p",
		detail: "MOV",
		kind: "video",
		group: "mov"
	},
	{
		id: "MOV720",
		label: "720p",
		detail: "MOV",
		kind: "video",
		group: "mov"
	},
	{
		id: "MOV1080",
		label: "1080p",
		detail: "MOV",
		kind: "video",
		group: "mov"
	},
	{
		id: "MOV1440",
		label: "1440p",
		detail: "MOV",
		kind: "video",
		group: "mov"
	},
	{
		id: "4k",
		label: "4K",
		detail: "WebM",
		kind: "video",
		group: "webm"
	},
	{
		id: "8k",
		label: "8K",
		detail: "WebM",
		kind: "video",
		group: "webm"
	}
];
var FORMAT_IDS = new Set(FORMATS.map((item) => item.id));
var AUDIO_BITRATES = [
	128,
	192,
	256,
	320
];
function formatById(id) {
	return FORMATS.find((item) => item.id === id) ?? null;
}
var HOSTS = /* @__PURE__ */ new Set([
	"youtube.com",
	"www.youtube.com",
	"m.youtube.com",
	"music.youtube.com",
	"youtube-nocookie.com",
	"www.youtube-nocookie.com",
	"youtu.be",
	"www.youtu.be"
]);
function parseYoutubeUrl(raw) {
	const trimmed = raw.trim();
	if (!trimmed || trimmed.length > 500) return null;
	const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
	let parsed;
	try {
		parsed = new URL(withProto);
	} catch {
		return null;
	}
	if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
	const host = parsed.hostname.toLowerCase();
	if (!HOSTS.has(host)) return null;
	let id = "";
	if (host === "youtu.be" || host === "www.youtu.be") id = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
	else if (parsed.pathname === "/watch") id = parsed.searchParams.get("v") ?? "";
	else {
		const match = parsed.pathname.match(/^\/(shorts|embed|live|v)\/([^/?#]+)/);
		if (match) id = match[2] ?? "";
	}
	if (!/^[\w-]{6,20}$/.test(id)) return null;
	parsed.protocol = "https:";
	parsed.hash = "";
	return {
		url: parsed.toString(),
		id
	};
}
export { parseYoutubeUrl as a, formatById as i, FORMATS as n, FORMAT_IDS as r, AUDIO_BITRATES as t };
