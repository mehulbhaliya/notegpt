import { Innertube } from "youtubei.js";

export async function getYouTubeTranscript(videoId: string): Promise<string> {
  try {
    const youtube = await Innertube.create();
    const info = await youtube.getInfo(videoId);
    const transcriptData = await info.getTranscript();
    if (!transcriptData?.transcript?.content?.body?.initial_segments) {
      throw new Error("No transcript available");
    }
    const segments = transcriptData.transcript.content.body.initial_segments;
    return segments
      .map((s: any) => s.snippet?.text || "")
      .filter(Boolean)
      .join(" ");
  } catch (error) {
    throw new Error(`Failed to get transcript: ${error}`);
  }
}

export function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]+)/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]+)/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/,
    /(?:youtube\.com\/v\/)([a-zA-Z0-9_-]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export async function scrapeWebpage(url: string): Promise<string> {
  const response = await fetch(url);
  const html = await response.text();
  const { load } = await import("cheerio");
  const $ = load(html);
  $("script, style, nav, footer, header, iframe").remove();
  return $("body").text().replace(/\s+/g, " ").trim().slice(0, 15000);
}
