"use client"

import { useCallback } from "react"

const MOCK_TOKEN = "mock_jwt_token_demo_123456"

export function useMockAuth() {
  const login = useCallback(async (username: string, password: string) => {
    // Simula delay de rede
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Aceita qualquer usuário e senha para demo
    if (username && password) {
      localStorage.setItem("mockAuthToken", MOCK_TOKEN)
      localStorage.setItem("mockUser", username)
      return { access: MOCK_TOKEN, user: username }
    }

    throw new Error("Usuário ou senha inválidos")
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem("mockAuthToken")
    localStorage.removeItem("mockUser")
  }, [])

  const isAuthenticated = useCallback(() => {
    if (typeof window === "undefined") return false
    return !!localStorage.getItem("mockAuthToken")
  }, [])

  return { login, logout, isAuthenticated }
}
