"use client"

import { GlassCard } from "@/components/liquid-glass/glass-card"
import { GlassPill } from "@/components/liquid-glass/glass-pill"
import type { Post } from "./feed-slide"
import { 
  AlertTriangle, 
  AlertCircle, 
  CheckCircle, 
  FileText,
  ExternalLink,
  Instagram,
  Flag,
  ListChecks,
  Gauge
} from "lucide-react"
import { cn } from "@/lib/utils"

const categoryMap: Record<string, string> = {
  market_commentary: "تحلیل بازار",
  technical_analysis: "تحلیل تکنیکال",
  education: "آموزشی",
  trade_advice: "توصیه معاملاتی",
  promotion: "تبلیغاتی",
  news_claim: "ادعای خبری",
  performance_claim: "ادعای عملکرد",
  off_topic: "خارج از موضوع",
  unknown: "نامشخص"
}

const warningMap: Record<string, string> = {
  neutral: "عادی",
  caution: "احتیاط",
  strong_warning: "هشدار قوی"
}

const flagMap: Record<string, string> = {
  engagement_bait: "تعامل‌گیری",
  off_topic: "خارج از موضوع",
  heavy_promotion: "تبلیغ سنگین",
  yellow_content: "محتوای زرد",
  no_risk_management: "بدون مدیریت ریسک",
  oversimplified_get_rich_claim: "وعده پولدارشدن",
  no_flag: "بدون فلگ"
}

interface AnalysisPanelProps {
  post: Post | null
}

export function AnalysisPanel({ post }: AnalysisPanelProps) {
  if (!post) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
          <FileText className="w-7 h-7 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground text-sm">پستی انتخاب نشده</p>
        <p className="text-muted-foreground/60 text-xs mt-1">
          روی یک پست کلیک کنید تا تحلیل آن را ببینید
        </p>
      </div>
    )
  }

  const assessment = post.assessment || {}
  const riskBand = assessment.risk_band || "safe"
  
  const getRiskConfig = () => {
    switch (riskBand) {
      case "high_risk":
        return {
          label: "نیازمند احتیاط",
          variant: "danger" as const,
          icon: AlertTriangle,
          bgClass: "bg-[var(--risk-high-bg)]",
          textClass: "text-[var(--risk-high)]"
        }
      case "caution":
        return {
          label: "نیازمند احتیاط", 
          variant: "warning" as const,
          icon: AlertCircle,
          bgClass: "bg-[var(--risk-mid-bg)]",
          textClass: "text-[var(--risk-mid)]"
        }
      default:
        return {
          label: "محتوای امن",
          variant: "success" as const,
          icon: CheckCircle,
          bgClass: "bg-[var(--risk-low-bg)]",
          textClass: "text-[var(--risk-low)]"
        }
    }
  }

  const riskConfig = getRiskConfig()
  const RiskIcon = riskConfig.icon

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-foreground">@{post.username}</h2>
        </div>
        <GlassPill variant={riskConfig.variant} size="sm">
          <RiskIcon className="w-3.5 h-3.5" />
          <span>{riskConfig.label}</span>
        </GlassPill>
      </div>

      {/* Category & Warning Chips */}
      <div className="flex flex-wrap gap-2">
        {assessment.category && (
          <span className="px-3 py-1 rounded-full text-xs bg-secondary text-secondary-foreground">
            {categoryMap[assessment.category] || assessment.category}
          </span>
        )}
        {assessment.warning_tone && assessment.warning_tone !== "neutral" && (
          <span className={cn(
            "px-3 py-1 rounded-full text-xs",
            assessment.warning_tone === "strong_warning" 
              ? "bg-[var(--risk-high-bg)] text-[var(--risk-high)]"
              : "bg-[var(--risk-mid-bg)] text-[var(--risk-mid)]"
          )}>
            {warningMap[assessment.warning_tone]}
          </span>
        )}
      </div>

      {/* Risk Scores */}
      <GlassCard padding="md">
        <div className="flex items-center gap-2 mb-3">
          <Gauge className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            امتیازهای ریسک
          </h3>
        </div>
        <div className="flex gap-3 flex-wrap">
          <ScoreChip label="کلاهبرداری" value={assessment.scam_risk || 0} />
          <ScoreChip label="اطلاعات غلط" value={assessment.misinfo_risk || 0} />
          <ScoreChip label="محتوای زرد" value={assessment.yellow_risk || 0} />
        </div>
      </GlassCard>

      {/* Summary */}
      {assessment.summary && (
        <GlassCard padding="md">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-muted-foreground" />
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              خلاصه پست
            </h3>
          </div>
          <p className="text-sm text-foreground leading-relaxed">
            {assessment.summary}
          </p>
        </GlassCard>
      )}

      {/* Secondary Analysis */}
      {assessment.secondary_analysis && (
        <GlassCard padding="md">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
            تحلیل ثانویه
          </h3>
          <p className="text-sm text-foreground leading-relaxed">
            {assessment.secondary_analysis}
          </p>
        </GlassCard>
      )}

      {/* Flags */}
      {assessment.flags && assessment.flags.length > 0 && (
        <GlassCard padding="md">
          <div className="flex items-center gap-2 mb-3">
            <Flag className="w-4 h-4 text-muted-foreground" />
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              فلگ‌ها
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {assessment.flags.map((flag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg text-xs bg-[var(--risk-mid-bg)] text-[var(--risk-mid)] border border-[var(--risk-mid)]/20"
              >
                {flagMap[flag] || flag}
              </span>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Why Flagged */}
      {assessment.why_flagged && assessment.why_flagged.length > 0 && (
        <GlassCard padding="md">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
            دلایل اصلی فلگ
          </h3>
          <ul className="space-y-1.5">
            {assessment.why_flagged.map((reason, i) => (
              <li key={i} className="text-sm text-foreground flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      )}

      {/* What to Check */}
      {assessment.what_to_check && assessment.what_to_check.length > 0 && (
        <GlassCard padding="md">
          <div className="flex items-center gap-2 mb-2">
            <ListChecks className="w-4 h-4 text-muted-foreground" />
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              مواردی که باید بررسی شود
            </h3>
          </div>
          <ul className="space-y-1.5">
            {assessment.what_to_check.map((item, i) => (
              <li key={i} className="text-sm text-foreground flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 pt-2">
        <GlassPill variant="default" size="md" className="flex-1">
          <ExternalLink className="w-4 h-4" />
          <span>مشاهده پرونده</span>
        </GlassPill>
        <GlassPill variant="default" size="md" className="flex-1">
          <Instagram className="w-4 h-4" />
          <span>اینستاگرام</span>
        </GlassPill>
      </div>
    </div>
  )
}

function ScoreChip({ label, value }: { label: string; value: number }) {
  const getScoreColor = () => {
    if (value >= 70) return "text-[var(--risk-high)] bg-[var(--risk-high-bg)]"
    if (value >= 40) return "text-[var(--risk-mid)] bg-[var(--risk-mid-bg)]"
    return "text-[var(--risk-low)] bg-[var(--risk-low-bg)]"
  }

  return (
    <div className={cn(
      "px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5",
      getScoreColor()
    )}>
      <span>{label}:</span>
      <span className="font-bold">{value}</span>
    </div>
  )
}
