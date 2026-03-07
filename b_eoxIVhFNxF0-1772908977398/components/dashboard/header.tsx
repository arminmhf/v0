"use client"

import { GlassInput } from "@/components/liquid-glass/glass-input"
import { GlassPill } from "@/components/liquid-glass/glass-pill"
import { Moon, Sun, Send, Activity } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"

export function DashboardHeader() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 liquid-glass border-b border-white/20 dark:border-white/10">
      <div className="flex items-center gap-4 px-6 h-16">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground tracking-tight">
            رمزارزپلاس
          </span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md mx-auto">
          <GlassInput
            placeholder="جستجوی پیج یا آیدی..."
            showSearchIcon
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <GlassPill variant="primary" size="md">
            <Send className="w-4 h-4" />
            <span>ارسال درخواست بررسی</span>
          </GlassPill>
          
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center
              bg-white/50 dark:bg-white/10 backdrop-blur-xl
              border border-white/40 dark:border-white/15
              hover:scale-105 active:scale-95 transition-transform"
            aria-label="تغییر تم"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-amber-500" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-500" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
