"use client";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useThemeStore } from "@/stores/theme";
import { Settings, Sun, Moon } from "lucide-react";

export default function SettingsPage() {
  const { isDark, toggle } = useThemeStore();

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gray-500/10 flex items-center justify-center">
            <Settings className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-[var(--muted-foreground)]">Appearance and preferences</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <Card>
          <h3 className="font-semibold mb-4">API Configuration</h3>
          <p className="text-sm text-[var(--muted-foreground)] mb-4">
            Set your OpenRouter API key in the <code className="px-1.5 py-0.5 rounded bg-[var(--muted)] text-xs">.env</code> file at the project root.
          </p>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium mb-1 block">AI Endpoint</label>
              <Input value="https://openrouter.ai/api/v1/chat/completions" readOnly />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Model</label>
              <Input value="google/gemini-2.0-flash-lite-001" readOnly />
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold mb-4">Appearance</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <span className="text-sm">{isDark ? "Dark Mode" : "Light Mode"}</span>
            </div>
            <button
              onClick={toggle}
              className="px-4 py-2 rounded-xl border border-[var(--border)] text-sm hover:bg-[var(--accent)] transition-colors"
            >
              Toggle {isDark ? "Light" : "Dark"}
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
