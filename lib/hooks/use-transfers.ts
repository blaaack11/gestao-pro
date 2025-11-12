"use client"

import { useState, useCallback } from "react"
import { getRepasses, createRepasse, updateRepasse, deleteRepasse } from "@/lib/server/django"
import { DEMO_REPASSES, DEMO_USER } from "@/lib/demo-data"

interface Transfer {
  id: number
  data: string
  valor: number
  banco: {
    id: number
    nome: string
  }
  usuario: {
    id: number
    username: string
  }
  detalhes: string | null
}

interface TransferCreatePayload {
  data: string
  valor: number
  banco_id: number
  detalhes?: string
}

export function useTransfers() {
  const [transfers, setTransfers] = useState<Transfer[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const fetchTransfers = useCallback(
    async (token: string, filters?: { busca?: string; data_inicio?: string; data_fim?: string }) => {
      setLoading(true)
      setError(null)

      try {
        if (token === DEMO_USER.token) {
          const demoTransfers = DEMO_REPASSES.map((repasse) => ({
            id: repasse.id,
            data: repasse.data_transferencia,
            valor: repasse.valor,
            banco: { id: 1, nome: repasse.banco_destino },
            usuario: { id: DEMO_USER.id, username: DEMO_USER.username },
            detalhes: repasse.descricao,
          }))
          setTransfers(demoTransfers)
          return demoTransfers
        }

        const params = new URLSearchParams()
        if (filters?.busca) params.append("busca", filters.busca)
        if (filters?.data_inicio) params.append("data_inicio", filters.data_inicio)
        if (filters?.data_fim) params.append("data_fim", filters.data_fim)

        const result = await getRepasses(token, params.toString())
        setTransfers(result)
        return result
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Erro ao buscar repasses")
        setError(error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [],
  )

  const createTransfer = useCallback(
    async (token: string, transfer: TransferCreatePayload) => {
      try {
        if (token === DEMO_USER.token) {
          const newTransfer: Transfer = {
            id: Math.max(...transfers.map((t) => t.id), 0) + 1,
            data: transfer.data,
            valor: transfer.valor,
            banco: { id: transfer.banco_id, nome: "Banco" },
            usuario: { id: DEMO_USER.id, username: DEMO_USER.username },
            detalhes: transfer.detalhes || null,
          }
          setTransfers((prev) => [...prev, newTransfer])
          return newTransfer
        }

        const newTransfer = await createRepasse(token, transfer)
        setTransfers((prev) => [...prev, newTransfer])
        return newTransfer
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Erro ao criar repasse")
        setError(error)
        throw error
      }
    },
    [transfers],
  )

  const updateTransfer = useCallback(
    async (token: string, id: number, transfer: Partial<TransferCreatePayload>) => {
      try {
        if (token === DEMO_USER.token) {
          const updated = transfers.find((t) => t.id === id)
          if (updated) {
            if (transfer.data) updated.data = transfer.data
            if (transfer.valor) updated.valor = transfer.valor
            if (transfer.detalhes) updated.detalhes = transfer.detalhes
          }
          setTransfers((prev) => prev.map((t) => (t.id === id ? updated! : t)))
          return updated!
        }

        const updated = await updateRepasse(token, id, transfer)
        setTransfers((prev) => prev.map((t) => (t.id === id ? updated : t)))
        return updated
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Erro ao atualizar repasse")
        setError(error)
        throw error
      }
    },
    [transfers],
  )

  const deleteTransfer = useCallback(async (token: string, id: number) => {
    try {
      if (token === DEMO_USER.token) {
        setTransfers((prev) => prev.filter((t) => t.id !== id))
        return
      }

      await deleteRepasse(token, id)
      setTransfers((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Erro ao deletar repasse")
      setError(error)
      throw error
    }
  }, [])

  return {
    transfers,
    loading,
    error,
    fetchTransfers,
    createTransfer,
    updateTransfer,
    deleteTransfer,
  }
}
