"use client"

import { Button } from "@/components/ui/button"
import { Menu, LogOut, User } from "lucide-react"

interface TopBarProps {
  onToggleSidebar: () => void
  onLogout: () => void
}

export function TopBar({ onToggleSidebar, onLogout }: TopBarProps) {
  return (
    <div className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onToggleSidebar} className="text-foreground">
          <Menu className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/20">
          <User className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-foreground">Admin</span>
        </div>
        <Button variant="ghost" size="icon" onClick={onLogout} className="text-foreground hover:bg-destructive/10">
          <LogOut className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
