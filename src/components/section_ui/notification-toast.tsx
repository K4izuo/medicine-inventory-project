"use client"

import { CheckCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NotificationToastProps {
  message: string
  show: boolean
  onClose: () => void
}

export function NotificationToast({ message, show, onClose }: NotificationToastProps) {
  if (!show) return null

  return (
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right-full duration-300 bg-white shadow-lg rounded-lg p-4 max-w-sm border-l-4 border-blue-500">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <CheckCircle className="h-5 w-5 text-blue-500" />
        </div>
        <div className="ml-3">
          <p className="text-sm font-medium text-gray-900">{message}</p>
        </div>
        <div className="ml-auto pl-3">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4 text-gray-400" />
          </Button>
        </div>
      </div>
    </div>
  )
}
