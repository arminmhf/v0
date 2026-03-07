"use client"

import { useState, useCallback } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { FeedColumn } from "@/components/dashboard/feed-column"
import { AnalysisPanel } from "@/components/dashboard/analysis-panel"
import { RadarVisualization } from "@/components/dashboard/radar-visualization"
import { RiskList } from "@/components/dashboard/risk-list"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { GlassCard } from "@/components/liquid-glass/glass-card"
import type { Post } from "@/components/dashboard/feed-slide"
import { Activity } from "lucide-react"

// Sample data - in production this would come from an API
const samplePosts: Post[] = [
  {
    id: "1",
    username: "trade_cryptoli",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    media_url: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=1000&fit=crop",
    media_kind: "image",
    caption: "همین الان بزرگ ترین فرصت خرید طلا رو از دست ندید! فقط کامنت بذارید...",
    assessment: {
      risk_band: "high_risk",
      scam_risk: 28,
      misinfo_risk: 10,
      yellow_risk: 72,
      category: "trade_advice",
      warning_tone: "strong_warning",
      summary: "پست با تحلیل نقره شروع می‌شود، اما هدف اصلی در پایان گرفتن کامنت و انتقال اطلاعات خرید و فروش به مخاطب است.",
      secondary_analysis: "در این پست اول درباره نقره صحبت می‌شود، اما بخش مهم آخر این است که گفته شده برای گرفتن نقاط خرید و فروش باید فالو کنید و کامنت بگذارید.",
      why_flagged: [
        "در این پست از حس جا ماندن از فرصت بزرگ استفاده شده است.",
        "گفته شده برای گرفتن نقاط خرید و فروش باید اول فالو و کامنت انجام دهید.",
        "در خود محتوا مدیریت ریسک و جزئیات کامل اجرای معامله ارائه نشده است."
      ],
      what_to_check: [
        "ببینید آیا نقاط خرید و فروش واقعاً مشخص و قابل بررسی هستند یا فقط برای جمع کردن تعامل وعده داده می‌شوند.",
        "بررسی کنید آیا حد ضرر، شرایط ابطال تحلیل و افق زمانی هم گفته شده یا نه."
      ],
      flags: ["engagement_bait", "yellow_content", "no_risk_management"]
    }
  },
  {
    id: "2",
    username: "dr.crybto",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    media_url: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&h=1000&fit=crop",
    media_kind: "image",
    caption: "آموزش ارز دیجیتال برای مبتدیان - قسمت اول",
    assessment: {
      risk_band: "safe",
      scam_risk: 5,
      misinfo_risk: 8,
      yellow_risk: 12,
      category: "education",
      warning_tone: "neutral",
      summary: "یک محتوای آموزشی ساده و مفید برای مبتدیان بدون ادعای خاص.",
      flags: ["no_flag"]
    }
  },
  {
    id: "3",
    username: "khanehtrade",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    media_url: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800&h=1000&fit=crop",
    media_kind: "image",
    caption: "تحلیل تکنیکال بیت‌کوین - سطوح حمایت و مقاومت مهم",
    assessment: {
      risk_band: "caution",
      scam_risk: 15,
      misinfo_risk: 25,
      yellow_risk: 45,
      category: "technical_analysis",
      warning_tone: "caution",
      summary: "تحلیل تکنیکال با برخی ادعاهای نادقیق درباره سطوح قیمتی.",
      flags: ["heavy_promotion"]
    }
  },
  {
    id: "4",
    username: "aliakbari.trade",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&h=100&fit=crop",
    media_url: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=1000&fit=crop",
    media_kind: "image",
    caption: "سیگنال خرید فوری! فرصت محدود است!",
    assessment: {
      risk_band: "high_risk",
      scam_risk: 65,
      misinfo_risk: 40,
      yellow_risk: 80,
      category: "trade_advice",
      warning_tone: "strong_warning",
      summary: "سیگنال‌دهی بدون پشتوانه و ایجاد فوریت کاذب برای خرید.",
      flags: ["engagement_bait", "oversimplified_get_rich_claim"]
    }
  }
]

const radarUsers = [
  { id: "1", username: "trade_cryptoli", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop", riskLevel: "high" as const, angle: 45, distance: 0.7 },
  { id: "2", username: "dr.crybto", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", riskLevel: "low" as const, angle: 120, distance: 0.5 },
  { id: "3", username: "khanehtrade", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", riskLevel: "mid" as const, angle: 200, distance: 0.6 },
  { id: "4", username: "aliakbari.trade", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&h=100&fit=crop", riskLevel: "high" as const, angle: 280, distance: 0.8 },
  { id: "5", username: "omidfadavi", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop", riskLevel: "mid" as const, angle: 330, distance: 0.4 },
  { id: "6", username: "soli_trader", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop", riskLevel: "low" as const, angle: 160, distance: 0.55 },
]

const riskUsers = [
  { id: "1", username: "trade_cryptoli", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop", description: "دکتر کریپتو | آموزش ارز دیجیتال", riskScore: 88 },
  { id: "4", username: "aliakbari.trade", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&h=100&fit=crop", description: "علی اکبری | آموزش ترید", riskScore: 82 },
  { id: "3", username: "khanehtrade", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", description: "خانه ترید | دلار و فارکس", riskScore: 78 },
  { id: "5", username: "omidfadavi", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop", description: "امید فدوی | ارز دیجیتال", riskScore: 74 },
  { id: "6", username: "soli_trader", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop", description: "علیرضا سلیمانی | تریدر", riskScore: 72 },
]

export default function DashboardPage() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [selectedRiskLevel, setSelectedRiskLevel] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("")

  const handlePostSelect = useCallback((post: Post) => {
    setSelectedPost(post)
  }, [])

  return (
    <div className="min-h-screen mesh-gradient">
      <DashboardHeader />
      
      <main className="h-[calc(100vh-64px)] grid grid-cols-[1fr_380px] overflow-hidden">
        {/* Left: Explorer Panel (Feed + Analysis) */}
        <div className="grid grid-cols-[40%_60%] h-full overflow-hidden border-l border-white/10">
          {/* Feed Column */}
          <div className="h-full relative">
            <FeedColumn
              posts={samplePosts}
              onSelectPost={handlePostSelect}
              selectedPostId={selectedPost?.id}
            />
            {/* Floating Filter Bar */}
            <FilterBar
              selectedRiskLevel={selectedRiskLevel}
              onRiskLevelChange={setSelectedRiskLevel}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>
          
          {/* Analysis Column */}
          <div className="h-full overflow-hidden bg-background/30 backdrop-blur-sm">
            <div className="h-full overflow-y-auto">
              <AnalysisPanel post={selectedPost} />
            </div>
          </div>
        </div>

        {/* Right: Radar Panel */}
        <aside className="h-full overflow-y-auto p-4 space-y-4 bg-background/20 backdrop-blur-sm">
          {/* Radar Visualization */}
          <GlassCard padding="lg">
            <RadarVisualization
              users={radarUsers}
              selectedUserId={selectedPost?.id}
            />
          </GlassCard>

          {/* Risk List */}
          <RiskList
            users={riskUsers}
            selectedUserId={selectedPost?.id}
          />

          {/* Case Summary */}
          <GlassCard padding="md">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">
                خلاصه پرونده
              </h3>
            </div>
            {selectedPost ? (
              <div className="text-sm text-muted-foreground">
                پرونده @{selectedPost.username} انتخاب شده است.
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">
                هیچ پرونده‌ای انتخاب نشده
              </div>
            )}
          </GlassCard>
        </aside>
      </main>
    </div>
  )
}
