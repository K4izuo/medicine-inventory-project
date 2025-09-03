"use client"

import type React from "react"

import { Archive } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent } from "@/components/ui/tabs"

type FieldErrors = {
  [key: string]: string
}

interface MedicineData {
  medicineName: string
  medicineCode: string
  category: string
  manufacturer: string
  dosageForm: string
  batchNumber: string
  expiryDate: string
  currentStock: string
  maxStock: string
  reorderLevel: string
  unitPrice: string
  costPrice: string
  supplier: string
  storageLocation: string
  shelfLocation: string
  prescriptionRequired: string
  description: string
}

interface StorageTabProps {
  medicineData: MedicineData
  errors: FieldErrors
  isLoading: boolean
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  handleSelectChange: (name: string, value: string) => void
}

export function StorageTab({
  medicineData,
  errors,
  isLoading,
  handleInputChange,
  handleSelectChange,
}: StorageTabProps) {
  return (
    <Tabs defaultValue="storage" className="mt-0 h-full">
      <TabsContent value="storage" className="mt-0 h-full">
        <div className="h-[350px] px-3 sm:px-4">
          <h3 className="text-base sm:text-lg font-medium mb-4 sm:mb-5 flex items-center">
            <Archive className="h-5 w-5 mr-2 text-blue-500" />
            Storage & Additional Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="storageLocation">Storage Location</Label>
              <Select
                value={medicineData.storageLocation}
                onValueChange={(value) => handleSelectChange("storageLocation", value)}
                disabled={isLoading}
              >
                <SelectTrigger className={`mt-1 ${errors.storageLocation ? "border-red-500" : ""}`}>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="room-temp">Room Temperature</SelectItem>
                  <SelectItem value="refrigerated">Refrigerated (2-8°C)</SelectItem>
                  <SelectItem value="frozen">Frozen (-20°C)</SelectItem>
                  <SelectItem value="controlled">Controlled Room Temperature</SelectItem>
                </SelectContent>
              </Select>
              {errors.storageLocation && (
                <p className="text-red-500 text-sm mt-1">{errors.storageLocation}</p>
              )}
            </div>

            <div>
              <Label htmlFor="shelfLocation">Shelf/Rack Location</Label>
              <Input
                id="shelfLocation"
                name="shelfLocation"
                value={medicineData.shelfLocation}
                onChange={handleInputChange}
                placeholder="e.g., A1-B2"
                className={`mt-1 ${errors.shelfLocation ? "border-red-500" : ""}`}
                disabled={isLoading}
              />
              {errors.shelfLocation && (
                <p className="text-red-500 text-sm mt-1">{errors.shelfLocation}</p>
              )}
            </div>

            <div>
              <Label htmlFor="prescriptionRequired">Prescription Required</Label>
              <Select
                value={medicineData.prescriptionRequired}
                onValueChange={(value) => handleSelectChange("prescriptionRequired", value)}
                disabled={isLoading}
              >
                <SelectTrigger className={`mt-1 ${errors.prescriptionRequired ? "border-red-500" : ""}`}>
                  <SelectValue placeholder="Select option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes - Prescription Required</SelectItem>
                  <SelectItem value="no">No - Over the Counter</SelectItem>
                  <SelectItem value="controlled">Controlled Substance</SelectItem>
                </SelectContent>
              </Select>
              {errors.prescriptionRequired && (
                <p className="text-red-500 text-sm mt-1">{errors.prescriptionRequired}</p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <Label htmlFor="description">Description & Notes</Label>
            <Textarea
              id="description"
              name="description"
              value={medicineData.description}
              onChange={handleInputChange}
              rows={3}
              placeholder="Enter any additional notes, usage instructions, or special handling requirements..."
              className={`mt-1 ${errors.description ? "border-red-500" : ""}`}
              disabled={isLoading}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description}</p>
            )}
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
