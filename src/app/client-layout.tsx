"use client"

import type React from "react"

import { useState } from "react"
import { Sidebar } from "@/components/section_ui/sidebar"
import { Header } from "@/components/section_ui/header"

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar isMobileOpen={isMobileSidebarOpen} onMobileToggle={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} />

      <div className="flex-1 overflow-auto">
        <Header onMobileMenuClick={() => setIsMobileSidebarOpen(true)} />
        <main>{children}</main>
      </div>
    </div>
  )
}
