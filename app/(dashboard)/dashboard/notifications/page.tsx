"use client"

import { useState } from "react"
import {
  Bell,
  ShoppingCart,
  Package,
  AlertTriangle,
  CreditCard,
  Check,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const notifications = [
  {
    id: 1,
    type: "order",
    title: "New order received",
    message: "Table 5 placed an order for 4 items - PKR 2,850",
    time: "2 minutes ago",
    read: false,
    icon: ShoppingCart,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
  },
  {
    id: 2,
    type: "inventory",
    title: "Low stock alert",
    message: "Chicken inventory is below minimum stock level (5kg remaining)",
    time: "15 minutes ago",
    read: false,
    icon: AlertTriangle,
    iconColor: "text-warning",
    iconBg: "bg-warning/10",
  },
  {
    id: 3,
    type: "payment",
    title: "Payment received",
    message: "Order #1234 payment of PKR 2,500 received via Card",
    time: "1 hour ago",
    read: false,
    icon: CreditCard,
    iconColor: "text-success",
    iconBg: "bg-success/10",
  },
  {
    id: 4,
    type: "order",
    title: "Order delivered",
    message: "Order #1230 has been successfully delivered to Table 12",
    time: "2 hours ago",
    read: true,
    icon: ShoppingCart,
    iconColor: "text-chart-2",
    iconBg: "bg-chart-2/10",
  },
  {
    id: 5,
    type: "inventory",
    title: "Stock updated",
    message: "Purchase of PKR 45,000 has been recorded for inventory",
    time: "3 hours ago",
    read: true,
    icon: Package,
    iconColor: "text-chart-3",
    iconBg: "bg-chart-3/10",
  },
  {
    id: 6,
    type: "payment",
    title: "Pending payment reminder",
    message: "Table 3 has an unpaid bill of PKR 3,200",
    time: "5 hours ago",
    read: true,
    icon: CreditCard,
    iconColor: "text-destructive",
    iconBg: "bg-destructive/10",
  },
  {
    id: 7,
    type: "inventory",
    title: "Out of stock",
    message: "Yogurt is now out of stock. Please reorder immediately.",
    time: "1 day ago",
    read: true,
    icon: AlertTriangle,
    iconColor: "text-destructive",
    iconBg: "bg-destructive/10",
  },
]

export default function NotificationsPage() {
  const [items, setItems] = useState(notifications)
  const [filter, setFilter] = useState<"all" | "unread">("all")

  const unreadCount = items.filter((n) => !n.read).length
  const filteredItems = filter === "all" ? items : items.filter((n) => !n.read)

  const markAllAsRead = () => {
    setItems(items.map((n) => ({ ...n, read: true })))
  }

  const markAsRead = (id: number) => {
    setItems(items.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const deleteNotification = (id: number) => {
    setItems(items.filter((n) => n.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-primary/10">
            <Bell className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground">
              {unreadCount > 0
                ? `You have ${unreadCount} unread notifications`
                : "All caught up!"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All
          </Button>
          <Button
            variant={filter === "unread" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("unread")}
          >
            Unread ({unreadCount})
          </Button>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              <Check className="h-4 w-4 mr-2" />
              Mark all read
            </Button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {filteredItems.length === 0 ? (
          <div className="p-12 text-center">
            <Bell className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold text-card-foreground mb-1">
              No notifications
            </h3>
            <p className="text-muted-foreground">
              {filter === "unread"
                ? "You have no unread notifications"
                : "You have no notifications yet"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredItems.map((notification) => {
              const Icon = notification.icon
              return (
                <div
                  key={notification.id}
                  className={cn(
                    "flex items-start gap-4 p-4 transition-colors hover:bg-muted/50",
                    !notification.read && "bg-primary/5"
                  )}
                >
                  <div
                    className={cn(
                      "p-2 rounded-xl flex-shrink-0",
                      notification.iconBg
                    )}
                  >
                    <Icon className={cn("h-5 w-5", notification.iconColor)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p
                          className={cn(
                            "text-sm font-medium text-card-foreground",
                            !notification.read && "font-semibold"
                          )}
                        >
                          {notification.title}
                        </p>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {notification.time}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => markAsRead(notification.id)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
