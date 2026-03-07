"use client"

import { AlertTriangle } from "lucide-react"

const tickerItems = [
  "⚠️ در حال حاضر هشدار سطح بالا ثبت نشده است.",
  "📊 سیستم رادار فعال است",
  "🔍 آخرین بررسی: ۵ دقیقه پیش",
  "✅ ۱۲ پست جدید تحلیل شد",
]

export function DashboardTicker() {
  return (
    <div className="relative h-10 overflow-hidden liquid-glass-subtle border-b border-white/15 dark:border-white/5">
      <div className="flex items-center h-full animate-marquee whitespace-nowrap">
        {[...tickerItems, ...tickerItems].map((item, i) => (
          <div key={i} className="flex items-center gap-2 mx-8">
            {item.includes("⚠️") && <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />}
            <span className="text-xs text-muted-foreground">{item}</span>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  )
}
