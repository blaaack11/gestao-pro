"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

interface DeleteConfirmModalProps {
  onConfirm: () => void
  onCancel: () => void
  title: string
  message: string
}

export function DeleteConfirmModal({ onConfirm, onCancel, title, message }: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="bg-card border-border/50 w-full max-w-md">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-destructive" />
            <h2 className="text-xl font-bold text-foreground">{title}</h2>
          </div>

          <p className="text-muted-foreground mb-6">{message}</p>

          <div className="flex gap-3">
            <Button
              onClick={onConfirm}
              className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Deletar
            </Button>
            <Button onClick={onCancel} className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Cancelar
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
