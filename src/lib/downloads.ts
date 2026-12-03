import { downloads } from "@/data/downloads";
import type { Download, DownloadType } from "@/types/download";
export const getAll = () => downloads;
export const getBySlug = (s: string) => downloads.find((x) => x.slug === s);
export const getByType = (t: DownloadType) => downloads.filter((x) => x.type === t);
export const getFeatured = () => downloads.filter((x) => x.featured);
export const getLatest = (n = 4) => [...downloads].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, n);
export const getTrending = (n = 6) => downloads.filter((x) => x.trending).slice(0, n); // manual: set `trending: true` in data
export const isSafeUrl = (u: string | null): u is string => { try { return !!u && new URL(u).protocol === "https:"; } catch { return false; } };
export const gradient = (d: Download) => { const h = (Number(d.id) * 47 + 250) % 360; return `linear-gradient(135deg,hsl(${h} 70% 38%),hsl(${(h + 70) % 360} 80% 16%))`; };
export const categories = { Game: ["Action", "Adventure", "Racing", "Strategy"], Software: ["Utilities", "Multimedia", "Productivity"] };
export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
export const hostOf = (u: string) => new URL(u).hostname;
