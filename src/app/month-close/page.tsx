"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, CheckCircle, Clock, AlertTriangle } from "lucide-react"

export default function MonthClosePage() {
  const monthCloseStatus = {
    currentMonth: "January 2024",
    status: "In Progress",
    completedTasks: 6,
    totalTasks: 10,
    lastClosed: "December 2023",
  }

  const tasks = [
    { id: 1, name: "Inventory Count Verification", status: "completed", priority: "high" },
    { id: 2, name: "Expiry Date Validation", status: "completed", priority: "high" },
    { id: 3, name: "Stock Movement Reconciliation", status: "completed", priority: "medium" },
    { id: 4, name: "Financial Reconciliation", status: "in-progress", priority: "high" },
    { id: 5, name: "Supplier Payment Verification", status: "pending", priority: "medium" },
    { id: 6, name: "Generate Monthly Reports", status: "pending", priority: "low" },
  ]

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <Calendar className="h-6 w-6 mr-2 text-orange-500" />
          Month Close
        </h1>
        <p className="text-gray-600">Manage monthly closing procedures and tasks</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-50 text-blue-500 mr-4">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Current Month</p>
                <p className="text-lg font-semibold text-gray-900">{monthCloseStatus.currentMonth}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-50 text-yellow-500 mr-4">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Status</p>
                <p className="text-lg font-semibold text-gray-900">{monthCloseStatus.status}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-50 text-green-500 mr-4">
                <CheckCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Progress</p>
                <p className="text-lg font-semibold text-gray-900">
                  {monthCloseStatus.completedTasks}/{monthCloseStatus.totalTasks}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-50 text-purple-500 mr-4">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Last Closed</p>
                <p className="text-lg font-semibold text-gray-900">{monthCloseStatus.lastClosed}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Month Close Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <div className="mr-3">
                      {task.status === "completed" ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : task.status === "in-progress" ? (
                        <Clock className="h-5 w-5 text-yellow-500" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-gray-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{task.name}</h4>
                      <p className="text-xs text-gray-500 capitalize">{task.priority} priority</p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      task.status === "completed"
                        ? "bg-green-100 text-green-800"
                        : task.status === "in-progress"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {task.status.replace("-", " ")}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Button className="w-full">
                <CheckCircle className="mr-2 h-4 w-4" />
                Start Month Close Process
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <Calendar className="mr-2 h-4 w-4" />
                View Previous Month Close
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <Clock className="mr-2 h-4 w-4" />
                Schedule Auto Close
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <AlertTriangle className="mr-2 h-4 w-4" />
                View Pending Issues
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
