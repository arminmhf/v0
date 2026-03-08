"use client"

import { cn } from "@/lib/utils"
import { InputHTMLAttributes, forwardRef } from "react"
import { Search } from "lucide-react"

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  showSearchIcon?: boolean
}

const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ className, showSearchIcon = false, ...props }, ref) => {
    return (
      <div className="relative">
        {showSearchIcon && (
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        )}
        <input
          ref={ref}
          className={cn(
            "w-full rounded-full transition-all duration-200",
            "bg-white/50 dark:bg-white/10",
            "backdrop-blur-xl border border-white/40 dark:border-white/15",
            "px-5 py-2.5 text-sm text-foreground",
            "placeholder:text-muted-foreground",
            "focus:outline-none focus:bg-white/70 dark:focus:bg-white/15",
            "focus:border-primary/40 focus:ring-2 focus:ring-primary/20",
            showSearchIcon && "pr-11",
            className
          )}
          {...props}
        />
      </div>
    )
  }
)
GlassInput.displayName = "GlassInput"

export { GlassInput }
