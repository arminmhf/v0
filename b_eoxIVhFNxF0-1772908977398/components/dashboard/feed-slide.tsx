"use client"

import { cn } from "@/lib/utils"
import Image from "next/image"
import { AlertTriangle, AlertCircle, CheckCircle } from "lucide-react"

export interface Post {
  id: string
  username: string
  avatar?: string
  media_url?: string
  media_kind?: "image" | "video"
  caption?: string
  assessment?: {
    risk_band?: "high_risk" | "caution" | "safe"
    scam_risk?: number
    misinfo_risk?: number
    yellow_risk?: number
    category?: string
    warning_tone?: string
    summary?: string
    secondary_analysis?: string
    why_flagged?: string[]
    what_to_check?: string[]
    flags?: string[]
  }
}

interface FeedSlideProps {
  post: Post
  isActive?: boolean
  onClick?: () => void
}

export function FeedSlide({ post, isActive, onClick }: FeedSlideProps) {
  const riskBand = post.assessment?.risk_band || "safe"
  
  const getRiskConfig = () => {
    switch (riskBand) {
      case "high_risk":
        return {
          label: "محتوای پرخطر",
          icon: AlertTriangle,
          className: "bg-[var(--risk-high)]/80 text-white"
        }
      case "caution":
        return {
          label: "نیازمند احتیاط",
          icon: AlertCircle,
          className: "bg-[var(--risk-mid)]/80 text-white"
        }
      default:
        return {
          label: "محتوای امن",
          icon: CheckCircle,
          className: "bg-[var(--risk-low)]/80 text-white"
        }
    }
  }

  const riskConfig = getRiskConfig()
  const RiskIcon = riskConfig.icon

  return (
    <div
      className={cn(
        "relative w-full h-full bg-slate-900 overflow-hidden cursor-pointer group",
        isActive && "ring-2 ring-primary/50"
      )}
      onClick={onClick}
    >
      {/* Media */}
      {post.media_url ? (
        post.media_kind === "video" ? (
          <video
            src={post.media_url}
            className="w-full h-full object-cover"
            muted
            playsInline
          />
        ) : (
          <Image
            src={post.media_url}
            alt={post.caption || "پست"}
            fill
            className="object-cover"
          />
        )
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
          <span className="text-slate-500 text-sm">بدون تصویر</span>
        </div>
      )}

      {/* Risk Badge */}
      <div className="absolute top-4 left-4 z-10">
        <div className={cn(
          "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium",
          "backdrop-blur-xl border border-white/20",
          riskConfig.className
        )}>
          <RiskIcon className="w-3.5 h-3.5" />
          <span>{riskConfig.label}</span>
        </div>
      </div>

      {/* Caption Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="h-24 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 backdrop-blur-md bg-black/30 border-t border-white/10">
          <div className="flex items-center gap-2 mb-1.5">
            {post.avatar && (
              <Image
                src={post.avatar}
                alt={post.username}
                width={28}
                height={28}
                className="rounded-full border border-white/20"
              />
            )}
            <span className="text-white font-semibold text-sm">@{post.username}</span>
          </div>
          {post.caption && (
            <p className="text-white/80 text-xs line-clamp-2 leading-relaxed">
              {post.caption}
            </p>
          )}
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
    </div>
  )
}
