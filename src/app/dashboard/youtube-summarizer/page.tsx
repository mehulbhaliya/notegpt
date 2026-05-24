"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { Video, Link as LinkIcon, Sparkles, Copy, Download, Check } from "lucide-react";

export default function YouTubeSummarizerPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ summary: string; videoId: string } | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/youtube-summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) { toast("error", data.error || "Failed"); return; }
      setResult(data);
      toast("success", "Summarized!");
    } catch { toast("error", "Something went wrong"); }
    finally { setLoading(false); }
  }

  function handleCopy() {
    if (!result) return;
    navigator.clipboard.writeText(result.summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast("success", "Copied!");
  }

  function handleDownload() {
    if (!result) return;
    const blob = new Blob([result.summary], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "summary.md";
    a.click();
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">YouTube Summarizer</h1>
        <p className="text-[var(--muted-foreground)]">Paste a YouTube URL to get an AI summary</p>
      </div>
      <Card className="mb-6">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="relative flex-1">
            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
            <Input className="pl-10" placeholder="Paste YouTube URL..." value={url} onChange={(e) => setUrl(e.target.value)} />
          </div>
          <Button type="submit" variant="primary" disabled={loading || !url}>
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                Summarizing...
              </span>
            ) : (
              <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" />Summarize</span>
            )}
          </Button>
        </form>
      </Card>
      {loading && (
        <Card><div className="space-y-3"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></div></Card>
      )}
      {result && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-[var(--primary)]" /><h3 className="font-semibold">AI Summary</h3></div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleCopy}>{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}</Button>
              <Button variant="ghost" size="sm" onClick={handleDownload}><Download className="w-4 h-4" /></Button>
            </div>
          </div>
          <div className="whitespace-pre-wrap text-sm leading-relaxed">{result.summary}</div>
        </Card>
      )}
    </div>
  );
}
