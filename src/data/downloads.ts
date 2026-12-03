import type { Download } from "@/types/download";
// SAMPLE DATA ONLY (titles start with "Sample:"). Set coverImage/screenshots to image URLs, downloadUrl to an authorized https URL,
// and trending:true to show an item in Trending (order here = order shown). Never add pirated or unauthorized links.
type Seed = Pick<Download, "id" | "slug" | "title" | "type" | "category"> & Partial<Download>;
const d = (x: Seed): Download => ({
  description: "This is a clearly marked sample entry used to test the layout. Replace it with a real description when you add an authorized listing. NEXDROP does not host files; the download button opens the publisher's own page.",
  shortDescription: "Sample listing for layout testing.", version: "1.0.0", fileSize: "1.2 GB",
  developer: "Sample Studio", platforms: ["Windows"], coverImage: "", screenshots: ["", "", ""],
  downloadUrl: null, trending: false, sourceName: "Sample data", featured: false, updatedAt: "2026-11-20", ...x,
});
export const downloads: Download[] = [
  d({ id: "1", trending: true, slug: "sample-neon-drift", title: "Sample: Neon Drift", type: "Game", category: "Racing", featured: true, platforms: ["Windows", "Linux"], updatedAt: "2026-11-28" }),
  d({ id: "2", trending: true, slug: "sample-iron-vanguard", title: "Sample: Iron Vanguard", type: "Game", category: "Action", featured: true, fileSize: "24 GB", version: "2.4.1", updatedAt: "2026-11-25" }),
  d({ id: "3", slug: "sample-lost-isles", title: "Sample: Lost Isles", type: "Game", category: "Adventure", featured: true, platforms: ["Windows", "macOS"], updatedAt: "2026-11-10" }),
  d({ id: "4", slug: "sample-grid-tactics", title: "Sample: Grid Tactics", type: "Game", category: "Strategy", fileSize: "640 MB", updatedAt: "2026-10-30" }),
  d({ id: "5", trending: true, slug: "sample-pixel-forge", title: "Sample: Pixel Forge", type: "Software", category: "Multimedia", featured: true, fileSize: "180 MB", version: "5.2.0", platforms: ["Windows", "macOS", "Linux"], updatedAt: "2026-11-29" }),
  d({ id: "6", trending: true, slug: "sample-quick-zip", title: "Sample: Quick Zip", type: "Software", category: "Utilities", fileSize: "12 MB", version: "3.1.0", platforms: ["Windows", "Linux"], updatedAt: "2026-11-18" }),
  d({ id: "7", slug: "sample-task-lane", title: "Sample: Task Lane", type: "Software", category: "Productivity", fileSize: "95 MB", version: "1.8.3", platforms: ["Windows", "macOS"], updatedAt: "2026-11-02" }),
  d({ id: "8", slug: "sample-wave-studio", title: "Sample: Wave Studio", type: "Software", category: "Multimedia", fileSize: "310 MB", version: "0.9.0", platforms: ["Windows"], updatedAt: "2026-10-12" }),
];
