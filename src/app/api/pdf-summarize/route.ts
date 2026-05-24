import { NextResponse } from "next/server";
import { generateSummary } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "File is required" }, { status: 400 });
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    let text = "";
    if (file.name.endsWith(".pdf")) {
      const pdfParse = await import("pdf-parse");
      const pdfData = await pdfParse.default(buffer);
      text = pdfData.text;
    } else if (file.name.endsWith(".txt")) {
      text = buffer.toString("utf-8");
    } else {
      return NextResponse.json({ error: "Unsupported file format. Use PDF or TXT." }, { status: 400 });
    }
    const summary = await generateSummary(text, "pdf");
    return NextResponse.json({ summary, filename: file.name });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Processing failed" }, { status: 500 });
  }
}
