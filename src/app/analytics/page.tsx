"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, BarChart3, PieChart, Activity } from "lucide-react"

export default function AnalyticsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <TrendingUp className="h-6 w-6 mr-2 text-green-500" />
          Analytics
        </h1>
        <p className="text-gray-600">View detailed analytics and insights</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-50 text-blue-500 mr-4">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Revenue Growth</p>
                <p className="text-2xl font-semibold text-gray-900">+12.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-50 text-green-500 mr-4">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Stock Turnover</p>
                <p className="text-2xl font-semibold text-gray-900">8.2x</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-50 text-purple-500 mr-4">
                <PieChart className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Profit Margin</p>
                <p className="text-2xl font-semibold text-gray-900">24.8%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-orange-50 text-orange-500 mr-4">
                <Activity className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Active Medicines</p>
                <p className="text-2xl font-semibold text-gray-900">1,248</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sales Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <p className="text-gray-500">Sales chart would be displayed here</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Selling Medicines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Paracetamol 500mg</span>
                <span className="text-sm font-medium">1,250 units</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Amoxicillin 250mg</span>
                <span className="text-sm font-medium">980 units</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Vitamin C 1000mg</span>
                <span className="text-sm font-medium">750 units</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Ibuprofen 400mg</span>
                <span className="text-sm font-medium">650 units</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Stock Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <p className="text-gray-500">Stock distribution chart would be displayed here</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Sales</span>
                <span className="text-sm font-medium">$45,230</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Purchases</span>
                <span className="text-sm font-medium">$32,150</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Net Profit</span>
                <span className="text-sm font-medium text-green-600">$13,080</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Medicines Dispensed</span>
                <span className="text-sm font-medium">2,450 units</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
