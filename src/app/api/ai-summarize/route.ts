import { NextResponse } from "next/server";
import { generateSummary } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { text, type = "general" } = await req.json();
    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }
    const summary = await generateSummary(text, type);
    return NextResponse.json({ summary });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Summarization failed" }, { status: 500 });
  }
}
