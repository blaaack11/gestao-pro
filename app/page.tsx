"use client"

import { useState } from "react"
import { LoginForm } from "@/components/login-form"
import { AppLayout } from "@/components/app-layout"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userToken, setUserToken] = useState<string | null>(null)

  const handleLogin = (token: string) => {
    setUserToken(token)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setUserToken(null)
    setIsAuthenticated(false)
  }

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />
  }

  return <AppLayout userToken={userToken} onLogout={handleLogout} />
}
