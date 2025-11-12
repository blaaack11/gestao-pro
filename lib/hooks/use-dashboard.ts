"use client"

import { useEffect, useState } from "react"
import { getDashboard } from "@/lib/server/django"
import { DEMO_DASHBOARD, DEMO_USER } from "@/lib/demo-data"

export function useDashboard(token: string | null) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }

    const fetchData = async () => {
      try {
        setLoading(true)
        if (token === DEMO_USER.token) {
          setData(DEMO_DASHBOARD)
        } else {
          const result = await getDashboard(token)
          setData(result)
        }
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro ao carregar dashboard")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [token])

  return { data, loading, error }
}
