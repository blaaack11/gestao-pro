"use client"

import { useEffect } from "react"
import { CheckCircle, AlertCircle } from "lucide-react"

interface ToastNotificationProps {
  type: "success" | "error"
  message: string
  onClose: () => void
}

export function ToastNotification({ type, message, onClose }: ToastNotificationProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-6 right-6 animate-in fade-in slide-in-from-bottom-4 z-50">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
          type === "success"
            ? "bg-green-500/20 border border-green-500/30"
            : "bg-destructive/20 border border-destructive/30"
        }`}
      >
        {type === "success" ? (
          <CheckCircle className="w-5 h-5 text-green-400" />
        ) : (
          <AlertCircle className="w-5 h-5 text-destructive" />
        )}
        <span className={type === "success" ? "text-green-300" : "text-destructive/80"}>{message}</span>
      </div>
    </div>
  )
}
