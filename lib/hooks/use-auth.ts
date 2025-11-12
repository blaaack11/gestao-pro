"use client"

import { useCallback, useState } from "react"
import { authenticateUser } from "@/lib/server/django"
import { DEMO_USER } from "@/lib/demo-data"

interface LoginResponse {
  token: string
  user?: {
    id: number
    username: string
    email: string
  }
}

export function useAuth() {
  const [error, setError] = useState<string | null>(null)

  const login = useCallback(async (username: string, password: string) => {
    try {
      setError(null)
      if (username.toLowerCase() === "demo" || username === "") {
        return {
          token: DEMO_USER.token,
          user: {
            id: DEMO_USER.id,
            username: DEMO_USER.username,
            email: DEMO_USER.email,
          },
        }
      }
      const response = await authenticateUser(username, password)
      return response
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao fazer login"
      setError(message)
      throw err
    }
  }, [])

  const logout = useCallback(() => {
    setError(null)
  }, [])

  return { login, logout, error, setError }
}
