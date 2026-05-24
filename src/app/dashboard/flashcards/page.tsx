"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { Brain, Sparkles, ChevronLeft, ChevronRight, Shuffle } from "lucide-react";

export default function FlashcardsPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [cards, setCards] = useState<{ question: string; answer: string }[]>([]);
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);

  async function generateCards() {
    if (!input) return;
    setLoading(true);
    try {
      const res = await fetch("/api/flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      const data = await res.json();
      if (!res.ok) { toast("error", data.error || "Failed"); return; }
      setCards(data.cards);
      setCurrent(0);
      setFlipped(false);
      toast("success", `${data.cards.length} flashcards created!`);
    } catch { toast("error", "Something went wrong"); }
    finally { setLoading(false); }
  }

  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-bold">AI Flashcards</h1><p className="text-[var(--muted-foreground)]">Generate flashcards from any content</p></div>
      <Card className="mb-6">
        <div className="flex gap-3">
          <Input placeholder="Paste content to generate flashcards..." value={input} onChange={(e) => setInput(e.target.value)} />
          <Button variant="primary" onClick={generateCards} disabled={loading || !input}>
            {loading ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" /> : <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" />Generate</span>}
          </Button>
        </div>
      </Card>
      {cards.length > 0 && (
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-[var(--muted-foreground)]">Card {current + 1} of {cards.length}</p>
            <Button variant="ghost" size="sm" onClick={() => { setCards([...cards].sort(() => Math.random() - 0.5)); setCurrent(0); setFlipped(false); }}>
              <Shuffle className="w-4 h-4" />
            </Button>
          </div>
          <div className="cursor-pointer min-h-[250px]" onClick={() => setFlipped(!flipped)}>
            <div className="rounded-2xl border-2 border-[var(--border)] p-8 text-center min-h-[250px] flex flex-col items-center justify-center hover:border-[var(--primary)]/30 transition-all">
              {flipped ? (
                <div><p className="text-xs text-[var(--muted-foreground)] mb-2">Answer</p><p className="text-lg">{cards[current].answer}</p></div>
              ) : (
                <div><p className="text-xs text-[var(--muted-foreground)] mb-2">Question</p><p className="text-lg font-medium">{cards[current].question}</p></div>
              )}
              <p className="text-xs text-[var(--muted-foreground)] mt-4">Click to flip</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Button variant="outline" onClick={() => { setCurrent(c => Math.max(0, c - 1)); setFlipped(false); }} disabled={current === 0}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" onClick={() => { setCurrent(c => Math.min(cards.length - 1, c + 1)); setFlipped(false); }} disabled={current === cards.length - 1}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
      {cards.length === 0 && !loading && (
        <Card className="text-center py-12 border-dashed">
          <Brain className="w-12 h-12 text-[var(--muted-foreground)] mx-auto mb-4" />
          <h3 className="font-semibold mb-2">No flashcards yet</h3>
          <p className="text-sm text-[var(--muted-foreground)]">Paste content above to generate flashcards</p>
        </Card>
      )}
    </div>
  );
}
