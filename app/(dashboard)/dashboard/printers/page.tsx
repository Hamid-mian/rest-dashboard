"use client"

import { useState } from "react"
import {
  Plus,
  Printer,
  MoreHorizontal,
  Pencil,
  Trash2,
  CheckCircle2,
  XCircle,
  Eye,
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
import { Checkbox } from "@/components/ui/checkbox"

const printers = [
  {
    id: 1,
    name: "Kitchen Printer 1",
    ip: "192.168.1.101",
    type: "Thermal",
    status: "Online",
    categories: ["Main Course", "BBQ"],
  },
  {
    id: 2,
    name: "Kitchen Printer 2",
    ip: "192.168.1.102",
    type: "Thermal",
    status: "Online",
    categories: ["Appetizers", "Desserts"],
  },
  {
    id: 3,
    name: "Bar Printer",
    ip: "192.168.1.103",
    type: "Thermal",
    status: "Online",
    categories: ["Beverages"],
  },
  {
    id: 4,
    name: "Cashier Printer",
    ip: "192.168.1.104",
    type: "Thermal",
    status: "Online",
    categories: ["Receipt"],
  },
  {
    id: 5,
    name: "Backup Printer",
    ip: "192.168.1.105",
    type: "Thermal",
    status: "Offline",
    categories: [],
  },
]

const allCategories = [
  "Main Course",
  "BBQ",
  "Appetizers",
  "Beverages",
  "Desserts",
  "Fast Food",
]

export default function PrintersPage() {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [selectedPrinter, setSelectedPrinter] = useState<typeof printers[0] | null>(null)

  const handlePreview = (printer: typeof printers[0]) => {
    setSelectedPrinter(printer)
    setIsPreviewOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Printer Management</h1>
          <p className="text-muted-foreground">Configure kitchen and receipt printers</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Printer
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Printer</DialogTitle>
              <DialogDescription>Configure a new printer for your restaurant</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Printer Name</Label>
                <Input placeholder="e.g., Kitchen Printer 1" />
              </div>
              <div className="space-y-2">
                <Label>IP Address</Label>
                <Input placeholder="192.168.1.xxx" />
              </div>
              <div className="space-y-2">
                <Label>Printer Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="thermal">Thermal Printer</SelectItem>
                    <SelectItem value="dot-matrix">Dot Matrix</SelectItem>
                    <SelectItem value="inkjet">Inkjet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Assign Categories</Label>
                <div className="grid grid-cols-2 gap-2 p-3 rounded-lg border border-border">
                  {allCategories.map((category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox id={category} />
                      <label
                        htmlFor={category}
                        className="text-sm text-card-foreground cursor-pointer"
                      >
                        {category}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsAddOpen(false)}>Add Printer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Printers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {printers.map((printer) => (
          <div
            key={printer.id}
            className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl ${printer.status === "Online" ? "bg-success/10" : "bg-destructive/10"}`}>
                  <Printer className={`h-6 w-6 ${printer.status === "Online" ? "text-success" : "text-destructive"}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-card-foreground">{printer.name}</h3>
                  <p className="text-sm text-muted-foreground">{printer.ip}</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handlePreview(printer)}>
                    <Eye className="h-4 w-4 mr-2" />
                    Print Preview
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Pencil className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2">
                {printer.status === "Online" ? (
                  <CheckCircle2 className="h-4 w-4 text-success" />
                ) : (
                  <XCircle className="h-4 w-4 text-destructive" />
                )}
                <Badge
                  variant="outline"
                  className={
                    printer.status === "Online"
                      ? "bg-success/10 text-success border-success/20"
                      : "bg-destructive/10 text-destructive border-destructive/20"
                  }
                >
                  {printer.status}
                </Badge>
                <span className="text-sm text-muted-foreground">{printer.type}</span>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">Assigned Categories:</p>
                {printer.categories.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {printer.categories.map((cat) => (
                      <Badge key={cat} variant="secondary" className="text-xs">
                        {cat}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground italic">No categories assigned</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Print Preview Dialog */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Kitchen Order Ticket Preview</DialogTitle>
            <DialogDescription>{selectedPrinter?.name}</DialogDescription>
          </DialogHeader>
          <div className="border border-dashed border-border rounded-lg p-4 bg-white text-black font-mono text-sm">
            <div className="text-center border-b border-dashed border-gray-300 pb-2 mb-2">
              <p className="font-bold text-lg">KITCHEN ORDER</p>
              <p className="text-xs">RestoPOS</p>
            </div>
            <div className="space-y-1 text-xs mb-3">
              <div className="flex justify-between">
                <span>Order:</span>
                <span className="font-bold">ORD-001</span>
              </div>
              <div className="flex justify-between">
                <span>Table:</span>
                <span className="font-bold">Table 5</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span>2:30 PM</span>
              </div>
            </div>
            <div className="border-t border-dashed border-gray-300 pt-2 space-y-2">
              <div className="flex justify-between">
                <span>2x Chicken Karahi (Half)</span>
              </div>
              <div className="flex justify-between">
                <span>1x Mutton Biryani (Double)</span>
              </div>
              <div className="flex justify-between">
                <span>4x Naan</span>
              </div>
            </div>
            <div className="border-t border-dashed border-gray-300 mt-3 pt-2 text-xs">
              <p className="font-bold">Notes: Extra spicy, no onions</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPreviewOpen(false)}>
              Close
            </Button>
            <Button onClick={() => setIsPreviewOpen(false)}>
              <Printer className="h-4 w-4 mr-2" />
              Test Print
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
