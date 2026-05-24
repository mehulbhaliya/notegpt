"use client";

import Link from "next/link";
import { useThemeStore } from "@/stores/theme";
import { Sun, Moon, Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { isDark, toggle } = useThemeStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Sparkles className="w-6 h-6 text-[var(--primary)]" />
          <span className="text-gradient">NoteFlow</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/features" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
            Features
          </Link>
          <Link href="/dashboard" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
            Dashboard
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="p-2 rounded-xl hover:bg-[var(--accent)] transition-colors"
            title="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-[var(--accent)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className={cn(
        "md:hidden border-t border-[var(--border)] overflow-hidden transition-all duration-300",
        mobileOpen ? "max-h-40" : "max-h-0"
      )}>
        <div className="px-4 py-4 flex flex-col gap-3">
          <Link href="/features" className="text-sm text-[var(--muted-foreground)]" onClick={() => setMobileOpen(false)}>
            Features
          </Link>
          <Link href="/dashboard" className="text-sm text-[var(--muted-foreground)]" onClick={() => setMobileOpen(false)}>
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
