"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { FileText, Sparkles, Copy, Download, Check } from "lucide-react";

export default function AINotesPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/ai-summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, type: "notes" }),
      });
      const data = await res.json();
      if (!res.ok) { toast("error", data.error || "Failed"); return; }
      setResult(data.summary);
      toast("success", "Notes generated!");
    } catch { toast("error", "Something went wrong"); }
    finally { setLoading(false); }
  }

  function handleCopy() {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast("success", "Copied!");
  }

  function handleDownload() {
    if (!result) return;
    const blob = new Blob([result], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "notes.md";
    a.click();
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">AI Notes Generator</h1>
        <p className="text-[var(--muted-foreground)]">Paste content to generate structured study notes</p>
      </div>
      <Card className="mb-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            className="w-full min-h-[200px] rounded-xl border border-[var(--border)] bg-transparent p-4 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)] resize-y"
            placeholder="Paste article, video transcript, or any content here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-[var(--muted-foreground)]">{input.length} characters</span>
            <Button type="submit" variant="primary" disabled={loading || !input}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Generating...
                </span>
              ) : (
                <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" />Generate Notes</span>
              )}
            </Button>
          </div>
        </form>
      </Card>
      {loading && (
        <Card><div className="space-y-3"><Skeleton className="h-4 w-1/2" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4" /></div></Card>
      )}
      {result && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-[var(--primary)]" /><h3 className="font-semibold">Generated Notes</h3></div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleCopy}>{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}</Button>
              <Button variant="ghost" size="sm" onClick={handleDownload}><Download className="w-4 h-4" /></Button>
            </div>
          </div>
          <div className="whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
        </Card>
      )}
    </div>
  );
}
