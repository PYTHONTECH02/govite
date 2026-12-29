import { r as __toESM } from "../_runtime.mjs";
import { d as require_jsx_runtime, f as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Copy, c as Check, i as Download, l as AudioLines, n as LoaderCircle, o as Clapperboard, r as Link2, s as CircleAlert } from "../_libs/lucide-react.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as parseYoutubeUrl, i as formatById, n as FORMATS, r as FORMAT_IDS, t as AUDIO_BITRATES } from "./youtube-Dmc1RpS4.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-ibX47CfS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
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
var startDownload = createServerFn({ method: "POST" }).validator(readRequest).handler(createSsrRpc("1109635390a1e0e3e4e85b61e7ab2b501b1566f8e33f2dace230891881cdd6b7"));
var pollDownload = createServerFn({ method: "POST" }).validator((data) => {
	const body = asRecord(data);
	const progressId = typeof body.progressId === "string" ? body.progressId : "";
	if (!/^[A-Za-z0-9_-]{6,80}$/.test(progressId)) throw new Error("That download job is not valid.");
	return { progressId };
}).handler(createSsrRpc("558c735bb734f92b29e500977bca1e4ab748260667686f1d446907f925a7d43a"));
var HISTORY_KEY = "cinder.history";
var KEY_KEY = "cinder.apikey";
function loadHistory() {
	try {
		const raw = localStorage.getItem(HISTORY_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
	} catch {
		return [];
	}
}
function errorText(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return "The download did not start. Try again.";
}
function percentOf(progress, ready) {
	if (ready) return 100;
	if (!Number.isFinite(progress) || progress <= 0) return 8;
	if (progress >= 1e3) return 100;
	if (progress > 100) return Math.max(8, Math.min(96, Math.round(progress / 10)));
	return Math.max(8, Math.min(96, Math.round(progress)));
}
function Downloader() {
	const [rawUrl, setRawUrl] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("video");
	const [formatId, setFormatId] = (0, import_react.useState)("1080");
	const [bitrate, setBitrate] = (0, import_react.useState)(320);
	const [extended, setExtended] = (0, import_react.useState)(false);
	const [apiKey, setApiKey] = (0, import_react.useState)("");
	const [phase, setPhase] = (0, import_react.useState)("idle");
	const [job, setJob] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [history, setHistory] = (0, import_react.useState)([]);
	const runId = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		setHistory(loadHistory());
		try {
			setApiKey(localStorage.getItem(KEY_KEY) ?? "");
		} catch {}
	}, []);
	const link = (0, import_react.useMemo)(() => parseYoutubeUrl(rawUrl), [rawUrl]);
	const selected = formatById(formatId) ?? FORMATS[13];
	const visible = FORMATS.filter((item) => item.kind === kind);
	function chooseKind(next) {
		setKind(next);
		if (next === "audio") setFormatId("mp3");
		else if (formatById(formatId)?.kind !== "video") setFormatId("1080");
	}
	function remember(item) {
		const next = [item, ...history.filter((row) => row.downloadUrl !== item.downloadUrl)].slice(0, 6);
		setHistory(next);
		try {
			localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
		} catch {}
	}
	async function onSubmit(event) {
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
			downloadUrl: null
		});
		try {
			localStorage.setItem(KEY_KEY, apiKey.trim());
		} catch {}
		try {
			let snap = await startDownload({ data: {
				url: link.url,
				format: selected.id,
				audioQuality: selected.id === "mp3" ? bitrate : void 0,
				extended,
				apiKey: apiKey.trim() || void 0
			} });
			if (runId.current !== id) return;
			let spins = 0;
			while (snap.status === "working" && snap.progressId && spins < 90) {
				setJob({
					title: snap.title,
					thumbnail: snap.thumbnail,
					formatLabel: snap.formatLabel,
					text: snap.text,
					progress: snap.progress,
					downloadUrl: null
				});
				await new Promise((resolve) => setTimeout(resolve, 2e3));
				if (runId.current !== id) return;
				snap = await pollDownload({ data: { progressId: snap.progressId } });
				spins += 1;
			}
			if (runId.current !== id) return;
			if (snap.status !== "ready" || !snap.downloadUrl) {
				setPhase("error");
				setError(snap.status === "working" ? "Still preparing after a few minutes. Try again, or pick another quality." : snap.text || "No download link came back. Try another quality.");
				setJob({
					title: snap.title,
					thumbnail: snap.thumbnail,
					formatLabel: snap.formatLabel,
					text: snap.text,
					progress: snap.progress,
					downloadUrl: null
				});
				return;
			}
			setPhase("ready");
			setJob({
				title: snap.title,
				thumbnail: snap.thumbnail,
				formatLabel: snap.formatLabel,
				text: "Ready to save",
				progress: 1e3,
				downloadUrl: snap.downloadUrl
			});
			remember({
				id: `${Date.now()}`,
				youtubeUrl: link.url,
				title: snap.title || "YouTube video",
				formatLabel: snap.formatLabel || selected.label,
				downloadUrl: snap.downloadUrl,
				at: Date.now()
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
		setJob((current) => current ? {
			...current,
			text: "Cancelled"
		} : current);
	}
	async function copyLink(url) {
		try {
			await navigator.clipboard.writeText(url);
			setCopied(true);
		} catch {
			setCopied(false);
		}
	}
	const pct = percentOf(job?.progress ?? 0, phase === "ready");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-2xl items-center justify-between px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-9 place-items-center rounded-md bg-ember text-ember-fg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clapperboard, {
							className: "size-4",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg leading-none",
						children: "Cinder"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "YouTube, any rung"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Personal copies"
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-2xl px-5 py-8 sm:py-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium tracking-widest text-muted uppercase",
					children: [FORMATS.length, " published qualities"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-3 font-display text-4xl leading-tight text-fg sm:text-6xl",
					children: ["Pull the picture.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-muted",
						children: "Or just the sound."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-base leading-relaxed text-muted",
					children: "Paste a link. Pick audio or a picture size from 144p through 8K. If the source doesn’t have that rung, the service sends the best one it actually got."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit,
					className: "mt-8 rounded-xl border border-line bg-surface p-4 sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "video-url",
							className: "text-sm font-medium text-fg",
							children: "YouTube link"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex items-center gap-2 rounded-lg border border-line bg-bg px-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, {
								className: "size-4 shrink-0 text-muted",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "video-url",
								name: "url",
								value: rawUrl,
								onChange: (event) => setRawUrl(event.target.value),
								placeholder: "https://www.youtube.com/watch?v=…",
								autoCapitalize: "off",
								autoCorrect: "off",
								spellCheck: false,
								className: "h-12 w-full bg-transparent text-base text-fg outline-none placeholder:text-muted"
							})]
						}),
						rawUrl.trim() && !link ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-ember",
							children: "Use a youtube.com or youtu.be link."
						}) : null,
						link ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: `https://i.ytimg.com/vi/${link.id}/hqdefault.jpg`,
								alt: "",
								className: "h-16 w-28 rounded-md object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: "Recognized"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-medium",
										children: link.id
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted",
										children: [
											selected.label,
											" · ",
											selected.detail
										]
									})
								]
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 grid grid-cols-2 gap-2",
							role: "radiogroup",
							"aria-label": "Audio or picture",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindButton, {
								active: kind === "video",
								onClick: () => chooseKind("video"),
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clapperboard, {
									className: "size-4",
									"aria-hidden": "true"
								}),
								label: "Picture"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindButton, {
								active: kind === "audio",
								onClick: () => chooseKind("audio"),
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioLines, {
									className: "size-4",
									"aria-hidden": "true"
								}),
								label: "Audio"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormatGroups, {
							items: visible,
							selectedId: selected.id,
							onSelect: (id) => setFormatId(id)
						}),
						selected.id === "mp3" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-sm text-muted",
								children: "MP3 bitrate request"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								children: AUDIO_BITRATES.map((rate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": bitrate === rate,
									onClick: () => setBitrate(rate),
									className: bitrate === rate ? "h-11 rounded-md bg-ember px-3 text-sm font-medium text-ember-fg" : "h-11 rounded-md bg-surface-2 px-3 text-sm font-medium text-fg",
									children: [rate, " kbps"]
								}, rate))
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-4 flex items-start gap-3 text-sm text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: extended,
								onChange: (event) => setExtended(event.target.checked),
								className: "mt-1 size-4 accent-ember"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Allow long videos", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-muted",
								children: "Past the usual length cap, when the service permits it. 4K and 8K stay shorter."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "mt-4 rounded-lg border border-line px-3 py-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "text-sm text-muted",
									children: "Use your own API key"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: "Leave this empty to use the built-in public client. A key from the download service overrides it and stays on this device."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: apiKey,
									onChange: (event) => setApiKey(event.target.value),
									autoComplete: "off",
									spellCheck: false,
									placeholder: "Optional key",
									className: "mt-2 h-11 w-full rounded-md border border-line bg-bg px-3 text-sm text-fg outline-none"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-col gap-2 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: phase === "working",
								className: "inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-ember px-4 text-base font-semibold text-ember-fg disabled:opacity-60",
								children: [phase === "working" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "size-4 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": "true"
								}), phase === "working" ? "Preparing" : "Prepare download"]
							}), phase === "working" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: cancel,
								className: "h-12 rounded-lg border border-line px-4 text-sm font-medium text-fg",
								children: "Cancel"
							}) : null]
						})
					]
				}),
				job && (phase === "working" || phase === "ready" || phase === "error") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-4 rounded-xl border border-line bg-surface p-4 sm:p-6",
					"aria-live": "polite",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-3",
							children: [job.thumbnail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: job.thumbnail,
								alt: "",
								className: "h-16 w-28 rounded-md object-cover"
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: job.formatLabel || selected.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "truncate font-display text-2xl leading-tight",
										children: job.title || (phase === "error" ? "Didn’t finish" : "Working")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: job.text
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 h-1.5 overflow-hidden rounded-full bg-surface-2",
							role: "progressbar",
							"aria-valuenow": pct,
							"aria-valuemin": 0,
							"aria-valuemax": 100,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-ember",
								style: { width: `${pct}%` }
							})
						}),
						phase === "ready" && job.downloadUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-col gap-2 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: job.downloadUrl,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-ember px-4 text-base font-semibold text-ember-fg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": "true"
								}), "Save file"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => copyLink(job.downloadUrl),
								className: "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-medium",
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "size-4",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									"aria-hidden": "true"
								}), copied ? "Copied" : "Copy link"]
							})]
						}) : null,
						phase === "error" && error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 flex items-start gap-2 text-sm text-ember",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
								className: "mt-0.5 size-4 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error })]
						}) : null
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "On this device"
					}), history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Finished files land here. Links expire, and they open on the conversion host — not on Cinder."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 divide-y divide-line rounded-xl border border-line",
						children: history.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3 px-3 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setRawUrl(item.youtubeUrl),
								className: "min-w-0 flex-1 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-sm font-medium",
									children: item.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-xs text-muted",
									children: item.formatLabel
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.downloadUrl,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex h-11 items-center rounded-md bg-surface-2 px-3 text-sm font-medium",
								children: "Save"
							})]
						}, item.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-10 text-sm leading-relaxed text-muted",
					children: "Cinder asks SaveNow’s public downloader for the file and never stores the video. Save only what you have the right to keep. Download links are temporary and served by that service."
				})
			]
		})]
	});
}
function KindButton({ active, onClick, icon, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		role: "radio",
		"aria-checked": active,
		onClick,
		className: active ? "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-ember text-sm font-semibold text-ember-fg" : "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-surface-2 text-sm font-semibold text-fg",
		children: [icon, label]
	});
}
function FormatGroups({ items, selectedId, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4 space-y-4",
		children: [
			["audio", "Audio"],
			["mp4", "MP4"],
			["mov", "MOV"],
			["webm", "WebM"]
		].map(([group, label]) => {
			const groupItems = items.filter((item) => item.group === group);
			if (groupItems.length === 0) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
				className: "text-xs font-medium tracking-widest text-muted uppercase",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				role: "radiogroup",
				"aria-label": label,
				children: groupItems.map((item) => {
					const active = item.id === selectedId;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "radio",
						"aria-checked": active,
						onClick: () => onSelect(item.id),
						className: active ? "h-11 rounded-md bg-fg px-3 text-sm font-medium text-bg" : "h-11 rounded-md bg-surface-2 px-3 text-sm font-medium text-fg",
						children: [item.label, item.group === "audio" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: active ? "ml-1 opacity-70" : "ml-1 text-muted",
							children: item.detail
						}) : null]
					}, item.id);
				})
			})] }, group);
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Downloader, {});
}
export { Home as component };
