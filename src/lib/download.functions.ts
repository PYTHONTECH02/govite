import { createServerFn } from "@tanstack/react-start";
import { AUDIO_BITRATES, FORMAT_IDS, type AudioBitrate } from "@/lib/formats";
import { beginDownload, continueDownload, type DownloadRequest } from "@/lib/savenow.server";

function asRecord(data: unknown): Record<string, unknown> {
  if (!data || typeof data !== "object") throw new Error("Missing request.");
  return data as Record<string, unknown>;
}

function readRequest(data: unknown): DownloadRequest {
  const body = asRecord(data);
  const url = typeof body.url === "string" ? body.url : "";
  const format = typeof body.format === "string" ? body.format : "";
  if (!FORMAT_IDS.has(format)) throw new Error("Pick a format from the list.");
  let audioQuality: AudioBitrate | undefined;
  if (body.audioQuality != null && body.audioQuality !== "") {
    const n = Number(body.audioQuality);
    if (!AUDIO_BITRATES.includes(n as AudioBitrate)) {
      throw new Error("Pick a bitrate of 128, 192, 256, or 320.");
    }
    audioQuality = n as AudioBitrate;
  }
  const apiKey = typeof body.apiKey === "string" ? body.apiKey : undefined;
  return {
    url,
    format,
    audioQuality,
    extended: body.extended === true,
    apiKey,
  };
}

export const startDownload = createServerFn({ method: "POST" })
  .validator(readRequest)
  .handler(async ({ data }) => beginDownload(data));

export const pollDownload = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const body = asRecord(data);
    const progressId = typeof body.progressId === "string" ? body.progressId : "";
    if (!/^[A-Za-z0-9_-]{6,80}$/.test(progressId)) {
      throw new Error("That download job is not valid.");
    }
    return { progressId };
  })
  .handler(async ({ data }) => continueDownload(data.progressId));
