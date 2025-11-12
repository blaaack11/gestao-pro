"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"

interface EditTransferModalProps {
  transferId: number
  onClose: () => void
}

export function EditTransferModal({ transferId, onClose }: EditTransferModalProps) {
  const [formData, setFormData] = useState({
    date: "2024-01-15",
    bank: "Banco do Brasil",
    amount: "15.000,00",
    description: "Repasse mensal",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="bg-card border-border/50 w-full max-w-md relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <X className="w-5 h-5" />
        </button>

        <div className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-6">Editar Repasse</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Data</label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="bg-input border-border/50"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Banco</label>
              <Input
                type="text"
                value={formData.bank}
                onChange={(e) => setFormData({ ...formData, bank: e.target.value })}
                className="bg-input border-border/50"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Valor</label>
              <Input
                type="text"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="bg-input border-border/50"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Descrição</label>
              <Input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-input border-border/50"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                Salvar
              </Button>
              <Button
                type="button"
                onClick={onClose}
                className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                Cancelar
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}
