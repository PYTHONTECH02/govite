export type MediaKind = "audio" | "video";
export type FormatGroup = "audio" | "mp4" | "mov" | "webm";

export type FormatOption = {
  id: string;
  label: string;
  detail: string;
  kind: MediaKind;
  group: FormatGroup;
};

export const FORMATS: FormatOption[] = [
  { id: "mp3", label: "MP3", detail: "320 kbps", kind: "audio", group: "audio" },
  { id: "m4a", label: "M4A", detail: "AAC", kind: "audio", group: "audio" },
  { id: "aac", label: "AAC", detail: "ADTS", kind: "audio", group: "audio" },
  { id: "flac", label: "FLAC", detail: "Lossless", kind: "audio", group: "audio" },
  { id: "opus", label: "Opus", detail: "Audio", kind: "audio", group: "audio" },
  { id: "ogg", label: "OGG", detail: "Vorbis", kind: "audio", group: "audio" },
  { id: "wav", label: "WAV", detail: "PCM", kind: "audio", group: "audio" },
  { id: "webm", label: "WebM", detail: "Opus", kind: "audio", group: "audio" },
  { id: "144", label: "144p", detail: "MP4", kind: "video", group: "mp4" },
  { id: "240", label: "240p", detail: "MP4", kind: "video", group: "mp4" },
  { id: "360", label: "360p", detail: "MP4", kind: "video", group: "mp4" },
  { id: "480", label: "480p", detail: "MP4", kind: "video", group: "mp4" },
  { id: "720", label: "720p", detail: "MP4", kind: "video", group: "mp4" },
  { id: "1080", label: "1080p", detail: "MP4", kind: "video", group: "mp4" },
  { id: "1440", label: "1440p", detail: "MP4", kind: "video", group: "mp4" },
  { id: "mp44k", label: "4K", detail: "MP4", kind: "video", group: "mp4" },
  { id: "mp48k", label: "8K", detail: "MP4", kind: "video", group: "mp4" },
  { id: "MOV360", label: "360p", detail: "MOV", kind: "video", group: "mov" },
  { id: "MOV480", label: "480p", detail: "MOV", kind: "video", group: "mov" },
  { id: "MOV720", label: "720p", detail: "MOV", kind: "video", group: "mov" },
  { id: "MOV1080", label: "1080p", detail: "MOV", kind: "video", group: "mov" },
  { id: "MOV1440", label: "1440p", detail: "MOV", kind: "video", group: "mov" },
  { id: "4k", label: "4K", detail: "WebM", kind: "video", group: "webm" },
  { id: "8k", label: "8K", detail: "WebM", kind: "video", group: "webm" },
];

export const FORMAT_IDS = new Set(FORMATS.map((item) => item.id));

export const AUDIO_BITRATES = [128, 192, 256, 320] as const;
export type AudioBitrate = (typeof AUDIO_BITRATES)[number];

export function formatById(id: string): FormatOption | null {
  return FORMATS.find((item) => item.id === id) ?? null;
}
