import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { a as parseYoutubeUrl, r as FORMAT_IDS, t as AUDIO_BITRATES } from "./youtube-Dmc1RpS4.mjs";
import { createHash } from "node:crypto";
// node_modules/.nitro/vite/services/ssr/assets/download.functions-34F6jpRR.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var HOST = "https://p.savenow.to";
var PUBLIC_KEY = "dfcb6d76f2f6a9894gjkege8a4ab232222";
/**
* The public client key is accepted only when the call looks like SaveNow's own page
* (origin, referrer, and client hints). Those headers stay on the server.
*/
var SITE_HEADERS = {
	"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
	Accept: "application/json, text/plain, */*",
	"Accept-Language": "en-US,en;q=0.9",
	Origin: "https://savenow.to",
	Referer: "https://savenow.to/en/",
	"sec-ch-ua": "\"Google Chrome\";v=\"131\", \"Chromium\";v=\"131\", \"Not_A Brand\";v=\"24\"",
	"sec-ch-ua-mobile": "?0",
	"sec-ch-ua-platform": "\"Windows\"",
	"sec-fetch-dest": "empty",
	"sec-fetch-mode": "cors",
	"sec-fetch-site": "same-site"
};
var token = null;
var tokenExp = 0;
var inflight = null;
function sha256Hex(value) {
	return createHash("sha256").update(value).digest("hex");
}
async function readJson(response) {
	const text = await response.text();
	let body = {};
	try {
		body = JSON.parse(text);
	} catch {
		throw new Error(response.ok ? "The download service returned something that was not JSON." : `The download service failed (${response.status}).`);
	}
	if (!response.ok || body.success === false) {
		const raw = body.message || (typeof body.error === "string" ? body.error : body.error?.message) || body.text || `The download service failed (${response.status}).`;
		throw new Error(String(raw).slice(0, 220));
	}
	return body;
}
async function ensureToken() {
	if (token && tokenExp - 3e4 > Date.now()) return token;
	if (inflight) return inflight;
	inflight = (async () => {
		const challengeRes = await fetch(`${HOST}/api/pow/challenge`, {
			headers: SITE_HEADERS,
			signal: AbortSignal.timeout(2e4)
		});
		const challenge = await challengeRes.json();
		if (!challengeRes.ok || !challenge.salt || !challenge.signature) throw new Error("Could not start the download gate. Try again.");
		const difficulty = Number(challenge.difficulty || 0);
		if (difficulty < 0 || difficulty > 6) throw new Error("The download gate asked for an unexpected proof.");
		const prefix = "0".repeat(difficulty);
		let nonce = 0;
		while (!sha256Hex(`${challenge.salt}:${nonce}`).startsWith(prefix)) {
			nonce += 1;
			if (nonce > 2e6) throw new Error("The download gate took too long. Try again.");
		}
		const verified = await (await fetch(`${HOST}/api/pow/verify`, {
			method: "POST",
			headers: {
				...SITE_HEADERS,
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				salt: challenge.salt,
				difficulty: challenge.difficulty,
				expires_at: challenge.expires_at,
				signature: challenge.signature,
				nonce
			}),
			signal: AbortSignal.timeout(2e4)
		})).json();
		if (!verified.success || !verified.token) throw new Error("The download gate rejected the proof. Try again.");
		token = verified.token;
		const exp = Number(verified.expires_at || 0);
		tokenExp = exp > 1e12 ? exp : exp * 1e3;
		return token;
	})().finally(() => {
		inflight = null;
	});
	return inflight;
}
async function getJson(url) {
	const auth = await ensureToken();
	return readJson(await fetch(url, {
		headers: {
			...SITE_HEADERS,
			Authorization: `Bearer ${auth}`
		},
		signal: AbortSignal.timeout(25e3)
	}));
}
function cleanKey(value) {
	const key = (value ?? "").trim();
	if (!key) return PUBLIC_KEY;
	if (!/^[A-Za-z0-9]{8,80}$/.test(key)) throw new Error("API key should be 8–80 letters and numbers.");
	return key;
}
function safeDownloadUrl(raw) {
	if (typeof raw !== "string" || !raw.trim()) return null;
	let parsed;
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
function progressIdFrom(raw) {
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
function snapshot(body, fallbackId) {
	const downloadUrl = safeDownloadUrl(body.download_url);
	const progressId = progressIdFrom(body.progress_url) ?? fallbackId;
	const progress = Number(body.progress ?? 0);
	const title = body.title || body.info?.title || null;
	const thumbnail = body.thumbnail_url || body.info?.image || null;
	const formatLabel = body.full_format || body.format || null;
	const text = body.text || null;
	if (downloadUrl) return {
		status: "ready",
		title,
		thumbnail,
		formatLabel,
		text: text || "Finished",
		progress: 1e3,
		downloadUrl,
		progressId
	};
	if (Number.isFinite(progress) && progress >= 1e3) return {
		status: "failed",
		title,
		thumbnail,
		formatLabel,
		text: text || "The file finished processing but no link came back.",
		progress,
		downloadUrl: null,
		progressId
	};
	if (!progressId && !downloadUrl) return {
		status: "failed",
		title,
		thumbnail,
		formatLabel,
		text: text || "The service did not start a download.",
		progress: Number.isFinite(progress) ? progress : 0,
		downloadUrl: null,
		progressId: null
	};
	return {
		status: "working",
		title,
		thumbnail,
		formatLabel,
		text: text || "Preparing",
		progress: Number.isFinite(progress) ? progress : 0,
		downloadUrl: null,
		progressId
	};
}
async function beginDownload(input) {
	const link = parseYoutubeUrl(input.url);
	if (!link) throw new Error("Paste a YouTube link — watch, shorts, or youtu.be.");
	if (!FORMAT_IDS.has(input.format)) throw new Error("Pick a format from the list.");
	const key = cleanKey(input.apiKey);
	const params = new URLSearchParams({
		url: link.url,
		format: input.format,
		apikey: key
	});
	if (input.format === "mp3" && input.audioQuality) params.set("audio_quality", String(input.audioQuality));
	if (input.extended) params.set("allow_extended_duration", "1");
	return snapshot(await getJson(`${HOST}/api/v2/download?${params.toString()}`), null);
}
async function continueDownload(progressId) {
	if (!/^[A-Za-z0-9_-]{6,80}$/.test(progressId)) throw new Error("That download job is not valid.");
	return snapshot(await getJson(`${HOST}/api/progress?id=${encodeURIComponent(progressId)}`), progressId);
}
function asRecord(data) {
	if (!data || typeof data !== "object") throw new Error("Missing request.");
	return data;
}
function readRequest(data) {
	const body = asRecord(data);
	const url = typeof body.url === "string" ? body.url : "";
	const format = typeof body.format === "string" ? body.format : "";
	if (!FORMAT_IDS.has(format)) throw new Error("Pick a format from the list.");
	let audioQuality;
	if (body.audioQuality != null && body.audioQuality !== "") {
		const n = Number(body.audioQuality);
		if (!AUDIO_BITRATES.includes(n)) throw new Error("Pick a bitrate of 128, 192, 256, or 320.");
		audioQuality = n;
	}
	const apiKey = typeof body.apiKey === "string" ? body.apiKey : void 0;
	return {
		url,
		format,
		audioQuality,
		extended: body.extended === true,
		apiKey
	};
}
var startDownload_createServerFn_handler = createServerRpc({
	id: "1109635390a1e0e3e4e85b61e7ab2b501b1566f8e33f2dace230891881cdd6b7",
	name: "startDownload",
	filename: "src/lib/download.functions.ts"
}, (opts) => startDownload.__executeServer(opts));
var startDownload = createServerFn({ method: "POST" }).validator(readRequest).handler(startDownload_createServerFn_handler, async ({ data }) => beginDownload(data));
var pollDownload_createServerFn_handler = createServerRpc({
	id: "558c735bb734f92b29e500977bca1e4ab748260667686f1d446907f925a7d43a",
	name: "pollDownload",
	filename: "src/lib/download.functions.ts"
}, (opts) => pollDownload.__executeServer(opts));
var pollDownload = createServerFn({ method: "POST" }).validator((data) => {
	const body = asRecord(data);
	const progressId = typeof body.progressId === "string" ? body.progressId : "";
	if (!/^[A-Za-z0-9_-]{6,80}$/.test(progressId)) throw new Error("That download job is not valid.");
	return { progressId };
}).handler(pollDownload_createServerFn_handler, async ({ data }) => continueDownload(data.progressId));
export { pollDownload_createServerFn_handler, startDownload_createServerFn_handler };
