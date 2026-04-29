"use client"

import { useState } from "react"
import {
  CreditCard,
  DollarSign,
  Clock,
  CheckCircle2,
  Eye,
  Receipt,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DataTable } from "@/components/dashboard/data-table"
import { StatsCard } from "@/components/dashboard/stats-card"
import { cn } from "@/lib/utils"

const payments = [
  {
    id: "PAY-001",
    orderId: "ORD-001",
    table: "Table 5",
    type: "Dine-in",
    amount: "PKR 2,850",
    method: "Cash",
    status: "Paid",
    time: "2:30 PM",
    date: "Mar 25, 2024",
  },
  {
    id: "PAY-002",
    orderId: "ORD-002",
    table: "Takeaway",
    type: "Takeaway",
    amount: "PKR 1,200",
    method: "Card",
    status: "Paid",
    time: "2:15 PM",
    date: "Mar 25, 2024",
  },
  {
    id: "PAY-003",
    orderId: "ORD-003",
    table: "Table 12",
    type: "Dine-in",
    amount: "PKR 4,500",
    method: null,
    status: "Pending",
    time: "1:45 PM",
    date: "Mar 25, 2024",
  },
  {
    id: "PAY-004",
    orderId: "ORD-004",
    table: "Delivery",
    type: "Delivery",
    amount: "PKR 1,800",
    method: "Online",
    status: "Paid",
    time: "1:30 PM",
    date: "Mar 25, 2024",
  },
  {
    id: "PAY-005",
    orderId: "ORD-005",
    table: "Table 3",
    type: "Dine-in",
    amount: "PKR 3,200",
    method: null,
    status: "Pending",
    time: "1:00 PM",
    date: "Mar 25, 2024",
  },
  {
    id: "PAY-006",
    orderId: "ORD-006",
    table: "VIP 1",
    type: "Dine-in",
    amount: "PKR 8,500",
    method: "Card",
    status: "Paid",
    time: "12:30 PM",
    date: "Mar 25, 2024",
  },
]

const statusColors: Record<string, string> = {
  Paid: "bg-success/10 text-success border-success/20",
  Pending: "bg-warning/10 text-warning border-warning/20",
  Refunded: "bg-destructive/10 text-destructive border-destructive/20",
}

export default function PaymentsPage() {
  const [isMarkPaidOpen, setIsMarkPaidOpen] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<typeof payments[0] | null>(null)

  const handleMarkPaid = (payment: typeof payments[0]) => {
    setSelectedPayment(payment)
    setIsMarkPaidOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Payment Management</h1>
        <p className="text-muted-foreground">Track and manage order payments</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Today&apos;s Revenue"
          value="PKR 45,200"
          change="+18.5% from yesterday"
          changeType="positive"
          icon={DollarSign}
          iconColor="text-primary"
        />
        <StatsCard
          title="Paid Orders"
          value="42"
          change="Today"
          changeType="neutral"
          icon={CheckCircle2}
          iconColor="text-success"
        />
        <StatsCard
          title="Pending Payments"
          value="5"
          change="PKR 12,500 total"
          changeType="neutral"
          icon={Clock}
          iconColor="text-warning"
        />
        <StatsCard
          title="Average Order"
          value="PKR 1,076"
          change="+5.2% from last week"
          changeType="positive"
          icon={CreditCard}
          iconColor="text-chart-2"
        />
      </div>

      {/* Payments Table */}
      <DataTable
        title="All Payments"
        description="Today's payment transactions"
        searchPlaceholder="Search payments..."
        totalItems={payments.length}
        currentPage={1}
        pageSize={10}
        onExport={() => {}}
        onFilter={() => {}}
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Payment ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Order
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Method
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Time
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {payments.map((payment) => (
              <tr key={payment.id} className="hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">
                  {payment.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <p className="text-sm text-card-foreground">{payment.orderId}</p>
                    <p className="text-xs text-muted-foreground">{payment.table}</p>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                  {payment.type}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">
                  {payment.amount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {payment.method || "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge variant="outline" className={statusColors[payment.status]}>
                    {payment.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {payment.time}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    {payment.status === "Pending" && (
                      <Button size="sm" onClick={() => handleMarkPaid(payment)}>
                        Mark Paid
                      </Button>
                    )}
                    {payment.status === "Paid" && (
                      <Button variant="outline" size="sm">
                        <Receipt className="h-4 w-4 mr-1" />
                        Receipt
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>

      {/* Mark as Paid Dialog */}
      <Dialog open={isMarkPaidOpen} onOpenChange={setIsMarkPaidOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Mark Payment as Paid</DialogTitle>
            <DialogDescription>
              Confirm payment for {selectedPayment?.orderId}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="rounded-lg bg-muted/50 p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order ID</span>
                <span className="font-medium">{selectedPayment?.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Table</span>
                <span className="font-medium">{selectedPayment?.table}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-semibold text-primary">{selectedPayment?.amount}</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Payment Method</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="card">Card</SelectItem>
                  <SelectItem value="online">Online Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsMarkPaidOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsMarkPaidOpen(false)}>
              Confirm Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
