import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-4">
              <Sparkles className="w-5 h-5 text-[var(--primary)]" />
              <span className="text-gradient">NoteFlow</span>
            </Link>
            <p className="text-sm text-[var(--muted-foreground)]">
              AI-powered learning assistant. Summarize, create notes, flashcards, and more. Free & local.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3 text-sm">Product</h4>
            <div className="flex flex-col gap-2 text-sm text-[var(--muted-foreground)]">
              <Link href="/features" className="hover:text-[var(--foreground)]">Features</Link>
              <Link href="/dashboard" className="hover:text-[var(--foreground)]">Dashboard</Link>
            </div>
          </div>
          <div>
            <h4 className="font-medium mb-3 text-sm">Tools</h4>
            <div className="flex flex-col gap-2 text-sm text-[var(--muted-foreground)]">
              <Link href="/dashboard/youtube-summarizer" className="hover:text-[var(--foreground)]">YouTube Summarizer</Link>
              <Link href="/dashboard/bulk-transcript" className="hover:text-[var(--foreground)]">Bulk Transcript</Link>
              <Link href="/dashboard/ai-notes" className="hover:text-[var(--foreground)]">AI Notes</Link>
              <Link href="/dashboard/flashcards" className="hover:text-[var(--foreground)]">Flashcards</Link>
            </div>
          </div>
          <div>
            <h4 className="font-medium mb-3 text-sm">Legal</h4>
            <div className="flex flex-col gap-2 text-sm text-[var(--muted-foreground)]">
              <span className="hover:text-[var(--foreground)] cursor-pointer">Privacy</span>
              <span className="hover:text-[var(--foreground)] cursor-pointer">Terms</span>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-[var(--border)] text-center text-sm text-[var(--muted-foreground)]">
          &copy; {new Date().getFullYear()} NoteFlow. Free & open-source.
        </div>
      </div>
    </footer>
  );
}
