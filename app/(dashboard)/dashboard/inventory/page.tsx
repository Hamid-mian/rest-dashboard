"use client"

import { useState } from "react"
import {
  Plus,
  MoreHorizontal,
  Pencil,
  Trash2,
  Eye,
  Package,
  AlertTriangle,
  TrendingDown,
  History,
  Upload,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { DataTable } from "@/components/dashboard/data-table"
import { StatsCard } from "@/components/dashboard/stats-card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

const inventoryItems = [
  {
    id: 1,
    name: "Chicken",
    quantity: 45,
    unit: "kg",
    minStock: 20,
    purchasePrice: 550,
    totalValue: 24750,
    lastUpdated: "2 hours ago",
    status: "In Stock",
  },
  {
    id: 2,
    name: "Basmati Rice",
    quantity: 100,
    unit: "kg",
    minStock: 50,
    purchasePrice: 180,
    totalValue: 18000,
    lastUpdated: "1 day ago",
    status: "In Stock",
  },
  {
    id: 3,
    name: "Cooking Oil",
    quantity: 25,
    unit: "liter",
    minStock: 30,
    purchasePrice: 420,
    totalValue: 10500,
    lastUpdated: "3 hours ago",
    status: "Low Stock",
  },
  {
    id: 4,
    name: "Onions",
    quantity: 8,
    unit: "kg",
    minStock: 15,
    purchasePrice: 120,
    totalValue: 960,
    lastUpdated: "5 hours ago",
    status: "Critical",
  },
  {
    id: 5,
    name: "Tomatoes",
    quantity: 12,
    unit: "kg",
    minStock: 10,
    purchasePrice: 150,
    totalValue: 1800,
    lastUpdated: "6 hours ago",
    status: "In Stock",
  },
  {
    id: 6,
    name: "Yogurt",
    quantity: 20,
    unit: "kg",
    minStock: 15,
    purchasePrice: 200,
    totalValue: 4000,
    lastUpdated: "1 day ago",
    status: "In Stock",
  },
  {
    id: 7,
    name: "Ginger Garlic Paste",
    quantity: 5,
    unit: "kg",
    minStock: 8,
    purchasePrice: 350,
    totalValue: 1750,
    lastUpdated: "2 days ago",
    status: "Low Stock",
  },
  {
    id: 8,
    name: "Black Pepper",
    quantity: 2,
    unit: "kg",
    minStock: 3,
    purchasePrice: 1200,
    totalValue: 2400,
    lastUpdated: "1 week ago",
    status: "Low Stock",
  },
]

const purchaseHistory = [
  {
    id: "PUR-001",
    date: "Mar 25, 2024",
    vendor: "Metro Cash & Carry",
    items: 5,
    total: "PKR 45,000",
    status: "Completed",
    billImage: true,
  },
  {
    id: "PUR-002",
    date: "Mar 22, 2024",
    vendor: "Local Supplier",
    items: 3,
    total: "PKR 12,500",
    status: "Completed",
    billImage: true,
  },
  {
    id: "PUR-003",
    date: "Mar 20, 2024",
    vendor: "Wholesale Market",
    items: 8,
    total: "PKR 65,000",
    status: "Completed",
    billImage: true,
  },
  {
    id: "PUR-004",
    date: "Mar 18, 2024",
    vendor: "Fresh Produce Co.",
    items: 4,
    total: "PKR 8,200",
    status: "Completed",
    billImage: false,
  },
]

const statusColors: Record<string, string> = {
  "In Stock": "bg-success/10 text-success border-success/20",
  "Low Stock": "bg-warning/10 text-warning border-warning/20",
  Critical: "bg-destructive/10 text-destructive border-destructive/20",
}

export default function InventoryPage() {
  const [isAddPurchaseOpen, setIsAddPurchaseOpen] = useState(false)
  const [purchaseItems, setPurchaseItems] = useState([
    { name: "", quantity: "", unit: "kg", price: "" },
  ])

  const addPurchaseItem = () => {
    setPurchaseItems([...purchaseItems, { name: "", quantity: "", unit: "kg", price: "" }])
  }

  const removePurchaseItem = (index: number) => {
    setPurchaseItems(purchaseItems.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Inventory Management</h1>
          <p className="text-muted-foreground">Track and manage stock levels</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Items"
          value="156"
          change="8 categories"
          changeType="neutral"
          icon={Package}
          iconColor="text-primary"
        />
        <StatsCard
          title="Total Value"
          value="PKR 245,000"
          change="+5.2% from last month"
          changeType="positive"
          icon={TrendingDown}
          iconColor="text-chart-2"
        />
        <StatsCard
          title="Low Stock Items"
          value="12"
          change="Needs attention"
          changeType="negative"
          icon={AlertTriangle}
          iconColor="text-warning"
        />
        <StatsCard
          title="Out of Stock"
          value="3"
          change="Order required"
          changeType="negative"
          icon={Package}
          iconColor="text-destructive"
        />
      </div>

      <Tabs defaultValue="items" className="space-y-4">
        <TabsList>
          <TabsTrigger value="items">Inventory Items</TabsTrigger>
          <TabsTrigger value="purchases">Purchase History</TabsTrigger>
        </TabsList>

        {/* Inventory Items Tab */}
        <TabsContent value="items">
          <DataTable
            title="All Items"
            description={`${inventoryItems.length} items in inventory`}
            searchPlaceholder="Search items..."
            totalItems={inventoryItems.length}
            currentPage={1}
            pageSize={10}
            onExport={() => {}}
            onFilter={() => {}}
            actions={
              <Dialog open={isAddPurchaseOpen} onOpenChange={setIsAddPurchaseOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Purchase
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add Inventory Purchase</DialogTitle>
                    <DialogDescription>
                      Record a new inventory purchase with multiple items
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    {/* Vendor Info */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Vendor Name</Label>
                        <Input placeholder="Enter vendor name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Purchase Date</Label>
                        <Input type="date" />
                      </div>
                    </div>

                    {/* Bill Upload */}
                    <div className="space-y-2">
                      <Label>Bill Image (Required)</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          PNG, JPG up to 10MB
                        </p>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Items</Label>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={addPurchaseItem}
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Add Item
                        </Button>
                      </div>
                      {purchaseItems.map((item, index) => (
                        <div
                          key={index}
                          className="grid grid-cols-12 gap-2 items-end p-3 rounded-lg bg-muted/50"
                        >
                          <div className="col-span-4 space-y-1">
                            <Label className="text-xs">Item Name</Label>
                            <Input placeholder="Item name" />
                          </div>
                          <div className="col-span-2 space-y-1">
                            <Label className="text-xs">Quantity</Label>
                            <Input type="number" placeholder="0" />
                          </div>
                          <div className="col-span-2 space-y-1">
                            <Label className="text-xs">Unit</Label>
                            <Select defaultValue="kg">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="kg">kg</SelectItem>
                                <SelectItem value="g">g</SelectItem>
                                <SelectItem value="liter">liter</SelectItem>
                                <SelectItem value="ml">ml</SelectItem>
                                <SelectItem value="pcs">pcs</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="col-span-3 space-y-1">
                            <Label className="text-xs">Price (PKR)</Label>
                            <Input type="number" placeholder="0" />
                          </div>
                          <div className="col-span-1">
                            {purchaseItems.length > 1 && (
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-9 w-9 text-destructive"
                                onClick={() => removePurchaseItem(index)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddPurchaseOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setIsAddPurchaseOpen(false)}>
                      Save Purchase
                    </Button>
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
                    Min Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Price/Unit
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Total Value
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {inventoryItems.map((item) => (
                  <tr key={item.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-sm font-medium text-card-foreground">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Updated {item.lastUpdated}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                      {item.quantity} {item.unit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {item.minStock} {item.unit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                      PKR {item.purchasePrice}/{item.unit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">
                      PKR {item.totalValue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant="outline" className={statusColors[item.status]}>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Pencil className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <History className="h-4 w-4 mr-2" />
                            View History
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DataTable>
        </TabsContent>

        {/* Purchase History Tab */}
        <TabsContent value="purchases">
          <DataTable
            title="Purchase History"
            description="All inventory purchases"
            searchPlaceholder="Search purchases..."
            totalItems={purchaseHistory.length}
            currentPage={1}
            pageSize={10}
            onExport={() => {}}
            onFilter={() => {}}
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Purchase ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Vendor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Items
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Bill
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {purchaseHistory.map((purchase) => (
                  <tr key={purchase.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">
                      {purchase.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                      {purchase.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-card-foreground">
                      {purchase.vendor}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {purchase.items} items
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-card-foreground">
                      {purchase.total}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {purchase.billImage ? (
                        <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                          Attached
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                          Missing
                        </Badge>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DataTable>
        </TabsContent>
      </Tabs>
    </div>
  )
}
