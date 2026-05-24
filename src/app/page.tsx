"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Sparkles,
  Video,
  FileText,
  Brain,
  GraduationCap,
  HelpCircle,
  ArrowRight,
  CheckCircle,
  Zap,
  Globe,
  Upload,
  MessageSquare,
} from "lucide-react";

const tools = [
  { icon: Video, title: "YouTube Summarizer", desc: "Summarize any YouTube video with AI", href: "/dashboard/youtube-summarizer" },
  { icon: FileText, title: "AI Notes Generator", desc: "Turn any content into structured notes", href: "/dashboard/ai-notes" },
  { icon: Brain, title: "AI Flashcards", desc: "Create flashcards from any text instantly", href: "/dashboard/flashcards" },
  { icon: GraduationCap, title: "AI Quiz Generator", desc: "Generate quizzes to test knowledge", href: "/dashboard/quizzes" },
  { icon: HelpCircle, title: "AI Mind Maps", desc: "Visualize concepts with mind maps", href: "/dashboard/mindmaps" },
  { icon: Upload, title: "PDF Summarizer", desc: "Upload and summarize PDFs & documents", href: "/dashboard/upload" },
  { icon: Globe, title: "Webpage Summarizer", desc: "Summarize any webpage or article", href: "/dashboard/ai-notes" },
  { icon: MessageSquare, title: "AI Chat", desc: "Chat with AI about your content", href: "/dashboard/ai-notes" },
];

const features = [
  "Summarize YouTube videos in seconds",
  "Generate study notes from any content",
  "Create flashcards and quizzes automatically",
  "Visualize topics with AI mind maps",
  "Upload & analyze PDFs, text files",
  "Multi-language support",
  "Save and organize all your notes",
  "Export your learning materials",
];

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary)]/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 pt-20 pb-32 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/5 text-sm text-[var(--primary)] mb-6">
            <Zap className="w-4 h-4" />
            AI-Powered Learning Assistant
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Learn Faster with
            <br />
            <span className="text-gradient">AI-Powered Notes</span>
          </h1>
          <p className="text-lg md:text-xl text-[var(--muted-foreground)] max-w-2xl mx-auto mb-10">
            Summarize YouTube videos, PDFs, and webpages instantly. Generate notes, flashcards, quizzes,
            and mind maps with the power of AI.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button variant="primary" size="lg" className="text-base">
                Start Using NoteFlow
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/features">
              <Button variant="outline" size="lg" className="text-base">
                See Features
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to learn better
          </h2>
          <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            8 powerful AI tools in one platform
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.href} href={tool.href}>
                <Card className="group hover:border-[var(--primary)]/30 hover:shadow-md transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <h3 className="font-semibold mb-2">{tool.title}</h3>
                  <p className="text-sm text-[var(--muted-foreground)]">{tool.desc}</p>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-[var(--secondary)] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why students and professionals love NoteFlow
              </h2>
              <div className="space-y-4">
                {features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-[var(--muted-foreground)]">{f}</span>
                  </div>
                ))}
              </div>
              <Link href="/dashboard">
                <Button variant="primary" size="lg" className="mt-8">
                  Start Learning Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-3xl opacity-20" />
              <Card className="relative p-8 border-[var(--primary)]/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">AI Summary</p>
                    <p className="text-xs text-[var(--muted-foreground)]">Just now</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-3 rounded-full bg-[var(--muted)] w-full" />
                  <div className="h-3 rounded-full bg-[var(--muted)] w-3/4" />
                  <div className="h-3 rounded-full bg-[var(--muted)] w-5/6" />
                  <div className="h-3 rounded-full bg-[var(--muted)] w-2/3" />
                  <div className="h-3 rounded-full bg-[var(--muted)] w-full" />
                  <div className="h-3 rounded-full bg-[var(--muted)] w-4/5" />
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm">Key points extracted</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm">Study notes generated</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to transform your learning?
        </h2>
        <p className="text-lg text-[var(--muted-foreground)] mb-8 max-w-xl mx-auto">
          Join thousands of students using AI to learn faster and retain more.
        </p>
        <Link href="/dashboard">
          <Button variant="primary" size="lg" className="text-base">
            Get Started Free
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
