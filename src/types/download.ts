export type DownloadType = "Game" | "Software";
export type ListingStatus = "published" | "draft" | "archived";

export interface RequirementSpec {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
  notes?: string;
}

export interface SystemRequirements {
  minimum: RequirementSpec;
  recommended?: RequirementSpec;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  highlights: string[];
}

export interface Download {
  id: string;
  slug: string;
  title: string;
  type: DownloadType;
  category: string;
  categorySlug: string;
  tags: string[];
  license: string;
  description: string;
  shortDescription: string;
  version: string;
  fileSize: string;
  developer: string;
  publisher: string;
  platforms: string[];
  releaseYear: number;
  releaseDate: string;
  updatedAt: string;
  coverImage: string;
  screenshots: string[];
  downloadUrl: string | null;
  sourceName: string;
  featured: boolean;
  trending: boolean;
  popular: boolean;
  status: ListingStatus;
  requirements: SystemRequirements;
  changelog: ChangelogEntry[];
  collectionSlugs: string[];
}

export interface CategoryInfo {
  slug: string;
  name: string;
  type: DownloadType;
  description: string;
}

export interface CuratedCollection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  accentHue: "violet" | "blue" | "slate";
  coverImage: string;
  itemSlugs: string[];
}

export interface SearchSuggestion {
  kind: "download" | "category" | "collection";
  title: string;
  subtitle: string;
  href: string;
  type?: DownloadType;
}
