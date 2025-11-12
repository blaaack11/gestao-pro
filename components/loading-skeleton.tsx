"use client"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface LoadingSkeletonProps {
  count?: number
  height?: "sm" | "md" | "lg"
  className?: string
}

export function LoadingSkeleton({ count = 1, height = "md", className }: LoadingSkeletonProps) {
  const heightClass = {
    sm: "h-8",
    md: "h-12",
    lg: "h-16",
  }[height]

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className={cn("bg-secondary/20 border-border/50 animate-pulse", heightClass, className)} />
      ))}
    </>
  )
}
