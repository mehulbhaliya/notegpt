import { NextResponse } from "next/server";
import { getYouTubeTranscript, extractVideoId } from "@/lib/transcript";

export async function POST(req: Request) {
  try {
    const { urls } = await req.json();
    if (!urls || !Array.isArray(urls) || urls.length === 0) {
      return NextResponse.json({ error: "Array of URLs is required" }, { status: 400 });
    }
    if (urls.length > 20) {
      return NextResponse.json({ error: "Maximum 20 URLs at a time" }, { status: 400 });
    }
    const results: { url: string; videoId: string | null; transcript: string | null; error?: string }[] = [];
    for (const url of urls) {
      try {
        const videoId = extractVideoId(url);
        if (!videoId) {
          results.push({ url, videoId: null, transcript: null, error: "Invalid YouTube URL" });
          continue;
        }
        const transcript = await getYouTubeTranscript(videoId);
        results.push({ url, videoId, transcript });
      } catch (error: any) {
        results.push({ url, videoId: null, transcript: null, error: error.message || "Failed" });
      }
    }
    return NextResponse.json({ results, total: urls.length, successful: results.filter(r => r.transcript).length, failed: results.filter(r => !r.transcript).length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Bulk transcript failed" }, { status: 500 });
  }
}
