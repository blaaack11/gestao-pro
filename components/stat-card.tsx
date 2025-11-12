"use client"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  label: string
  value: string | number
  change?: string
  icon?: LucideIcon
  className?: string
  trend?: "up" | "down"
}

export function StatCard({ label, value, change, icon: Icon, className, trend }: StatCardProps) {
  return (
    <Card
      className={cn("bg-card border-border/50 p-6 hover:border-border transition-all group overflow-hidden", className)}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity ${
          trend === "down" ? "from-orange-500/20 to-red-500/20" : "from-primary/20 to-accent/20"
        }`}
      />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground font-medium">{label}</span>
          {Icon && <Icon className="w-5 h-5 text-primary" />}
        </div>
        <div>
          <div className="text-2xl font-bold text-foreground">{value}</div>
          {change && <div className={trend === "down" ? "text-orange-400" : "text-green-400"}>{change}</div>}
        </div>
      </div>
    </Card>
  )
}
