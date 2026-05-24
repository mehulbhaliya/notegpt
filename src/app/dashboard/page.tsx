"use client";

import { Card } from "@/components/ui/card";
import Link from "next/link";
import {
  Video,
  FileText,
  Brain,
  GraduationCap,
  HelpCircle,
  Upload,
  ArrowRight,
  Sparkles,
  ListVideo,
  MessageSquare,
} from "lucide-react";

const tools = [
  { icon: Video, label: "YouTube Summarizer", href: "/dashboard/youtube-summarizer", color: "text-red-500" },
  { icon: ListVideo, label: "Bulk Transcript", href: "/dashboard/bulk-transcript", color: "text-orange-500" },
  { icon: FileText, label: "AI Notes", href: "/dashboard/ai-notes", color: "text-blue-500" },
  { icon: Brain, label: "Flashcards", href: "/dashboard/flashcards", color: "text-purple-500" },
  { icon: GraduationCap, label: "Quizzes", href: "/dashboard/quizzes", color: "text-emerald-500" },
  { icon: HelpCircle, label: "Mind Maps", href: "/dashboard/mindmaps", color: "text-amber-500" },
  { icon: Upload, label: "Upload & Summarize", href: "/dashboard/upload", color: "text-emerald-500" },
];

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">NoteFlow</h1>
        <p className="text-[var(--muted-foreground)]">AI-powered learning tools, no account needed</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link key={tool.href} href={tool.href}>
              <Card className="group hover:border-[var(--primary)]/30 hover:shadow-md transition-all cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-[var(--muted)] flex items-center justify-center ${tool.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{tool.label}</p>
                    <div className="flex items-center text-xs text-[var(--muted-foreground)] group-hover:text-[var(--primary)] transition-colors">
                      <span>Open</span>
                      <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      <Card className="mt-8 text-center py-8 border-dashed">
        <Sparkles className="w-10 h-10 text-[var(--muted-foreground)] mx-auto mb-3" />
        <p className="text-sm text-[var(--muted-foreground)]">
          All tools run locally. Add your OpenRouter API key in <code className="px-1.5 py-0.5 rounded bg-[var(--muted)] text-xs">.env</code> to enable AI features.
        </p>
      </Card>
    </div>
  );
}
