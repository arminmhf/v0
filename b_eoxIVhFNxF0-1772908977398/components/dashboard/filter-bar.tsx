"use client"

import { useState, useEffect, useRef } from "react"
import { GlassCard } from "@/components/liquid-glass/glass-card"
import { cn } from "@/lib/utils"
import { Filter, Layers } from "lucide-react"

interface FilterBarProps {
  selectedRiskLevel: string
  onRiskLevelChange: (level: string) => void
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

const riskLevels = [
  { value: "all", label: "همه", count: null },
  { value: "high", label: "پرخطر", count: 12 },
  { value: "mid", label: "احتیاط", count: 28 },
  { value: "low", label: "امن", count: 45 },
]

const categories = [
  { value: "", label: "همه", count: null },
  { value: "market_commentary", label: "تحلیل بازار", count: 18 },
  { value: "technical_analysis", label: "تحلیل تکنیکال", count: 32 },
  { value: "education", label: "آموزشی", count: 15 },
  { value: "trade_advice", label: "توصیه معاملاتی", count: 8 },
  { value: "promotion", label: "تبلیغاتی", count: 12 },
]

export function FilterBar({
  selectedRiskLevel,
  onRiskLevelChange,
  selectedCategory,
  onCategoryChange,
}: FilterBarProps) {
  const [isRiskExpanded, setIsRiskExpanded] = useState(true)
  const [isCategoryExpanded, setIsCategoryExpanded] = useState(true)
  const [hasAutoCollapsed, setHasAutoCollapsed] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Auto-collapse after 3 seconds on first load
  useEffect(() => {
    if (!hasAutoCollapsed) {
      const timer = setTimeout(() => {
        setIsRiskExpanded(false)
        setIsCategoryExpanded(false)
        setHasAutoCollapsed(true)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [hasAutoCollapsed])

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsRiskExpanded(false)
        setIsCategoryExpanded(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const selectedRiskLabel = riskLevels.find(r => r.value === selectedRiskLevel)?.label || "همه"
  const selectedCategoryLabel = categories.find(c => c.value === selectedCategory)?.label || "همه"

  return (
    <div 
      ref={containerRef}
      className="absolute top-4 right-4 z-20 flex flex-col gap-2 items-end"
    >
      {/* Risk Level Filter */}
      <div className="relative flex justify-end">
        <GlassCard 
          className={cn(
            "transition-all duration-500 ease-out overflow-hidden",
            isRiskExpanded ? "p-1.5" : "p-0"
          )} 
          blur="xl"
        >
          {isRiskExpanded ? (
            <div className="flex items-center gap-1 justify-end animate-in fade-in slide-in-from-right-4 duration-300">
              {riskLevels.map((level) => (
                <button
                  key={level.value}
                  onClick={() => {
                    onRiskLevelChange(level.value)
                    setIsRiskExpanded(false)
                  }}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl",
                    "text-sm font-medium whitespace-nowrap",
                    "transition-all duration-200 ease-out",
                    selectedRiskLevel === level.value
                      ? "bg-white/70 dark:bg-white/20 shadow-sm text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/30"
                  )}
                >
                  <span>{level.label}</span>
                  {level.count !== null && (
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-lg text-xs font-semibold",
                        selectedRiskLevel === level.value
                          ? level.value === "high"
                            ? "bg-red-500 text-white"
                            : level.value === "mid"
                            ? "bg-amber-500 text-white"
                            : "bg-emerald-500 text-white"
                          : "bg-primary/80 text-primary-foreground"
                      )}
                    >
                      {level.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <button
              onClick={() => {
                setIsRiskExpanded(true)
                setIsCategoryExpanded(false)
              }}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-2xl",
                "text-sm font-medium whitespace-nowrap",
                "bg-white/50 dark:bg-white/10 backdrop-blur-xl",
                "border border-white/30 dark:border-white/10",
                "shadow-lg shadow-black/5",
                "transition-all duration-200 hover:scale-105 hover:shadow-xl",
                "animate-in fade-in slide-in-from-right-4 duration-300"
              )}
            >
              <Filter className="w-4 h-4" />
              <span>سطح ریسک:</span>
              <span className={cn(
                "font-semibold",
                selectedRiskLevel === "high" && "text-red-500",
                selectedRiskLevel === "mid" && "text-amber-500",
                selectedRiskLevel === "low" && "text-emerald-500"
              )}>
                {selectedRiskLabel}
              </span>
            </button>
          )}
        </GlassCard>
      </div>

      {/* Categories Filter */}
      <div className="relative flex justify-end">
        <GlassCard 
          className={cn(
            "transition-all duration-500 ease-out overflow-hidden",
            isCategoryExpanded ? "p-1.5" : "p-0"
          )} 
          blur="xl"
        >
          {isCategoryExpanded ? (
            <div className="flex items-center gap-1 flex-wrap max-w-[400px] justify-end animate-in fade-in slide-in-from-right-4 duration-300">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => {
                    onCategoryChange(cat.value)
                    setIsCategoryExpanded(false)
                  }}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl",
                    "text-sm font-medium whitespace-nowrap",
                    "transition-all duration-200 ease-out",
                    selectedCategory === cat.value
                      ? "bg-white/70 dark:bg-white/20 shadow-sm text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/30"
                  )}
                >
                  <span>{cat.label}</span>
                  {cat.count !== null && (
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-lg text-xs font-semibold",
                        selectedCategory === cat.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/80 text-primary-foreground"
                      )}
                    >
                      {cat.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <button
              onClick={() => {
                setIsCategoryExpanded(true)
                setIsRiskExpanded(false)
              }}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-2xl",
                "text-sm font-medium whitespace-nowrap",
                "bg-white/50 dark:bg-white/10 backdrop-blur-xl",
                "border border-white/30 dark:border-white/10",
                "shadow-lg shadow-black/5",
                "transition-all duration-200 hover:scale-105 hover:shadow-xl",
                "animate-in fade-in slide-in-from-right-4 duration-300"
              )}
            >
              <Layers className="w-4 h-4" />
              <span>دسته:</span>
              <span className="font-semibold">{selectedCategoryLabel}</span>
            </button>
          )}
        </GlassCard>
      </div>
    </div>
  )
}
