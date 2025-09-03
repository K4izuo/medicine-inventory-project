"use client"

import { CheckCircle, User, Package, DollarSign, Archive } from "lucide-react"
import { Tabs, TabsContent } from "@/components/ui/tabs"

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

interface SummaryTabProps {
  medicineData: MedicineData
}

export function SummaryTab({ medicineData }: SummaryTabProps) {
  return (
    <Tabs defaultValue="summary" className="mt-0 h-full">
      <TabsContent value="summary" className="mt-0 h-full">
        <div className="h-[350px] px-3 sm:px-4">
          <h3 className="text-base sm:text-lg font-medium mb-4 sm:mb-5 flex items-center">
            <CheckCircle className="h-5 w-5 mr-2 text-blue-500" />
            Medicine Summary
          </h3>

          <div className="w-full max-w-full mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden transition-all duration-300">
              <div className="p-3 xs:p-4 sm:p-5 md:p-6">
                <div className="space-y-6">
                  {/* Basic Information */}
                  <div>
                    <h4 className="flex items-center text-sm font-medium text-gray-700 mb-3 pb-1 border-b">
                      <User className="h-4 w-4 mr-2" />
                      <span>Basic Information</span>
                    </h4>
                    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-3 sm:gap-x-4 gap-y-2">
                      <div>
                        <p className="text-xs text-gray-500">Medicine Name</p>
                        <p className="text-sm text-gray-700">{medicineData.medicineName || "Not provided"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Medicine Code</p>
                        <p className="text-sm text-gray-700">{medicineData.medicineCode || "Not provided"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Category</p>
                        <p className="text-sm text-gray-700">{medicineData.category || "Not provided"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Manufacturer</p>
                        <p className="text-sm text-gray-700">{medicineData.manufacturer || "Not provided"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Stock Information */}
                  <div>
                    <h4 className="flex items-center text-sm font-medium text-gray-700 mb-3 pb-1 border-b">
                      <Package className="h-4 w-4 mr-2" />
                      <span>Stock Information</span>
                    </h4>
                    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-3 sm:gap-x-4 gap-y-2">
                      <div>
                        <p className="text-xs text-gray-500">Batch Number</p>
                        <p className="text-sm text-gray-700">{medicineData.batchNumber || "Not provided"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Expiry Date</p>
                        <p className="text-sm text-gray-700">{medicineData.expiryDate || "Not provided"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Current Stock</p>
                        <p className="text-sm text-gray-700">{medicineData.currentStock || "0"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Maximum Stock</p>
                        <p className="text-sm text-gray-700">{medicineData.maxStock || "0"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Pricing & Supplier */}
                  <div>
                    <h4 className="flex items-center text-sm font-medium text-gray-700 mb-3 pb-1 border-b">
                      <DollarSign className="h-4 w-4 mr-2" />
                      <span>Pricing & Supplier</span>
                    </h4>
                    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-x-3 sm:gap-x-4 gap-y-2">
                      <div>
                        <p className="text-xs text-gray-500">Unit Price</p>
                        <p className="text-sm text-gray-700">${medicineData.unitPrice || "0.00"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Cost Price</p>
                        <p className="text-sm text-gray-700">${medicineData.costPrice || "0.00"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Supplier</p>
                        <p className="text-sm text-gray-700">{medicineData.supplier || "Not provided"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Storage & Additional */}
                  <div>
                    <h4 className="flex items-center text-sm font-medium text-gray-700 mb-3 pb-1 border-b">
                      <Archive className="h-4 w-4 mr-2" />
                      <span>Storage & Additional Details</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs text-gray-500">Storage Location</p>
                          <p className="text-sm text-gray-700">{medicineData.storageLocation || "Not specified"}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Shelf Location</p>
                          <p className="text-sm text-gray-700">{medicineData.shelfLocation || "Not specified"}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs text-gray-500">Prescription Required</p>
                          <p className="text-sm text-gray-700">
                            {medicineData.prescriptionRequired || "Not specified"}
                          </p>
                        </div>
                        {medicineData.description && (
                          <div>
                            <p className="text-xs text-gray-500">Description</p>
                            <p className="text-sm text-gray-700">{medicineData.description}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <div className="inline-flex items-center justify-center px-6 py-2 rounded-md bg-green-50 text-green-700 text-sm">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                  Ready for submission
                </div>
              </div>
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
