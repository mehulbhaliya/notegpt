"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { HelpCircle, Sparkles } from "lucide-react";

interface MindmapNode { id: string; label: string; children?: MindmapNode[]; }

export default function MindmapsPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mindmap, setMindmap] = useState<{ title: string; nodes: MindmapNode[] } | null>(null);

  async function generateMindmap() {
    if (!input) return;
    setLoading(true); setMindmap(null);
    try {
      const res = await fetch("/api/mindmaps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      const data = await res.json();
      if (!res.ok) { toast("error", data.error || "Failed"); return; }
      setMindmap(data);
      toast("success", "Mind map generated!");
    } catch { toast("error", "Something went wrong"); }
    finally { setLoading(false); }
  }

  function renderNode(node: MindmapNode, depth = 0) {
    return (
      <div key={node.id} style={{ marginLeft: depth * 24 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--primary)]/5 border border-[var(--primary)]/20 text-sm mb-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: `hsl(${(depth * 60 + 200) % 360}, 70%, 60%)` }} />
          {node.label}
        </div>
        {node.children?.map((child) => renderNode(child, depth + 1))}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-bold">AI Mind Maps</h1><p className="text-[var(--muted-foreground)]">Visualize concepts with hierarchical mind maps</p></div>
      <Card className="mb-6">
        <div className="flex gap-3">
          <Input placeholder="Paste content to generate a mind map..." value={input} onChange={(e) => setInput(e.target.value)} />
          <Button variant="primary" onClick={generateMindmap} disabled={loading || !input}>
            {loading ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" /> : <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" />Generate</span>}
          </Button>
        </div>
      </Card>
      {mindmap && <Card><h3 className="font-semibold mb-4">{mindmap.title}</h3><div className="space-y-1">{mindmap.nodes.map((node) => renderNode(node))}</div></Card>}
      {!mindmap && !loading && (
        <Card className="text-center py-12 border-dashed">
          <HelpCircle className="w-12 h-12 text-[var(--muted-foreground)] mx-auto mb-4" />
          <h3 className="font-semibold mb-2">No mind maps yet</h3>
          <p className="text-sm text-[var(--muted-foreground)]">Paste content above to generate a mind map</p>
        </Card>
      )}
    </div>
  );
}
