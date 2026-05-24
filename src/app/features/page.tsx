"use client";

import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Video,
  FileText,
  Brain,
  GraduationCap,
  HelpCircle,
  Globe,
  Upload,
  MessageSquare,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const features = [
  {
    icon: Video,
    title: "YouTube Summarizer",
    desc: "Paste any YouTube video URL and get an instant AI summary of the content. No need to watch the entire video.",
    color: "text-red-500",
    details: ["Extract video transcripts automatically", "Generate concise summaries with key points", "Save summaries to your notes library", "Works with any YouTube video"],
  },
  {
    icon: FileText,
    title: "AI Notes Generator",
    desc: "Transform any content into well-structured study notes with headings, bullet points, and key terminology.",
    color: "text-blue-500",
    details: ["Paste text or article content", "AI generates organized notes automatically", "Includes key terms and concepts", "Export as markdown or text"],
  },
  {
    icon: Brain,
    title: "AI Flashcards",
    desc: "Create flashcards from any content instantly. Great for studying and memorization.",
    color: "text-purple-500",
    details: ["Generate 10 cards at a time", "Flip to reveal answers", "Shuffle cards for better learning", "Saved to your account"],
  },
  {
    icon: GraduationCap,
    title: "AI Quiz Generator",
    desc: "Test your knowledge with automatically generated quizzes from your study material.",
    color: "text-emerald-500",
    details: ["5-question multiple choice quizzes", "Instant scoring and feedback", "Track your progress", "Review correct answers"],
  },
  {
    icon: HelpCircle,
    title: "AI Mind Maps",
    desc: "Visualize complex topics with hierarchical mind maps generated from your content.",
    color: "text-amber-500",
    details: ["Automatic hierarchy detection", "Color-coded node levels", "Easy to read tree structure", "Save for later reference"],
  },
  {
    icon: Upload,
    title: "Document Upload",
    desc: "Upload PDFs and text files for AI analysis and summarization.",
    color: "text-emerald-500",
    details: ["PDF text extraction", "TXT file support", "Automatic summarization", "Extract key insights"],
  },
  {
    icon: Globe,
    title: "Webpage Summarizer",
    desc: "Summarize any webpage or online article by pasting the URL or content.",
    color: "text-sky-500",
    details: ["Works with any public URL", "Content extraction", "AI-powered summarization", "Save to notes"],
  },
  {
    icon: MessageSquare,
    title: "AI Chat",
    desc: "Have conversations with AI about your content. Ask questions, get clarifications, and dive deeper.",
    color: "text-indigo-500",
    details: ["Contextual chat about your content", "Ask follow-up questions", "Get explanations", "Save chat history"],
  },
];

export default function FeaturesPage() {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Powerful Features for{" "}
          <span className="text-gradient">Smarter Learning</span>
        </h1>
        <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto mb-12">
          Everything you need to learn faster and retain more information
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="group hover:border-[var(--primary)]/30 transition-all">
                <div className={`w-12 h-12 rounded-xl bg-[var(--muted)] flex items-center justify-center mb-4 ${feature.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-[var(--muted-foreground)] mb-4">{feature.desc}</p>
                <div className="space-y-2">
                  {feature.details.map((d, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
                      <CheckCircle className="w-3 h-3 text-emerald-500 shrink-0" />
                      {d}
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-12">
          <Link href="/dashboard">
            <Button variant="primary" size="lg">
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
