"use client"

import type React from "react"

import { Package } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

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

interface StockInfoTabProps {
  medicineData: MedicineData
  errors: FieldErrors
  isLoading: boolean
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  handleSelectChange: (name: string, value: string) => void
}

export function StockInfoTab({ medicineData, errors, isLoading, handleInputChange }: StockInfoTabProps) {
  return (
    <Tabs defaultValue="stock-info" className="mt-0 h-full">
      <TabsContent value="stock-info" className="mt-0 h-full">
        <div className="h-[350px] px-3 sm:px-4">
          <h3 className="text-base sm:text-lg font-medium mb-4 sm:mb-5 flex items-center">
            <Package className="h-5 w-5 mr-2 text-blue-500" />
            Stock Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="batchNumber">Batch Number *</Label>
              <Input
                id="batchNumber"
                name="batchNumber"
                value={medicineData.batchNumber}
                onChange={handleInputChange}
                placeholder="e.g., BATCH-2024-001"
                className={cn("mt-1", errors.batchNumber && "border-red-500")}
                disabled={isLoading}
              />
              {errors.batchNumber && <p className="text-xs text-red-500 mt-1">{errors.batchNumber}</p>}
            </div>

            <div>
              <Label htmlFor="expiryDate">Expiry Date *</Label>
              <Input
                id="expiryDate"
                name="expiryDate"
                type="date"
                value={medicineData.expiryDate}
                onChange={handleInputChange}
                className={cn("mt-1", errors.expiryDate && "border-red-500")}
                disabled={isLoading}
              />
              {errors.expiryDate && <p className="text-xs text-red-500 mt-1">{errors.expiryDate}</p>}
            </div>

            <div>
              <Label htmlFor="currentStock">Current Stock *</Label>
              <Input
                id="currentStock"
                name="currentStock"
                type="number"
                value={medicineData.currentStock}
                onChange={handleInputChange}
                placeholder="0"
                min="0"
                className={cn("mt-1", errors.currentStock && "border-red-500")}
                disabled={isLoading}
              />
              {errors.currentStock && <p className="text-xs text-red-500 mt-1">{errors.currentStock}</p>}
            </div>

            <div>
              <Label htmlFor="maxStock">Maximum Stock *</Label>
              <Input
                id="maxStock"
                name="maxStock"
                type="number"
                value={medicineData.maxStock}
                onChange={handleInputChange}
                placeholder="100"
                min="1"
                className={cn("mt-1", errors.maxStock && "border-red-500")}
                disabled={isLoading}
              />
              {errors.maxStock && <p className="text-xs text-red-500 mt-1">{errors.maxStock}</p>}
            </div>

            <div>
              <Label htmlFor="reorderLevel">Reorder Level</Label>
              <Input
                id="reorderLevel"
                name="reorderLevel"
                type="number"
                value={medicineData.reorderLevel}
                onChange={handleInputChange}
                placeholder="10"
                min="0"
                className="mt-1"
                disabled={isLoading}
              />
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
