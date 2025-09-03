"use client"

import type React from "react"
import { useState, useEffect, useCallback, useMemo } from "react"
import { User, Package, DollarSign, Archive, CheckCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { AnimatePresence, motion } from "framer-motion"
import { BasicInfoTab } from "@/components/section_ui/add_med_modal_ui/basic-info-tab"
import { StockInfoTab } from "@/components/section_ui/add_med_modal_ui/stock-info-tab"
import { PricingTab } from "@/components/section_ui/add_med_modal_ui/pricing-tab"
import { StorageTab } from "@/components/section_ui/add_med_modal_ui/storage-tab"
import { SummaryTab } from "@/components/section_ui/add_med_modal_ui/summary-tab"

type FieldErrors = {
  [key: string]: string
}

interface AddMedicineModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: () => void
}

// Error Popup Component
const ErrorPopup = ({ error, onClose }: { error: string; onClose: () => void }) => {
  return (
    <div className="fixed bottom-4 left-0 right-0 flex justify-center items-center z-[200] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-md"
      >
        <div className="bg-red-50 border-l-4 border-red-500 rounded-md shadow-lg">
          <div className="flex items-center p-3 sm:p-4">
            <div className="flex-shrink-0">
              <X className="h-5 w-5 text-red-500" />
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm sm:text-base text-red-700">{error}</p>
            </div>
            <button
              onClick={onClose}
              className="ml-auto flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-red-50 hover:bg-red-100 transition-colors"
            >
              <X className="h-4 w-4 text-red-500" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// Complete Step Component
const CompleteStep = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="h-[400px] px-3 sm:px-4 flex flex-col items-center justify-center">
      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
        <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
      </div>
      <h3 className="text-lg sm:text-xl font-medium text-center mb-2">Medicine Added Successfully!</h3>
      <p className="text-xs sm:text-sm text-gray-500 text-center mb-4 px-3 sm:px-4">
        The medicine has been added to your inventory and is now available for dispensing.
      </p>
      <Button onClick={onClose} className="bg-[#3b82f6] hover:bg-[#2563eb] h-8 sm:h-9 text-xs sm:text-sm px-5 sm:px-6">
        Add Another Medicine
      </Button>
    </div>
  )
}

