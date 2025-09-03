"use client"

import { useState } from "react"
import { Plus, Search, Edit, Trash2, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

interface InventoryTableProps {
  onAddMedicine: () => void
}

export function InventoryTable({ onAddMedicine }: InventoryTableProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)

  const medicines = [
    {
      id: "1",
      name: "Paracetamol 500mg",
      code: "PCM-500",
      category: "Pain Reliever",
      categoryColor: "bg-blue-100 text-blue-800",
      batchNo: "BATCH-2023-001",
      expiry: "12/2024",
      currentStock: 85,
      maxStock: 100,
      price: "$2.50",
      iconColor: "bg-blue-100 text-blue-500",
    },
    {
      id: "2",
      name: "Amoxicillin 250mg",
      code: "AMX-250",
      category: "Antibiotic",
      categoryColor: "bg-green-100 text-green-800",
      batchNo: "BATCH-2023-042",
      expiry: "08/2024",
      currentStock: 15,
      maxStock: 100,
      price: "$4.20",
      iconColor: "bg-green-100 text-green-500",
    },
    {
      id: "3",
      name: "Vitamin C 1000mg",
      code: "VIT-C-1000",
      category: "Vitamin",
      categoryColor: "bg-purple-100 text-purple-800",
      batchNo: "BATCH-2023-015",
      expiry: "05/2025",
      currentStock: 65,
      maxStock: 100,
      price: "$3.75",
      iconColor: "bg-purple-100 text-purple-500",
    },
    {
      id: "4",
      name: "Loratadine 10mg",
      code: "LOR-10",
      category: "Antihistamine",
      categoryColor: "bg-red-100 text-red-800",
      batchNo: "BATCH-2023-028",
      expiry: "10/2023",
      currentStock: 0,
      maxStock: 50,
      price: "$5.10",
      iconColor: "bg-red-100 text-red-500",
    },
    {
      id: "5",
      name: "Ibuprofen 400mg",
      code: "IBU-400",
      category: "Pain Reliever",
      categoryColor: "bg-blue-100 text-blue-800",
      batchNo: "BATCH-2023-033",
      expiry: "03/2025",
      currentStock: 20,
      maxStock: 100,
      price: "$3.25",
      iconColor: "bg-yellow-100 text-yellow-500",
    },
  ]

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked)
    if (checked) {
      setSelectedItems(medicines.map((m) => m.id))
    } else {
      setSelectedItems([])
    }
  }

  const handleSelectItem = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedItems([...selectedItems, id])
    } else {
      setSelectedItems(selectedItems.filter((item) => item !== id))
      setSelectAll(false)
    }
  }

  const getStockColor = (current: number, max: number) => {
    const percentage = (current / max) * 100
    if (percentage === 0) return "bg-red-500"
    if (percentage <= 20) return "bg-yellow-500"
    return "bg-green-500"
  }

  return (
    <Card className="w-full">
      <CardHeader className="p-4 border-b">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <Button onClick={onAddMedicine} className="w-fit">
            <Plus className="mr-2 h-4 w-4" />
            Add Medicine
          </Button>

          <div className="flex flex-col sm:flex-row gap-2">
            <Select>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="antibiotics">Antibiotics</SelectItem>
                <SelectItem value="pain-relievers">Pain Relievers</SelectItem>
                <SelectItem value="vitamins">Vitamins</SelectItem>
                <SelectItem value="antihistamines">Antihistamines</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
              </SelectContent>
            </Select>

            <div className="relative">
              <Input type="text" placeholder="Search medicines..." className="pl-10 w-full sm:w-[200px]" />
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {/* Mobile Card View - Hidden on desktop */}
        <div className="block lg:hidden">
          {medicines.map((medicine) => (
            <div key={medicine.id} className="p-4 border-b border-gray-200 hover:bg-gray-50">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  <Checkbox
                    checked={selectedItems.includes(medicine.id)}
                    onCheckedChange={(checked) => handleSelectItem(medicine.id, checked as boolean)}
                    className="mr-3"
                  />
                  <div
                    className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${medicine.iconColor}`}
                  >
                    <div className="h-5 w-5 rounded-full bg-current opacity-20" />
                  </div>
                  <div className="ml-3">
                    <div className="text-sm font-medium text-gray-900">{medicine.name}</div>
                    <div className="text-xs text-gray-500">{medicine.code}</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4 text-blue-600" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-500">Category:</span>
                  <Badge variant="secondary" className={`ml-2 ${medicine.categoryColor}`}>
                    {medicine.category}
                  </Badge>
                </div>
                <div>
                  <span className="text-gray-500">Price:</span>
                  <span className="ml-2 font-medium">{medicine.price}</span>
                </div>
                <div>
                  <span className="text-gray-500">Batch:</span>
                  <span className="ml-2">{medicine.batchNo}</span>
                </div>
                <div>
                  <span className="text-gray-500">Expiry:</span>
                  <span className="ml-2">{medicine.expiry}</span>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Stock:</span>
                  <span className="font-medium">
                    {medicine.currentStock}/{medicine.maxStock}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View - Hidden on mobile */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    <Checkbox checked={selectAll} onCheckedChange={handleSelectAll} className="mr-3" />
                    Name
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Batch No.
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Expiry
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {medicines.map((medicine) => (
                <tr key={medicine.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Checkbox
                        checked={selectedItems.includes(medicine.id)}
                        onCheckedChange={(checked) => handleSelectItem(medicine.id, checked as boolean)}
                        className="mr-3"
                      />
                      <div
                        className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${medicine.iconColor}`}
                      >
                        <div className="h-5 w-5 rounded-full bg-current opacity-20" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{medicine.name}</div>
                        <div className="text-sm text-gray-500">{medicine.code}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant="secondary" className={medicine.categoryColor}>
                      {medicine.category}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{medicine.batchNo}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{medicine.expiry}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">
                      {medicine.currentStock}/{medicine.maxStock}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{medicine.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Button variant="ghost" size="sm" className="mr-2">
                      <Edit className="h-4 w-4 text-blue-600" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex-1 flex items-center justify-between">
            <div className="hidden sm:block">
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of{" "}
                <span className="font-medium">1248</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                <Button variant="outline" size="sm" className="rounded-l-md bg-transparent">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="bg-blue-50 border-blue-500 text-blue-600">
                  1
                </Button>
                <Button variant="outline" size="sm" className="hidden sm:inline-flex bg-transparent">
                  2
                </Button>
                <Button variant="outline" size="sm" className="hidden sm:inline-flex bg-transparent">
                  3
                </Button>
                <span className="hidden sm:inline-flex relative items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                  ...
                </span>
                <Button variant="outline" size="sm" className="hidden sm:inline-flex bg-transparent">
                  8
                </Button>
                <Button variant="outline" size="sm" className="rounded-r-md bg-transparent">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </nav>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
