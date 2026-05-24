import { NextResponse } from "next/server";
import { generateMindmap } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();
    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }
    const mindmap = await generateMindmap(text);
    return NextResponse.json(mindmap);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
