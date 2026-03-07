"use client"

import { GlassCard } from "@/components/liquid-glass/glass-card"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface RiskUser {
  id: string
  username: string
  avatar: string
  description: string
  riskScore: number
}

interface RiskListProps {
  users: RiskUser[]
  onSelectUser?: (user: RiskUser) => void
  selectedUserId?: string
}

export function RiskList({ users, onSelectUser, selectedUserId }: RiskListProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-[var(--risk-high)] bg-[var(--risk-high-bg)]"
    if (score >= 60) return "text-[var(--risk-mid)] bg-[var(--risk-mid-bg)]"
    return "text-[var(--risk-low)] bg-[var(--risk-low-bg)]"
  }

  return (
    <GlassCard padding="md" className="h-fit">
      <h3 className="text-sm font-semibold text-foreground mb-3">
        پرریسک‌ترین موارد
      </h3>
      <div className="space-y-2">
        {users.map((user) => (
          <button
            key={user.id}
            onClick={() => onSelectUser?.(user)}
            className={cn(
              "w-full flex items-center gap-3 p-2.5 rounded-xl transition-all",
              "hover:bg-white/30 dark:hover:bg-white/5",
              selectedUserId === user.id && "bg-primary/10 ring-1 ring-primary/30"
            )}
          >
            <div className="relative w-10 h-10 flex-shrink-0">
              <Image
                src={user.avatar}
                alt={user.username}
                fill
                className="rounded-full object-cover"
              />
            </div>
            <div className="flex-1 text-right min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                @{user.username}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user.description}
              </p>
            </div>
            <div className={cn(
              "px-2.5 py-1 rounded-lg text-xs font-bold",
              getScoreColor(user.riskScore)
            )}>
              {user.riskScore}%
            </div>
          </button>
        ))}
      </div>
    </GlassCard>
  )
}
