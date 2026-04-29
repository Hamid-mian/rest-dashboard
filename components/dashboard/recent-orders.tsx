"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const recentOrders = [
  {
    id: "ORD-001",
    table: "Table 5",
    type: "Dine-in",
    items: 4,
    total: "PKR 2,850",
    status: "Preparing",
    time: "2 min ago",
  },
  {
    id: "ORD-002",
    table: "Takeaway",
    type: "Takeaway",
    items: 2,
    total: "PKR 1,200",
    status: "Prepared",
    time: "5 min ago",
  },
  {
    id: "ORD-003",
    table: "Table 12",
    type: "Dine-in",
    items: 6,
    total: "PKR 4,500",
    status: "Delivered",
    time: "12 min ago",
  },
  {
    id: "ORD-004",
    table: "Delivery",
    type: "Delivery",
    items: 3,
    total: "PKR 1,800",
    status: "Preparing",
    time: "15 min ago",
  },
  {
    id: "ORD-005",
    table: "Table 3",
    type: "Dine-in",
    items: 5,
    total: "PKR 3,200",
    status: "Delivered",
    time: "20 min ago",
  },
]

const statusColors: Record<string, string> = {
  Preparing: "bg-warning/10 text-warning border-warning/20",
  Prepared: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  Delivered: "bg-success/10 text-success border-success/20",
}

export function RecentOrders() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-card-foreground">Recent Orders</h3>
        <p className="text-sm text-muted-foreground">Latest order activity</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Table/Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Items
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {recentOrders.map((order) => (
              <tr key={order.id} className="hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">
                  {order.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <p className="text-sm text-card-foreground">{order.table}</p>
                    <p className="text-xs text-muted-foreground">{order.type}</p>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                  {order.items} items
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">
                  {order.total}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge
                    variant="outline"
                    className={cn("font-medium", statusColors[order.status])}
                  >
                    {order.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {order.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
