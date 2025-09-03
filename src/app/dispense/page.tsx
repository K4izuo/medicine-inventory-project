"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowUpFromLine, Plus, Search, User } from "lucide-react"

export default function DispensePage() {
  const [searchTerm, setSearchTerm] = useState("")

  const dispenseRecords = [
    {
      id: "1",
      patientName: "John Doe",
      medicineName: "Paracetamol 500mg",
      quantity: 10,
      dispensedBy: "Dr. Sarah Johnson",
      dispensedDate: "2024-01-15",
      prescriptionNo: "RX-2024-001",
    },
    {
      id: "2",
      patientName: "Jane Smith",
      medicineName: "Amoxicillin 250mg",
      quantity: 21,
      dispensedBy: "Dr. Sarah Johnson",
      dispensedDate: "2024-01-14",
      prescriptionNo: "RX-2024-002",
    },
  ]

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <ArrowUpFromLine className="h-6 w-6 mr-2 text-green-500" />
          Dispense
        </h1>
        <p className="text-gray-600">Dispense medicines to patients</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-50 text-green-500 mr-4">
                <ArrowUpFromLine className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Today's Dispenses</p>
                <p className="text-2xl font-semibold text-gray-900">28</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-50 text-blue-500 mr-4">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Patients Served</p>
                <p className="text-2xl font-semibold text-gray-900">24</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-50 text-purple-500 mr-4">
                <Plus className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Total Value</p>
                <p className="text-2xl font-semibold text-gray-900">$1,250</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle>Dispense Records</CardTitle>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-[200px]"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Dispense
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Medicine
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dispensed By
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Prescription No.
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {dispenseRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{record.patientName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.medicineName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.quantity}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.dispensedBy}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.dispensedDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.prescriptionNo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
