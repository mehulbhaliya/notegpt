"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Video,
  FileText,
  Brain,
  GraduationCap,
  HelpCircle,
  Upload,
  Settings,
  History,
  ListVideo,
  Sparkles,
  ChevronLeft,
  Zap,
} from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/youtube-summarizer", label: "YouTube Summarizer", icon: Video },
  { href: "/dashboard/ai-notes", label: "AI Notes", icon: FileText },
  { href: "/dashboard/flashcards", label: "Flashcards", icon: Brain },
  { href: "/dashboard/quizzes", label: "Quizzes", icon: GraduationCap },
  { href: "/dashboard/mindmaps", label: "Mind Maps", icon: HelpCircle },
  { href: "/dashboard/bulk-transcript", label: "Bulk Transcript", icon: ListVideo },
  { href: "/dashboard/upload", label: "Upload Files", icon: Upload },
  { href: "/dashboard/history", label: "History", icon: History },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-16 z-30 h-[calc(100vh-4rem)] border-r border-[var(--border)] bg-[var(--background)] transition-all duration-300 hidden lg:flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
        {!collapsed && (
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Zap className="w-4 h-4 text-[var(--primary)]" />
            <span>Workspace</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "p-1.5 rounded-lg hover:bg-[var(--accent)] transition-colors",
            collapsed && "mx-auto"
          )}
        >
          <ChevronLeft
            className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")}
          />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto p-2 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                active
                  ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                  : "text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]"
              )}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span>{link.label}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-[var(--border)]">
        {!collapsed ? (
          <div className="rounded-xl bg-gradient-primary p-3 text-white text-xs">
            <p className="font-medium">NoteFlow</p>
            <p className="opacity-80">Free & local, no account needed</p>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-lg bg-gradient-primary mx-auto" />
        )}
      </div>
    </aside>
  );
}
