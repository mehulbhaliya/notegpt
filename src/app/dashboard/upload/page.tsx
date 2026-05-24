"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { Upload, FileText, Sparkles, Copy, Download, Check, X } from "lucide-react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ summary: string; filename: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setLoading(true); setResult(null);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/pdf-summarize", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) { toast("error", data.error || "Failed"); return; }
      setResult(data);
      toast("success", "File processed!");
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

  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-bold">Upload & Summarize</h1><p className="text-[var(--muted-foreground)]">Upload PDFs, text files for AI analysis</p></div>
      <Card className="mb-6">
        <form onSubmit={handleSubmit}>
          <div className="border-2 border-dashed border-[var(--border)] rounded-xl p-12 text-center cursor-pointer hover:border-[var(--primary)]/30 transition-colors" onClick={() => inputRef.current?.click()}>
            <input ref={inputRef} type="file" accept=".pdf,.txt" className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            {file ? (
              <div className="flex items-center justify-center gap-3">
                <FileText className="w-8 h-8 text-[var(--primary)]" />
                <div className="text-left"><p className="font-medium">{file.name}</p><p className="text-sm text-[var(--muted-foreground)]">{(file.size / 1024).toFixed(1)} KB</p></div>
                <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); }} className="p-1 rounded-full hover:bg-[var(--accent)]"><X className="w-4 h-4" /></button>
              </div>
            ) : (
              <div><Upload className="w-10 h-10 text-[var(--muted-foreground)] mx-auto mb-4" /><p className="font-medium mb-1">Drop a file or click to upload</p><p className="text-sm text-[var(--muted-foreground)]">Supports PDF and TXT files</p></div>
            )}
          </div>
          {file && <Button type="submit" variant="primary" className="w-full mt-4" disabled={loading}>
            {loading ? <span className="flex items-center gap-2"><div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />Processing...</span> : <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" />Summarize Document</span>}
          </Button>}
        </form>
      </Card>
      {loading && <Card><div className="space-y-3"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></div></Card>}
      {result && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-[var(--primary)]" /><h3 className="font-semibold">Summary of {result.filename}</h3></div>
            <Button variant="ghost" size="sm" onClick={handleCopy}>{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}</Button>
          </div>
          <div className="whitespace-pre-wrap text-sm leading-relaxed">{result.summary}</div>
        </Card>
      )}
    </div>
  );
}