export function AddMedicineModal({ isOpen, onClose, onAdd }: AddMedicineModalProps) {
  const [activeTab, setActiveTab] = useState("basic-info")
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState("")
  const [showPopupError, setShowPopupError] = useState(false)
  const [errorTimer, setErrorTimer] = useState<NodeJS.Timeout | null>(null)

  const tabs = ["basic-info", "stock-info", "pricing", "storage", "summary"]

  const initialMedicineData = useMemo(
    () => ({
      medicineName: "",
      medicineCode: "",
      category: "",
      manufacturer: "",
      dosageForm: "",
      batchNumber: "",
      expiryDate: "",
      currentStock: "",
      maxStock: "",
      reorderLevel: "",
      unitPrice: "",
      costPrice: "",
      supplier: "",
      storageLocation: "",
      shelfLocation: "",
      prescriptionRequired: "",
      description: "",
    }),
    [],
  )

  const [medicineData, setMedicineData] = useState(initialMedicineData)

  const requiredFieldsByTab = useMemo(
    () => ({
      "basic-info": ["medicineName", "medicineCode", "category"],
      "stock-info": ["batchNumber", "expiryDate", "currentStock", "maxStock"],
      pricing: ["unitPrice", "supplier"],
      storage: [], // no required fields
    }),
    [],
  )

  const resetForm = useCallback(() => {
    setActiveTab("basic-info")
    setFormSubmitted(false)
    setMedicineData(initialMedicineData)
    setErrors({})
    setFormError("")
    setIsLoading(false)
  }, [initialMedicineData])

  useEffect(() => {
    if (!isOpen && formSubmitted) {
      resetForm()
    }
  }, [isOpen, formSubmitted, resetForm])

  useEffect(() => {
    return () => {
      if (errorTimer) {
        clearTimeout(errorTimer)
      }
    }
  }, [errorTimer])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setMedicineData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      const newErrors = { ...errors }
      delete newErrors[name]
      setErrors(newErrors)

      if (Object.keys(newErrors).length === 0 && formError && showPopupError) {
        if (errorTimer) {
          clearTimeout(errorTimer)
          setErrorTimer(null)
        }
        setFormError("")
        setShowPopupError(false)
      }
    }
  }

  const handleSelectChange = (name: string, value: string) => {
    setMedicineData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      const newErrors = { ...errors }
      delete newErrors[name]
      setErrors(newErrors)

      if (Object.keys(newErrors).length === 0 && formError && showPopupError) {
        if (errorTimer) {
          clearTimeout(errorTimer)
          setErrorTimer(null)
        }
        setFormError("")
        setShowPopupError(false)
      }
    }
  }

  const validateTab = (tabId: string): boolean => {
    const newErrors: FieldErrors = {}
    let isValid = true

    const requiredFields = requiredFieldsByTab[tabId as keyof typeof requiredFieldsByTab] || []

    requiredFields.forEach((field) => {
      if (!medicineData[field as keyof typeof medicineData]) {
        newErrors[field] = "This field is required"
        isValid = false
      }
    })

    setErrors(newErrors)
    return isValid
  }

  const handleNext = () => {
    if (errorTimer) {
      clearTimeout(errorTimer)
      setErrorTimer(null)
    }

    const currentTabIndex = tabs.indexOf(activeTab)
    if (!validateTab(activeTab)) {
      setFormError("Please fill in all required fields before proceeding")
      setShowPopupError(true)

      const timer = setTimeout(() => {
        setShowPopupError(false)
      }, 5000)

      setErrorTimer(timer)
      return
    }

    if (currentTabIndex < tabs.length - 1) {
      setActiveTab(tabs[currentTabIndex + 1])
    }
  }

  const handlePrevious = () => {
    const currentTabIndex = tabs.indexOf(activeTab)
    if (currentTabIndex > 0) {
      setActiveTab(tabs[currentTabIndex - 1])
      setFormError("")
    }
  }

  const handleSubmit = async () => {
    if (errorTimer) {
      clearTimeout(errorTimer)
      setErrorTimer(null)
    }

    // Validate all tabs
    let allValid = true
    const allErrors: FieldErrors = {}

    Object.keys(requiredFieldsByTab).forEach((tabId) => {
      const requiredFields = requiredFieldsByTab[tabId as keyof typeof requiredFieldsByTab]
      requiredFields.forEach((field) => {
        if (!medicineData[field as keyof typeof medicineData]) {
          allErrors[field] = "This field is required"
          allValid = false
        }
      })
    })

    if (!allValid) {
      setErrors(allErrors)
      setFormError("Please fill in all required fields before submitting")
      setShowPopupError(true)

      const timer = setTimeout(() => {
        setShowPopupError(false)
      }, 5000)

      setErrorTimer(timer)
      return
    }

    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log("Medicine data submitted:", medicineData)
      setActiveTab("complete")
      setFormSubmitted(true)
      onAdd()
    } catch (error) {
      console.error("Error submitting form:", error)
      setFormError("An error occurred while adding the medicine. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (activeTab === "complete") {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[500px] max-h-[95vh] w-[97vw] overflow-hidden p-6">
          <DialogTitle className="sr-only">Medicine Added Successfully</DialogTitle>
          <DialogDescription className="sr-only">
            Medicine has been successfully added to your inventory
          </DialogDescription>
          <CompleteStep onClose={onClose} />
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[760px] md:max-w-[960px] lg:max-w-[1160px] max-h-[90vh] w-[97vw] overflow-hidden p-0">
        {/* Header - Fixed at top */}
        <div className="p-6 pb-0">
          <DialogTitle className="text-xl font-semibold text-gray-900">Add New Medicine</DialogTitle>
          <DialogDescription className="text-sm text-gray-600">
            Fill in the medicine details across the different sections
          </DialogDescription>
        </div>

        {/* Tab navigation and content in the same Tabs component */}
        <div className="flex flex-col h-[calc(90vh-180px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col h-full">
            <div className="px-6 pt-4">
              <TabsList className="grid w-full grid-cols-5 mb-2">
                <TabsTrigger value="basic-info" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Basic Info</span>
                </TabsTrigger>
                <TabsTrigger value="stock-info" className="flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  <span className="hidden sm:inline">Stock Info</span>
                </TabsTrigger>
                <TabsTrigger value="pricing" className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  <span className="hidden sm:inline">Pricing</span>
                </TabsTrigger>
                <TabsTrigger value="storage" className="flex items-center gap-2">
                  <Archive className="h-4 w-4" />
                  <span className="hidden sm:inline">Storage</span>
                </TabsTrigger>
                <TabsTrigger value="summary" className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  <span className="hidden sm:inline">Summary</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Content area - Only show scrollbars when needed */}
            <div className="flex-1 overflow-hidden">
              <div className="h-full px-6 py-2">
                <TabsContent value="basic-info" className="mt-0 space-y-3 pb-4 h-full overflow-visible">
                  <BasicInfoTab
                    medicineData={medicineData}
                    errors={errors}
                    isLoading={isLoading}
                    handleInputChange={handleInputChange}
                    handleSelectChange={handleSelectChange}
                  />
                </TabsContent>

                <TabsContent value="stock-info" className="mt-0 space-y-3 pb-4 h-full overflow-visible">
                  <StockInfoTab
                    medicineData={medicineData}
                    errors={errors}
                    isLoading={isLoading}
                    handleInputChange={handleInputChange}
                    handleSelectChange={handleSelectChange}
                  />
                </TabsContent>

                <TabsContent value="pricing" className="mt-0 space-y-3 pb-4 h-full overflow-visible">
                  <PricingTab
                    medicineData={medicineData}
                    errors={errors}
                    isLoading={isLoading}
                    handleInputChange={handleInputChange}
                    handleSelectChange={handleSelectChange}
                  />
                </TabsContent>

                <TabsContent value="storage" className="mt-0 space-y-3 pb-4 h-full overflow-visible">
                  <StorageTab
                    medicineData={medicineData}
                    errors={errors}
                    isLoading={isLoading}
                    handleInputChange={handleInputChange}
                    handleSelectChange={handleSelectChange}
                  />
                </TabsContent>

                <TabsContent value="summary" className="mt-0 space-y-3 pb-4 h-full overflow-y-auto">
                  <SummaryTab medicineData={medicineData} />
                </TabsContent>
              </div>
            </div>
          </Tabs>
        </div>

        {/* Button area - Always visible at bottom */}
        <div className="border-t bg-white p-6 pt-4">
          <div className="flex justify-between items-center">
            <div>
              {activeTab !== "basic-info" && activeTab !== "summary" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={isLoading}
                  className="h-10 sm:h-11 text-sm px-6 bg-transparent"
                >
                  Previous
                </Button>
              )}
              {activeTab === "summary" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={isLoading}
                  className="h-10 sm:h-11 text-sm px-6 bg-transparent"
                >
                  Back to Storage
                </Button>
              )}
            </div>
            <div>
              {activeTab !== "summary" ? (
                <Button
                  onClick={handleNext}
                  disabled={isLoading}
                  className="bg-[#3b82f6] hover:bg-[#2563eb] h-10 sm:h-11 text-sm px-8 font-medium"
                >
                  {isLoading ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      Processing...
                    </>
                  ) : (
                    "Next"
                  )}
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="bg-[#3b82f6] hover:bg-[#2563eb] h-10 sm:h-11 text-sm px-8 font-medium"
                >
                  {isLoading ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      Adding Medicine...
                    </>
                  ) : (
                    "Add Medicine"
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Error Popup */}
        <AnimatePresence>
          {showPopupError && formError && <ErrorPopup error={formError} onClose={() => setShowPopupError(false)} />}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
