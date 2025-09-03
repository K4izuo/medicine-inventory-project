"use client"

import { useState } from "react"
import { StatsCards } from "@/components/section_ui/stats-cards"
import { InventoryTable } from "@/components/section_ui/inventory-table"
import { AddMedicineModal } from "@/components/section_ui/add-medicine-modal"
import { NotificationToast } from "@/components/section_ui/notification-toast"

export default function MedicinesPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [notification, setNotification] = useState<{ message: string; show: boolean }>({
    message: "",
    show: false,
  })

  const showNotification = (message: string) => {
    setNotification({ message, show: true })
    setTimeout(() => {
      setNotification((prev) => ({ ...prev, show: false }))
    }, 3000)
  }

  const handleAddMedicine = () => {
    setIsAddModalOpen(false)
    showNotification("Medicine added successfully!")
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Medicine Inventory</h1>
        <p className="text-gray-600">Manage your medicine stock and inventory</p>
      </div>

      <StatsCards />
      <InventoryTable onAddMedicine={() => setIsAddModalOpen(true)} />

      <AddMedicineModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={handleAddMedicine} />

      <NotificationToast
        message={notification.message}
        show={notification.show}
        onClose={() => setNotification((prev) => ({ ...prev, show: false }))}
      />
    </div>
  )
}
