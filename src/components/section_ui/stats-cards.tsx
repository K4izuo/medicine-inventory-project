import { PillIcon as Pills, CheckCircle, AlertTriangle, XCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function StatsCards() {
  const stats = [
    {
      title: "Total Medicines",
      value: "1,248",
      icon: Pills,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-500",
    },
    {
      title: "In Stock",
      value: "1,042",
      icon: CheckCircle,
      bgColor: "bg-green-50",
      iconColor: "text-green-500",
    },
    {
      title: "Low Stock",
      value: "156",
      icon: AlertTriangle,
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-500",
    },
    {
      title: "Out of Stock",
      value: "50",
      icon: XCircle,
      bgColor: "bg-red-50",
      iconColor: "text-red-500",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardContent className="p-4">
            <div className="flex items-center">
              <div className={`p-3 rounded-full ${stat.bgColor} ${stat.iconColor} mr-4`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
