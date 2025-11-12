"use client"

import { useEffect, useState } from "react"

interface ProgressBarProps {
  isLoading: boolean
}

export function ProgressBar({ isLoading }: ProgressBarProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isLoading) {
      setProgress(0)
      return
    }

    setProgress(10)
    const interval = setInterval(() => {
      setProgress((p) => (p < 90 ? p + Math.random() * 30 : p))
    }, 200)

    return () => clearInterval(interval)
  }, [isLoading])

  if (!isLoading && progress === 0) return null

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-primary to-accent transition-all duration-300 z-50"
      style={{ width: `${progress}%` }}
    />
  )
}
