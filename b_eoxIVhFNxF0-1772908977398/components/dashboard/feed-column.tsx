"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronUp, ChevronDown, Volume2, VolumeOff } from "lucide-react"
import { FeedSlide, type Post } from "./feed-slide"
import { cn } from "@/lib/utils"

interface FeedColumnProps {
  posts: Post[]
  onSelectPost?: (post: Post) => void
  selectedPostId?: string
}

export function FeedColumn({ posts, onSelectPost, selectedPostId }: FeedColumnProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  const goToSlide = (index: number) => {
    if (index < 0 || index >= posts.length) return
    setCurrentIndex(index)
    onSelectPost?.(posts[index])
  }

  useEffect(() => {
    if (posts.length > 0 && !selectedPostId) {
      onSelectPost?.(posts[0])
    }
  }, [posts, selectedPostId, onSelectPost])

  // Wheel navigation
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let wheelTimeout: NodeJS.Timeout
    let wheelAccum = 0

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      wheelAccum += e.deltaY
      
      clearTimeout(wheelTimeout)
      wheelTimeout = setTimeout(() => {
        if (Math.abs(wheelAccum) > 50) {
          if (wheelAccum > 0) {
            goToSlide(currentIndex + 1)
          } else {
            goToSlide(currentIndex - 1)
          }
        }
        wheelAccum = 0
      }, 100)
    }

    container.addEventListener("wheel", handleWheel, { passive: false })
    return () => container.removeEventListener("wheel", handleWheel)
  }, [currentIndex, posts.length])

  if (posts.length === 0) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-900">
        <span className="text-slate-500">پستی برای نمایش وجود ندارد</span>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative h-full bg-slate-900 overflow-hidden">
      {/* Slides Container */}
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out"
        style={{ transform: `translateY(-${currentIndex * 100}%)` }}
      >
        {posts.map((post, index) => (
          <div key={post.id} className="h-full w-full">
            <FeedSlide
              post={post}
              isActive={selectedPostId === post.id}
              onClick={() => onSelectPost?.(post)}
            />
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
        <button
          onClick={() => goToSlide(currentIndex - 1)}
          disabled={currentIndex === 0}
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center",
            "bg-black/40 backdrop-blur-xl border border-white/20",
            "text-white transition-all hover:bg-white/20",
            "disabled:opacity-30 disabled:cursor-not-allowed"
          )}
        >
          <ChevronUp className="w-5 h-5" />
        </button>
        <button
          onClick={() => goToSlide(currentIndex + 1)}
          disabled={currentIndex === posts.length - 1}
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center",
            "bg-black/40 backdrop-blur-xl border border-white/20",
            "text-white transition-all hover:bg-white/20",
            "disabled:opacity-30 disabled:cursor-not-allowed"
          )}
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>

      {/* Mute Button */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className={cn(
          "absolute top-16 left-4 z-20",
          "w-9 h-9 rounded-full flex items-center justify-center",
          "bg-black/40 backdrop-blur-xl border border-white/20",
          "text-white transition-all hover:bg-white/20"
        )}
      >
        {isMuted ? <VolumeOff className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>

      {/* Progress Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {posts.slice(0, 5).map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={cn(
              "w-2 h-2 rounded-full transition-all",
              i === currentIndex 
                ? "bg-white w-6" 
                : "bg-white/40 hover:bg-white/60"
            )}
          />
        ))}
        {posts.length > 5 && (
          <span className="text-white/60 text-xs mr-2">+{posts.length - 5}</span>
        )}
      </div>
    </div>
  )
}
