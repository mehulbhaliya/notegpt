import { NextResponse } from "next/server";
import { chatCompletion } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { message, history = [] } = await req.json();
    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }
    const messages = [...history, { role: "user", content: message }];
    const response = await chatCompletion(messages);
    return NextResponse.json({ response });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Chat failed" }, { status: 500 });
  }
}
