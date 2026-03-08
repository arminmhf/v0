"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Radio } from "lucide-react"

interface RadarUser {
  id: string
  username: string
  avatar: string
  riskLevel: "high" | "mid" | "low"
  angle: number
  distance: number
}

interface RadarVisualizationProps {
  users: RadarUser[]
  onSelectUser?: (user: RadarUser) => void
  selectedUserId?: string
}

interface ActivityItem {
  time: string
  text: string
  type: "info" | "danger" | "success"
}

export function RadarVisualization({ users, onSelectUser, selectedUserId }: RadarVisualizationProps) {
  const [sweepAngle, setSweepAngle] = useState(0)
  const [visibleUsers, setVisibleUsers] = useState<Set<string>>(new Set())
  const [pulsingUsers, setPulsingUsers] = useState<Set<string>>(new Set())
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Activity feed data
  const [activities, setActivities] = useState<ActivityItem[]>([
    { time: "12:45", text: "پست جدید @trade_cryptoli تحلیل شد", type: "info" },
    { time: "12:42", text: "هشدار ریسک بالا برای @aliakbari.trade", type: "danger" },
    { time: "12:38", text: "بررسی پرونده @khanehtrade تکمیل شد", type: "success" },
  ])

  // Sweep animation and user detection
  useEffect(() => {
    const interval = setInterval(() => {
      setSweepAngle(prev => {
        const newAngle = (prev + 1.5) % 360
        
        // Check which users the sweep line passes
        users.forEach(user => {
          const userAngle = (user.angle + 360) % 360
          const diff = Math.abs(newAngle - userAngle)
          
          if (diff < 3 || diff > 357) {
            // User detected by sweep
            setVisibleUsers(prev => new Set([...prev, user.id]))
            setPulsingUsers(prev => new Set([...prev, user.id]))
            
            // Remove pulse after animation
            setTimeout(() => {
              setPulsingUsers(prev => {
                const next = new Set(prev)
                next.delete(user.id)
                return next
              })
            }, 1000)
            
            // Fade out user after some time
            setTimeout(() => {
              setVisibleUsers(prev => {
                const next = new Set(prev)
                next.delete(user.id)
                return next
              })
            }, 8000)
          }
        })
        
        return newAngle
      })
    }, 30)
    return () => clearInterval(interval)
  }, [users])

  // Canvas radar drawing
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const size = canvas.width
    const center = size / 2
    const maxRadius = center - 10

    // Clear canvas
    ctx.clearRect(0, 0, size, size)

    // Get computed style for colors
    const isDark = document.documentElement.classList.contains("dark")
    const gridColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"
    const sweepColor = isDark ? "rgba(59, 130, 246, 0.6)" : "rgba(37, 99, 235, 0.5)"

    // Draw grid circles
    for (let i = 1; i <= 4; i++) {
      const radius = (maxRadius / 4) * i
      ctx.beginPath()
      ctx.arc(center, center, radius, 0, Math.PI * 2)
      ctx.strokeStyle = gridColor
      ctx.lineWidth = 1
      ctx.stroke()
    }

    // Draw cross lines
    ctx.beginPath()
    ctx.moveTo(center - maxRadius, center)
    ctx.lineTo(center + maxRadius, center)
    ctx.moveTo(center, center - maxRadius)
    ctx.lineTo(center, center + maxRadius)
    ctx.strokeStyle = gridColor
    ctx.lineWidth = 1
    ctx.stroke()

    // Draw diagonal lines
    const diag = maxRadius * Math.cos(Math.PI / 4)
    ctx.beginPath()
    ctx.moveTo(center - diag, center - diag)
    ctx.lineTo(center + diag, center + diag)
    ctx.moveTo(center + diag, center - diag)
    ctx.lineTo(center - diag, center + diag)
    ctx.strokeStyle = gridColor
    ctx.lineWidth = 0.5
    ctx.stroke()

    // Draw sweep cone (gradient)
    const sweepRadians = (sweepAngle - 90) * (Math.PI / 180)
    const coneAngle = Math.PI / 6 // 30 degrees cone
    
    const gradient = ctx.createConicGradient(sweepRadians - coneAngle, center, center)
    gradient.addColorStop(0, "transparent")
    gradient.addColorStop(0.05, sweepColor)
    gradient.addColorStop(0.1, "transparent")
    
    ctx.beginPath()
    ctx.moveTo(center, center)
    ctx.arc(center, center, maxRadius, sweepRadians - coneAngle, sweepRadians + 0.02)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()

    // Draw sweep line
    const endX = center + Math.cos(sweepRadians) * maxRadius
    const endY = center + Math.sin(sweepRadians) * maxRadius
    
    const lineGradient = ctx.createLinearGradient(center, center, endX, endY)
    lineGradient.addColorStop(0, sweepColor)
    lineGradient.addColorStop(1, "transparent")
    
    ctx.beginPath()
    ctx.moveTo(center, center)
    ctx.lineTo(endX, endY)
    ctx.strokeStyle = lineGradient
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw center dot
    ctx.beginPath()
    ctx.arc(center, center, 4, 0, Math.PI * 2)
    ctx.fillStyle = isDark ? "#3b82f6" : "#2563eb"
    ctx.fill()
    
    // Center dot glow
    ctx.beginPath()
    ctx.arc(center, center, 8, 0, Math.PI * 2)
    const glowGradient = ctx.createRadialGradient(center, center, 2, center, center, 8)
    glowGradient.addColorStop(0, isDark ? "rgba(59, 130, 246, 0.5)" : "rgba(37, 99, 235, 0.4)")
    glowGradient.addColorStop(1, "transparent")
    ctx.fillStyle = glowGradient
    ctx.fill()

  }, [sweepAngle])

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high": return "ring-red-500"
      case "mid": return "ring-amber-500"
      default: return "ring-green-500"
    }
  }

  const getRiskGlowColor = (level: string) => {
    switch (level) {
      case "high": return "rgba(239, 68, 68, 0.6)"
      case "mid": return "rgba(245, 158, 11, 0.6)"
      default: return "rgba(34, 197, 94, 0.6)"
    }
  }

  const getActivityTypeColor = (type: string) => {
    switch (type) {
      case "danger": return "bg-red-500"
      case "success": return "bg-green-500"
      default: return "bg-blue-500"
    }
  }

  // Add new activity periodically
  useEffect(() => {
    const newActivities = [
      { text: "اسکن خودکار تکمیل شد", type: "info" as const },
      { text: "پست جدید شناسایی شد", type: "info" as const },
      { text: "هشدار محتوای زرد صادر شد", type: "danger" as const },
      { text: "تحلیل ریسک بروزرسانی شد", type: "success" as const },
    ]

    const interval = setInterval(() => {
      const now = new Date()
      const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
      const randomActivity = newActivities[Math.floor(Math.random() * newActivities.length)]
      
      setActivities(prev => [
        { time, text: randomActivity.text, type: randomActivity.type },
        ...prev.slice(0, 4)
      ])
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-4">
      {/* Radar */}
      <div className="relative w-full aspect-square max-w-[300px] mx-auto">
        {/* Canvas background */}
        <canvas 
          ref={canvasRef}
          width={300}
          height={300}
          className="absolute inset-0 w-full h-full rounded-full"
        />

        {/* Glass overlay */}
        <div className="absolute inset-0 rounded-full liquid-glass pointer-events-none" />

        {/* User Dots */}
        {users.map((user) => {
          const x = 50 + Math.cos(((user.angle - 90) * Math.PI) / 180) * user.distance * 42
          const y = 50 + Math.sin(((user.angle - 90) * Math.PI) / 180) * user.distance * 42
          const isSelected = selectedUserId === user.id
          const isVisible = visibleUsers.has(user.id)
          const isPulsing = pulsingUsers.has(user.id)

          return (
            <button
              key={user.id}
              className={cn(
                "absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full",
                "transition-all duration-500 cursor-pointer z-10",
                "ring-[3px] ring-offset-2 ring-offset-background/50",
                getRiskColor(user.riskLevel),
                isVisible ? "opacity-100 scale-100" : "opacity-30 scale-90",
                isPulsing && "animate-ping-once",
                isSelected && "scale-110 z-20"
              )}
              style={{ 
                left: `${x}%`, 
                top: `${y}%`,
                boxShadow: isVisible ? `0 0 20px ${getRiskGlowColor(user.riskLevel)}` : 'none'
              }}
              onClick={() => onSelectUser?.(user)}
            >
              <Image
                src={user.avatar}
                alt={user.username}
                fill
                className="rounded-full object-cover"
              />
              {isSelected && (
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="text-[10px] font-medium text-foreground bg-background/90 px-2 py-1 rounded-full shadow-lg">
                    @{user.username}
                  </span>
                </div>
              )}
              
              {/* Ping effect when detected */}
              {isPulsing && (
                <div 
                  className="absolute inset-0 rounded-full animate-ping"
                  style={{ 
                    backgroundColor: getRiskGlowColor(user.riskLevel),
                    opacity: 0.5
                  }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Live Activity Feed - Part of Radar */}
      <div className="relative">
        {/* Live indicator */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="relative flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <Radio className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">فعالیت زنده رادار</span>
          </div>
        </div>

        {/* Activity items */}
        <div className="space-y-1.5 max-h-[120px] overflow-hidden">
          {activities.map((item, i) => (
            <div 
              key={`${item.time}-${i}`}
              className={cn(
                "flex items-center gap-2 py-1.5 px-3 rounded-xl",
                "bg-foreground/[0.03] backdrop-blur-sm",
                "transition-all duration-500",
                i === 0 && "animate-in slide-in-from-top-2 fade-in"
              )}
            >
              <div className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", getActivityTypeColor(item.type))} />
              <span className="text-[10px] text-muted-foreground font-mono">{item.time}</span>
              <span className="text-[11px] text-foreground/70 truncate">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
