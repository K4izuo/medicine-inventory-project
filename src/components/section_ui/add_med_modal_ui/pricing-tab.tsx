"use client"

import type React from "react"

import { DollarSign } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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

interface PricingTabProps {
  medicineData: MedicineData
  errors: FieldErrors
  isLoading: boolean
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  handleSelectChange: (name: string, value: string) => void
}

export function PricingTab({
  medicineData,
  errors,
  isLoading,
  handleInputChange,
  handleSelectChange,
}: PricingTabProps) {
  return (
    <Tabs defaultValue="pricing" className="mt-0 h-full">
      <TabsContent value="pricing" className="mt-0 h-full">
        <div className="h-[350px] px-3 sm:px-4">
          <h3 className="text-base sm:text-lg font-medium mb-4 sm:mb-5 flex items-center">
            <DollarSign className="h-5 w-5 mr-2 text-blue-500" />
            Pricing & Supplier
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="unitPrice">Unit Price (USD) *</Label>
              <Input
                id="unitPrice"
                name="unitPrice"
                type="number"
                step="0.01"
                value={medicineData.unitPrice}
                onChange={handleInputChange}
                placeholder="0.00"
                min="0"
                className={cn("mt-1", errors.unitPrice && "border-red-500")}
                disabled={isLoading}
              />
              {errors.unitPrice && <p className="text-xs text-red-500 mt-1">{errors.unitPrice}</p>}
            </div>

            <div>
              <Label htmlFor="costPrice">Cost Price (USD)</Label>
              <Input
                id="costPrice"
                name="costPrice"
                type="number"
                step="0.01"
                value={medicineData.costPrice}
                onChange={handleInputChange}
                placeholder="0.00"
                min="0"
                className="mt-1"
                disabled={isLoading}
              />
            </div>

            <div>
              <Label htmlFor="supplier">Supplier *</Label>
              <Select
                value={medicineData.supplier}
                onValueChange={(value) => handleSelectChange("supplier", value)}
                disabled={isLoading}
              >
                <SelectTrigger className={cn("mt-1", errors.supplier && "border-red-500")}>
                  <SelectValue placeholder="Select supplier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pharmacorp">PharmaCorp Ltd.</SelectItem>
                  <SelectItem value="medisupply">MediSupply Inc.</SelectItem>
                  <SelectItem value="healthplus">HealthPlus Distributors</SelectItem>
                  <SelectItem value="global-pharma">Global Pharma Solutions</SelectItem>
                  <SelectItem value="apex-medical">Apex Medical Supplies</SelectItem>
                </SelectContent>
              </Select>
              {errors.supplier && <p className="text-xs text-red-500 mt-1">{errors.supplier}</p>}
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
