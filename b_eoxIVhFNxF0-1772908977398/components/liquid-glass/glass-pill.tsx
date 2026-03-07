"use client"

import { cn } from "@/lib/utils"
import { ButtonHTMLAttributes, forwardRef } from "react"

interface GlassPillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "danger" | "warning" | "success"
  size?: "sm" | "md" | "lg"
  active?: boolean
}

const GlassPill = forwardRef<HTMLButtonElement, GlassPillProps>(
  ({ className, variant = "default", size = "md", active = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full font-medium transition-all duration-200",
          "backdrop-blur-xl border",
          "hover:scale-[1.02] active:scale-[0.98]",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          // Sizes
          size === "sm" && "px-3 py-1.5 text-xs gap-1.5",
          size === "md" && "px-4 py-2 text-sm gap-2",
          size === "lg" && "px-6 py-2.5 text-base gap-2",
          // Variants
          variant === "default" && [
            "bg-white/50 dark:bg-white/10 border-white/40 dark:border-white/15",
            "text-foreground hover:bg-white/60 dark:hover:bg-white/15",
            active && "bg-primary/15 border-primary/30 text-primary"
          ],
          variant === "primary" && [
            "bg-primary/15 border-primary/30 text-primary",
            "hover:bg-primary/20 hover:border-primary/40"
          ],
          variant === "danger" && [
            "bg-[var(--risk-high-bg)] border-[var(--risk-high)]/30 text-[var(--risk-high)]",
            active && "bg-[var(--risk-high)]/20 border-[var(--risk-high)]/50"
          ],
          variant === "warning" && [
            "bg-[var(--risk-mid-bg)] border-[var(--risk-mid)]/30 text-[var(--risk-mid)]",
            active && "bg-[var(--risk-mid)]/20 border-[var(--risk-mid)]/50"
          ],
          variant === "success" && [
            "bg-[var(--risk-low-bg)] border-[var(--risk-low)]/30 text-[var(--risk-low)]",
            active && "bg-[var(--risk-low)]/20 border-[var(--risk-low)]/50"
          ],
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)
GlassPill.displayName = "GlassPill"

export { GlassPill }
