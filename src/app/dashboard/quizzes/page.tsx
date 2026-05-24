"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { GraduationCap, Sparkles, CheckCircle, XCircle } from "lucide-react";

interface Question { question: string; options: string[]; correctAnswer: string; }

export default function QuizzesPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<{ title: string; questions: Question[] } | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  async function generateQuiz() {
    if (!input) return;
    setLoading(true); setQuiz(null); setAnswers({}); setSubmitted(false);
    try {
      const res = await fetch("/api/quizzes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      const data = await res.json();
      if (!res.ok) { toast("error", data.error || "Failed"); return; }
      setQuiz(data);
      toast("success", "Quiz generated!");
    } catch { toast("error", "Something went wrong"); }
    finally { setLoading(false); }
  }

  function handleSubmit() {
    setSubmitted(true);
    const correct = quiz!.questions.filter((q, i) => answers[i] === q.correctAnswer).length;
    toast("success", `You got ${correct}/${quiz!.questions.length} correct!`);
  }

  const score = submitted ? quiz?.questions.filter((q, i) => answers[i] === q.correctAnswer).length ?? 0 : 0;

  return (
    <div>
      <div className="mb-8"><h1 className="text-2xl font-bold">AI Quiz Generator</h1><p className="text-[var(--muted-foreground)]">Generate quizzes to test your knowledge</p></div>
      <Card className="mb-6">
        <div className="flex gap-3">
          <Input placeholder="Paste content to generate a quiz..." value={input} onChange={(e) => setInput(e.target.value)} />
          <Button variant="primary" onClick={generateQuiz} disabled={loading || !input}>
            {loading ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" /> : <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" />Generate</span>}
          </Button>
        </div>
      </Card>
      {quiz && (
        <div>
          <h2 className="text-xl font-bold mb-4">{quiz.title}</h2>
          <div className="space-y-4">
            {quiz.questions.map((q, i) => (
              <Card key={i}>
                <p className="font-medium mb-3">{i + 1}. {q.question}</p>
                <div className="space-y-2">
                  {q.options.map((opt, j) => {
                    const isSelected = answers[i] === opt;
                    const isCorrect = opt === q.correctAnswer;
                    let className = "w-full text-left px-4 py-3 rounded-xl border border-[var(--border)] text-sm hover:bg-[var(--accent)] transition-colors";
                    if (submitted) {
                      if (isCorrect) className += " border-emerald-500 bg-emerald-50 dark:bg-emerald-950";
                      else if (isSelected && !isCorrect) className += " border-red-500 bg-red-50 dark:bg-red-950";
                    } else if (isSelected) className += " border-[var(--primary)] bg-[var(--primary)]/5";
                    return (
                      <button key={j} className={className} onClick={() => { if (!submitted) setAnswers({ ...answers, [i]: opt }); }} disabled={submitted}>
                        <div className="flex items-center justify-between">
                          <span>{opt}</span>
                          {submitted && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                          {submitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-500" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>
          {!submitted && (
            <Button variant="primary" className="mt-6" onClick={handleSubmit} disabled={Object.keys(answers).length !== quiz.questions.length}>
              Submit Answers
            </Button>
          )}
          {submitted && (
            <Card className="mt-6 text-center">
              <p className="text-2xl font-bold text-[var(--primary)]">{score}/{quiz.questions.length}</p>
              <p className="text-[var(--muted-foreground)]">{score === quiz.questions.length ? "Perfect!" : score >= quiz.questions.length / 2 ? "Good job!" : "Keep studying!"}</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
