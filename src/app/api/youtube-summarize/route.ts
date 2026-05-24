import { NextResponse } from "next/server";
import { getYouTubeTranscript, extractVideoId } from "@/lib/transcript";
import { generateSummary } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { url } = await req.json();
    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }
    const videoId = extractVideoId(url);
    if (!videoId) {
      return NextResponse.json({ error: "Invalid YouTube URL" }, { status: 400 });
    }
    const transcript = await getYouTubeTranscript(videoId);
    if (!transcript) {
      return NextResponse.json({ error: "No transcript available" }, { status: 400 });
    }
    const summary = await generateSummary(transcript, "youtube");
    return NextResponse.json({ summary, videoId, transcript: transcript.slice(0, 500) });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Summarization failed" }, { status: 500 });
  }
}
