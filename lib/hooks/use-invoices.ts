"use client"

import { useState, useCallback } from "react"
import { getInvoices, uploadInvoice } from "@/lib/server/django"
import { DEMO_NOTAS_FISCAIS, DEMO_USER } from "@/lib/demo-data"

interface Invoice {
  id: number
  nf_numero: string | null
  valor_bruto: number | null
  data_emissao: string | null
  nome_socio: string | null
  razao_social_tomador: string | null
  municipio_servico: string | null
  nome_arquivo: string | null
  usuario: {
    id: number
    username: string
  }
  data_upload: string
}

export function useInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const fetchInvoices = useCallback(
    async (token: string, filters?: { busca?: string; data_inicio?: string; data_fim?: string }) => {
      setLoading(true)
      setError(null)

      try {
        if (token === DEMO_USER.token) {
          const demoInvoices = DEMO_NOTAS_FISCAIS.map((nf) => ({
            id: nf.id,
            nf_numero: nf.numero,
            valor_bruto: nf.valor,
            data_emissao: nf.data_emissao,
            nome_socio: null,
            razao_social_tomador: nf.fornecedor,
            municipio_servico: null,
            nome_arquivo: nf.arquivo_url,
            usuario: { id: DEMO_USER.id, username: DEMO_USER.username },
            data_upload: nf.data_emissao,
          }))
          setInvoices(demoInvoices)
          return demoInvoices
        }

        const result = await getInvoices(token)
        setInvoices(result)
        return result
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Erro ao buscar faturas")
        setError(error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [],
  )

  const uploadInvoices = useCallback(
    async (token: string, files: File[]) => {
      try {
        if (token === DEMO_USER.token) {
          const newInvoices = files.map((file, index) => ({
            id: Math.max(...invoices.map((i) => i.id), 0) + index + 1,
            nf_numero: `NF-2024-${String(invoices.length + index + 1).padStart(3, "0")}`,
            valor_bruto: Math.random() * 10000,
            data_emissao: new Date().toISOString().split("T")[0],
            nome_socio: null,
            razao_social_tomador: file.name.replace(".pdf", ""),
            municipio_servico: null,
            nome_arquivo: file.name,
            usuario: { id: DEMO_USER.id, username: DEMO_USER.username },
            data_upload: new Date().toISOString().split("T")[0],
          }))
          setInvoices((prev) => [...prev, ...newInvoices])
          return { success: true, count: newInvoices.length, data: { sucessos: newInvoices } }
        }

        const formData = new FormData()
        files.forEach((file) => {
          formData.append("arquivos_pdf", file)
        })

        const result = await uploadInvoice(token, formData)
        return { success: true, count: result.sucessos?.length || 0, data: result }
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Erro ao fazer upload de faturas")
        setError(error)
        throw error
      }
    },
    [invoices],
  )

  return {
    invoices,
    loading,
    error,
    fetchInvoices,
    uploadInvoices,
  }
}
