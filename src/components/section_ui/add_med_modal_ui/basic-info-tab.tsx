"use client"

import type React from "react"

import { User } from "lucide-react"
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

interface BasicInfoTabProps {
  medicineData: MedicineData
  errors: FieldErrors
  isLoading: boolean
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  handleSelectChange: (name: string, value: string) => void
}

export function BasicInfoTab({
  medicineData,
  errors,
  isLoading,
  handleInputChange,
  handleSelectChange,
}: BasicInfoTabProps) {
  return (
    <Tabs defaultValue="basic-info" className="mt-0 h-full">
      <TabsContent value="basic-info" className="mt-0 h-full">
        <div className="h-[350px] px-3 sm:px-4">
          <h3 className="text-base sm:text-lg font-medium mb-4 sm:mb-5 flex items-center">
            <User className="h-5 w-5 mr-2 text-blue-500" />
            Basic Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="medicineName">Medicine Name *</Label>
              <Input
                id="medicineName"
                name="medicineName"
                value={medicineData.medicineName}
                onChange={handleInputChange}
                placeholder="Enter medicine name"
                className={cn("mt-1", errors.medicineName && "border-red-500")}
                disabled={isLoading}
              />
              {errors.medicineName && <p className="text-xs text-red-500 mt-1">{errors.medicineName}</p>}
            </div>

            <div>
              <Label htmlFor="medicineCode">Medicine Code *</Label>
              <Input
                id="medicineCode"
                name="medicineCode"
                value={medicineData.medicineCode}
                onChange={handleInputChange}
                placeholder="e.g., PCM-500"
                className={cn("mt-1", errors.medicineCode && "border-red-500")}
                disabled={isLoading}
              />
              {errors.medicineCode && <p className="text-xs text-red-500 mt-1">{errors.medicineCode}</p>}
            </div>

            <div>
              <Label htmlFor="category">Category *</Label>
              <Select
                value={medicineData.category}
                onValueChange={(value) => handleSelectChange("category", value)}
                disabled={isLoading}
              >
                <SelectTrigger className={cn("mt-1", errors.category && "border-red-500")}>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="antibiotic">Antibiotic</SelectItem>
                  <SelectItem value="pain-reliever">Pain Reliever</SelectItem>
                  <SelectItem value="vitamin">Vitamin</SelectItem>
                  <SelectItem value="antihistamine">Antihistamine</SelectItem>
                  <SelectItem value="cardiovascular">Cardiovascular</SelectItem>
                  <SelectItem value="respiratory">Respiratory</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
            </div>

            <div>
              <Label htmlFor="manufacturer">Manufacturer</Label>
              <Input
                id="manufacturer"
                name="manufacturer"
                value={medicineData.manufacturer}
                onChange={handleInputChange}
                placeholder="Enter manufacturer name"
                className="mt-1"
                disabled={isLoading}
              />
            </div>

            <div>
              <Label htmlFor="dosageForm">Dosage Form</Label>
              <Select
                value={medicineData.dosageForm}
                onValueChange={(value) => handleSelectChange("dosageForm", value)}
                disabled={isLoading}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select dosage form" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tablet">Tablet</SelectItem>
                  <SelectItem value="capsule">Capsule</SelectItem>
                  <SelectItem value="syrup">Syrup</SelectItem>
                  <SelectItem value="injection">Injection</SelectItem>
                  <SelectItem value="cream">Cream</SelectItem>
                  <SelectItem value="drops">Drops</SelectItem>
                  <SelectItem value="inhaler">Inhaler</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
