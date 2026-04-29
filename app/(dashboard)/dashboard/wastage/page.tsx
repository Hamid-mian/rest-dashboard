"use client"

import { useState } from "react"
import { Plus, AlertTriangle, TrendingDown, DollarSign, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { DataTable } from "@/components/dashboard/data-table"
import { StatsCard } from "@/components/dashboard/stats-card"

const wastageRecords = [
  {
    id: 1,
    item: "Chicken",
    quantity: "2.5 kg",
    reason: "Expired",
    costImpact: "PKR 1,375",
    date: "Mar 25, 2024",
    reportedBy: "Ahmed Khan",
  },
  {
    id: 2,
    item: "Tomatoes",
    quantity: "3 kg",
    reason: "Spoiled",
    costImpact: "PKR 450",
    date: "Mar 24, 2024",
    reportedBy: "Sara Ali",
  },
  {
    id: 3,
    item: "Cooking Oil",
    quantity: "1 liter",
    reason: "Spillage",
    costImpact: "PKR 420",
    date: "Mar 23, 2024",
    reportedBy: "Bilal Hassan",
  },
  {
    id: 4,
    item: "Rice",
    quantity: "5 kg",
    reason: "Overcooked",
    costImpact: "PKR 900",
    date: "Mar 22, 2024",
    reportedBy: "Omar Farooq",
  },
  {
    id: 5,
    item: "Yogurt",
    quantity: "2 kg",
    reason: "Expired",
    costImpact: "PKR 400",
    date: "Mar 21, 2024",
    reportedBy: "Fatima Zahra",
  },
  {
    id: 6,
    item: "Onions",
    quantity: "4 kg",
    reason: "Spoiled",
    costImpact: "PKR 480",
    date: "Mar 20, 2024",
    reportedBy: "Ahmed Khan",
  },
]

const reasonColors: Record<string, string> = {
  Expired: "bg-destructive/10 text-destructive border-destructive/20",
  Spoiled: "bg-warning/10 text-warning border-warning/20",
  Spillage: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  Overcooked: "bg-chart-4/10 text-chart-4 border-chart-4/20",
}

export default function WastagePage() {
  const [isAddOpen, setIsAddOpen] = useState(false)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Wastage Management</h1>
          <p className="text-muted-foreground">Track and analyze wastage to reduce costs</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Wastage (Month)"
          value="PKR 12,500"
          change="-8.5% from last month"
          changeType="positive"
          icon={AlertTriangle}
          iconColor="text-destructive"
        />
        <StatsCard
          title="Items Wasted"
          value="45"
          change="This month"
          changeType="neutral"
          icon={Trash2}
          iconColor="text-warning"
        />
        <StatsCard
          title="Top Wastage"
          value="Chicken"
          change="PKR 4,200 this month"
          changeType="negative"
          icon={TrendingDown}
          iconColor="text-chart-3"
        />
        <StatsCard
          title="Avg Daily Wastage"
          value="PKR 416"
          change="30 day average"
          changeType="neutral"
          icon={DollarSign}
          iconColor="text-muted-foreground"
        />
      </div>

      {/* Wastage Table */}
      <DataTable
        title="Wastage Records"
        description="All recorded wastage entries"
        searchPlaceholder="Search wastage records..."
        totalItems={wastageRecords.length}
        currentPage={1}
        pageSize={10}
        onExport={() => {}}
        onFilter={() => {}}
        actions={
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Report Wastage
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Report Wastage</DialogTitle>
                <DialogDescription>
                  Record a new wastage entry for tracking
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Item</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select item" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="chicken">Chicken</SelectItem>
                      <SelectItem value="rice">Basmati Rice</SelectItem>
                      <SelectItem value="oil">Cooking Oil</SelectItem>
                      <SelectItem value="onions">Onions</SelectItem>
                      <SelectItem value="tomatoes">Tomatoes</SelectItem>
                      <SelectItem value="yogurt">Yogurt</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input type="number" placeholder="Enter quantity" />
                  </div>
                  <div className="space-y-2">
                    <Label>Unit</Label>
                    <Select defaultValue="kg">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kg">kg</SelectItem>
                        <SelectItem value="g">g</SelectItem>
                        <SelectItem value="liter">liter</SelectItem>
                        <SelectItem value="pcs">pcs</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Reason</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="expired">Expired</SelectItem>
                      <SelectItem value="spoiled">Spoiled</SelectItem>
                      <SelectItem value="spillage">Spillage</SelectItem>
                      <SelectItem value="overcooked">Overcooked</SelectItem>
                      <SelectItem value="damaged">Damaged</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Notes (Optional)</Label>
                  <Textarea placeholder="Add any additional notes..." rows={3} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsAddOpen(false)}>Save Record</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Item
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Reason
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Cost Impact
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Reported By
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {wastageRecords.map((record) => (
              <tr key={record.id} className="hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">
                  {record.item}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                  {record.quantity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge variant="outline" className={reasonColors[record.reason]}>
                    {record.reason}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-destructive">
                  {record.costImpact}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {record.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                  {record.reportedBy}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>
    </div>
  )
}
