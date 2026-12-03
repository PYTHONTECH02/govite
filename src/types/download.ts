export type DownloadType = "Game" | "Software";
export interface Download {
  id: string; slug: string; title: string; type: DownloadType; category: string;
  description: string; shortDescription: string; version: string; fileSize: string;
  developer: string; platforms: string[]; coverImage: string; screenshots: string[];
  downloadUrl: string | null; trending: boolean; sourceName: string; featured: boolean; updatedAt: string;
}
