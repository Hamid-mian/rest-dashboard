"use client"

import { useState } from "react"
import { Plus, MoreHorizontal, Pencil, Trash2, Users, Clock } from "lucide-react"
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
import { cn } from "@/lib/utils"
import { StatsCard } from "@/components/dashboard/stats-card"

const tables = [
  { id: 1, name: "Table 1", capacity: 4, status: "Available", area: "Main Hall" },
  { id: 2, name: "Table 2", capacity: 2, status: "Occupied", area: "Main Hall", order: "ORD-001", time: "45 min" },
  { id: 3, name: "Table 3", capacity: 6, status: "Available", area: "Main Hall" },
  { id: 4, name: "Table 4", capacity: 4, status: "Reserved", area: "Main Hall", reservation: "7:00 PM" },
  { id: 5, name: "Table 5", capacity: 8, status: "Occupied", area: "Main Hall", order: "ORD-005", time: "20 min" },
  { id: 6, name: "Table 6", capacity: 4, status: "Available", area: "Main Hall" },
  { id: 7, name: "Table 7", capacity: 2, status: "Occupied", area: "Patio", order: "ORD-007", time: "30 min" },
  { id: 8, name: "Table 8", capacity: 4, status: "Available", area: "Patio" },
  { id: 9, name: "Table 9", capacity: 6, status: "Reserved", area: "Patio", reservation: "8:30 PM" },
  { id: 10, name: "Table 10", capacity: 4, status: "Available", area: "Patio" },
  { id: 11, name: "VIP 1", capacity: 10, status: "Available", area: "VIP Section" },
  { id: 12, name: "VIP 2", capacity: 12, status: "Occupied", area: "VIP Section", order: "ORD-012", time: "1h 15min" },
]

const statusColors: Record<string, { bg: string; text: string; border: string }> = {
  Available: { bg: "bg-success/20", text: "text-success", border: "border-success/30" },
  Occupied: { bg: "bg-destructive/20", text: "text-destructive", border: "border-destructive/30" },
  Reserved: { bg: "bg-warning/20", text: "text-warning", border: "border-warning/30" },
}

export default function TablesPage() {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [selectedArea, setSelectedArea] = useState<string>("all")

  const filteredTables = selectedArea === "all" 
    ? tables 
    : tables.filter(t => t.area === selectedArea)

  const areas = [...new Set(tables.map(t => t.area))]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Table Management</h1>
          <p className="text-muted-foreground">Monitor and manage restaurant tables</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Table
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Table</DialogTitle>
              <DialogDescription>Create a new table for the restaurant</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Table Name</Label>
                <Input placeholder="e.g., Table 13, VIP 3" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Capacity</Label>
                  <Input type="number" placeholder="4" />
                </div>
                <div className="space-y-2">
                  <Label>Area</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select area" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">Main Hall</SelectItem>
                      <SelectItem value="patio">Patio</SelectItem>
                      <SelectItem value="vip">VIP Section</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsAddOpen(false)}>Add Table</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Tables"
          value="12"
          change="3 areas"
          changeType="neutral"
          icon={Users}
          iconColor="text-primary"
        />
        <StatsCard
          title="Available"
          value={String(tables.filter(t => t.status === "Available").length)}
          change="Ready for seating"
          changeType="positive"
          icon={Users}
          iconColor="text-success"
        />
        <StatsCard
          title="Occupied"
          value={String(tables.filter(t => t.status === "Occupied").length)}
          change="Currently dining"
          changeType="neutral"
          icon={Users}
          iconColor="text-destructive"
        />
        <StatsCard
          title="Reserved"
          value={String(tables.filter(t => t.status === "Reserved").length)}
          change="Upcoming"
          changeType="neutral"
          icon={Clock}
          iconColor="text-warning"
        />
      </div>

      {/* Filter by Area */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={selectedArea === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedArea("all")}
        >
          All Areas
        </Button>
        {areas.map((area) => (
          <Button
            key={area}
            variant={selectedArea === area ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedArea(area)}
          >
            {area}
          </Button>
        ))}
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {filteredTables.map((table) => {
          const colors = statusColors[table.status]
          return (
            <div
              key={table.id}
              className={cn(
                "relative rounded-xl border-2 p-4 transition-all hover:shadow-lg cursor-pointer",
                colors.bg,
                colors.border
              )}
            >
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Pencil className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem>Change Status</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="text-center space-y-2">
                <div
                  className={cn(
                    "w-16 h-16 mx-auto rounded-xl flex items-center justify-center font-bold text-lg",
                    table.status === "Available" && "bg-success/30 text-success",
                    table.status === "Occupied" && "bg-destructive/30 text-destructive",
                    table.status === "Reserved" && "bg-warning/30 text-warning"
                  )}
                >
                  {table.name.replace("Table ", "T").replace("VIP ", "V")}
                </div>
                <div>
                  <p className="font-medium text-card-foreground text-sm">{table.name}</p>
                  <p className="text-xs text-muted-foreground">{table.capacity} seats</p>
                </div>
                <Badge
                  variant="outline"
                  className={cn("text-xs", colors.text, colors.border)}
                >
                  {table.status}
                </Badge>
                {table.order && (
                  <p className="text-xs text-muted-foreground">
                    {table.order} · {table.time}
                  </p>
                )}
                {table.reservation && (
                  <p className="text-xs text-muted-foreground">
                    Reserved: {table.reservation}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-center pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-success/30 border border-success/50" />
          <span className="text-sm text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-destructive/30 border border-destructive/50" />
          <span className="text-sm text-muted-foreground">Occupied</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-warning/30 border border-warning/50" />
          <span className="text-sm text-muted-foreground">Reserved</span>
        </div>
      </div>
    </div>
  )
}
