"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { ListVideo, FileText, Copy, Download, Check, CheckCircle, XCircle, Loader2 } from "lucide-react";

interface Result { url: string; videoId: string | null; transcript: string | null; error?: string; }

export default function BulkTranscriptPage() {
  const [urls, setUrls] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const urlList = urls.split("\n").map(u => u.trim()).filter(u => u.length > 0);
    if (urlList.length === 0) { toast("error", "Paste at least one URL"); return; }
    if (urlList.length > 20) { toast("error", "Maximum 20 URLs"); return; }
    setLoading(true); setResults([]);
    try {
      const res = await fetch("/api/bulk-transcript", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urls: urlList }),
      });
      const data = await res.json();
      if (!res.ok) { toast("error", data.error || "Failed"); return; }
      setResults(data.results);
      toast("success", `${data.successful} transcripts extracted!`);
    } catch { toast("error", "Something went wrong"); }
    finally { setLoading(false); }
  }

  function getAllText() {
    return results.filter(r => r.transcript).map(r => `--- ${r.url} ---\n${r.transcript}\n`).join("\n\n");
  }

  function handleCopy() {
    const text = getAllText();
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast("success", "Copied!");
  }

  function handleDownload() {
    const text = getAllText();
    if (!text) return;
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "transcripts.txt";
    a.click();
  }

  const successCount = results.filter(r => r.transcript).length;

  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-bold">Bulk YouTube Transcript</h1><p className="text-[var(--muted-foreground)]">Extract transcripts from multiple YouTube videos at once (max 20)</p></div>
      <Card className="mb-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            className="w-full min-h-[200px] rounded-xl border border-[var(--border)] bg-transparent p-4 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)] resize-y font-mono"
            placeholder={`Paste YouTube URLs, one per line:\nhttps://youtube.com/watch?v=...`}
            value={urls}
            onChange={(e) => setUrls(e.target.value)}
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-[var(--muted-foreground)]">{urls.split("\n").filter(u => u.trim()).length} URLs</span>
            <Button type="submit" variant="primary" disabled={loading || !urls.trim()}>
              {loading ? <span className="flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" />Extracting...</span> : <span className="flex items-center gap-2"><FileText className="w-4 h-4" />Extract Transcripts</span>}
            </Button>
          </div>
        </form>
      </Card>
      {loading && <Card><div className="space-y-3"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></div></Card>}
      {results.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{successCount}/{results.length} successful</span>
              <div className="flex gap-1">{results.map((r, i) => <div key={i} className={`w-2 h-2 rounded-full ${r.transcript ? "bg-emerald-500" : "bg-red-500"}`} />)}</div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleCopy}>{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}</Button>
              <Button variant="ghost" size="sm" onClick={handleDownload}><Download className="w-4 h-4" /></Button>
            </div>
          </div>
          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            {results.map((r, i) => (
              <div key={i} className="p-3 rounded-xl border border-[var(--border)]">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {r.transcript ? <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> : <XCircle className="w-4 h-4 text-red-500 shrink-0" />}
                    <span className="text-xs truncate text-[var(--muted-foreground)]">{r.url}</span>
                  </div>
                </div>
                {r.transcript ? <p className="text-xs text-[var(--muted-foreground)] line-clamp-3">{r.transcript.slice(0, 300)}</p> : <p className="text-xs text-red-500">{r.error}</p>}
              </div>
            ))}
          </div>
        </Card>
      )}
      {results.length === 0 && !loading && (
        <Card className="text-center py-12 border-dashed">
          <ListVideo className="w-12 h-12 text-[var(--muted-foreground)] mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Bulk Transcript Extractor</h3>
          <p className="text-sm text-[var(--muted-foreground)]">Paste up to 20 YouTube URLs above</p>
        </Card>
      )}
    </div>
  );
}
