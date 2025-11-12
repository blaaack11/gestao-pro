"use client"
import { cn } from "@/lib/utils"
import { BarChart3, Send, PlusCircle, FileText, Upload } from "lucide-react"
import { useState } from "react"

interface SidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
  isOpen: boolean
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "transfers", label: "Repasses", icon: Send },
  { id: "manual-entry", label: "Lançamento Manual", icon: PlusCircle },
  { id: "invoices", label: "Notas Fiscais", icon: FileText },
  { id: "invoice-upload", label: "Upload NF", icon: Upload },
]

export function Sidebar({ currentPage, onNavigate, isOpen }: SidebarProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  return (
    <div
      className={cn(
        "bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col",
        isOpen ? "w-64" : "w-20",
      )}
    >
      <div className="p-6 border-b border-sidebar-border">
        <div className={cn("font-bold text-sidebar-foreground", !isOpen && "text-center")}>
          {isOpen ? "Gestão Pro" : "GP"}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          const isHovered = hoveredItem === item.id

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium relative overflow-hidden",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50",
                isHovered && !isActive && "scale-105 shadow-md",
              )}
              style={
                isHovered && !isActive
                  ? {
                      transform: "scaleX(1.05) scaleY(1.02)",
                      boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)",
                    }
                  : {}
              }
            >
              {isHovered && !isActive && (
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 pointer-events-none"
                  style={{
                    animation: "shimmer 0.6s infinite",
                  }}
                />
              )}
              <Icon className="w-5 h-5 flex-shrink-0 relative z-10" />
              {isOpen && <span className="relative z-10">{item.label}</span>}
            </button>
          )
        })}
      </nav>

      <style>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  )
}
