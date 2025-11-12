"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { TopBar } from "@/components/top-bar"
import { Dashboard } from "@/pages/dashboard"
import { TransfersPage } from "@/pages/transfers"
import { ManualEntryPage } from "@/pages/manual-entry"
import { InvoicesPage } from "@/pages/invoices"
import { InvoiceUploadPage } from "@/pages/invoice-upload"
import { ProgressBar } from "@/components/progress-bar"

interface AppLayoutProps {
  userToken: string | null
  onLogout: () => void
}

export function AppLayout({ userToken, onLogout }: AppLayoutProps) {
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard token={userToken} setIsLoading={() => {}} />
      case "transfers":
        return <TransfersPage token={userToken} setIsLoading={() => {}} />
      case "manual-entry":
        return <ManualEntryPage token={userToken} setIsLoading={() => {}} />
      case "invoices":
        return <InvoicesPage token={userToken} setIsLoading={() => {}} />
      case "invoice-upload":
        return <InvoiceUploadPage token={userToken} setIsLoading={() => {}} />
      default:
        return <Dashboard token={userToken} setIsLoading={() => {}} />
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <ProgressBar isLoading={false} />
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} isOpen={sidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} onLogout={onLogout} />
        <main className="flex-1 overflow-auto fade-in">{renderPage()}</main>
      </div>
    </div>
  )
}
