"use client"

import { useState } from "react"
import { Plus, MoreHorizontal, Pencil, Trash2, Users, Check, X } from "lucide-react"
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
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

const roles = [
  {
    id: 1,
    name: "Admin",
    description: "Full system access with all permissions",
    users: 2,
    color: "primary",
  },
  {
    id: 2,
    name: "Manager",
    description: "Manage orders, inventory, and staff",
    users: 3,
    color: "chart-2",
  },
  {
    id: 3,
    name: "Cashier",
    description: "Process orders and payments",
    users: 4,
    color: "chart-3",
  },
  {
    id: 4,
    name: "Waiter",
    description: "Take and manage table orders",
    users: 8,
    color: "chart-4",
  },
  {
    id: 5,
    name: "Kitchen Staff",
    description: "View and prepare orders",
    users: 6,
    color: "chart-5",
  },
]

const permissions = [
  {
    module: "Dashboard",
    items: [
      { name: "View Analytics", key: "dashboard.analytics" },
      { name: "View Sales Reports", key: "dashboard.sales" },
      { name: "View Inventory Reports", key: "dashboard.inventory" },
    ],
  },
  {
    module: "Orders",
    items: [
      { name: "Create Orders", key: "orders.create" },
      { name: "View Orders", key: "orders.read" },
      { name: "Update Orders", key: "orders.update" },
      { name: "Delete Orders", key: "orders.delete" },
    ],
  },
  {
    module: "Inventory",
    items: [
      { name: "Create Items", key: "inventory.create" },
      { name: "View Items", key: "inventory.read" },
      { name: "Update Items", key: "inventory.update" },
      { name: "Delete Items", key: "inventory.delete" },
    ],
  },
  {
    module: "Products",
    items: [
      { name: "Create Products", key: "products.create" },
      { name: "View Products", key: "products.read" },
      { name: "Update Products", key: "products.update" },
      { name: "Delete Products", key: "products.delete" },
    ],
  },
  {
    module: "Users",
    items: [
      { name: "Create Users", key: "users.create" },
      { name: "View Users", key: "users.read" },
      { name: "Update Users", key: "users.update" },
      { name: "Delete Users", key: "users.delete" },
    ],
  },
  {
    module: "Payments",
    items: [
      { name: "View Payments", key: "payments.read" },
      { name: "Process Payments", key: "payments.process" },
      { name: "Refund Payments", key: "payments.refund" },
    ],
  },
]

// Permissions by role
const rolePermissions: Record<string, string[]> = {
  Admin: permissions.flatMap((p) => p.items.map((i) => i.key)),
  Manager: [
    "dashboard.analytics",
    "dashboard.sales",
    "dashboard.inventory",
    "orders.create",
    "orders.read",
    "orders.update",
    "inventory.create",
    "inventory.read",
    "inventory.update",
    "products.read",
    "products.update",
    "users.read",
    "payments.read",
    "payments.process",
  ],
  Cashier: [
    "orders.create",
    "orders.read",
    "orders.update",
    "products.read",
    "payments.read",
    "payments.process",
  ],
  Waiter: [
    "orders.create",
    "orders.read",
    "orders.update",
    "products.read",
  ],
  "Kitchen Staff": [
    "orders.read",
    "orders.update",
    "inventory.read",
    "products.read",
  ],
}

export default function RolesPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState<string>("Admin")

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Roles & Permissions</h1>
          <p className="text-muted-foreground">
            Define roles and manage access control
          </p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Role
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Role</DialogTitle>
              <DialogDescription>
                Define a new role with custom permissions
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="roleName">Role Name</Label>
                <Input id="roleName" placeholder="Enter role name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="roleDesc">Description</Label>
                <Input id="roleDesc" placeholder="Describe this role" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsCreateOpen(false)}>Create Role</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="roles" className="space-y-6">
        <TabsList>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="permissions">Permissions Matrix</TabsTrigger>
        </TabsList>

        {/* Roles Tab */}
        <TabsContent value="roles" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((role) => (
              <div
                key={role.id}
                className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-card-foreground">{role.name}</h3>
                    <p className="text-sm text-muted-foreground">{role.description}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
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
                <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{role.users} users</span>
                </div>
                <div className="mt-4">
                  <Badge
                    variant="outline"
                    className={cn(
                      `bg-${role.color}/10 text-${role.color} border-${role.color}/20`
                    )}
                  >
                    {rolePermissions[role.name]?.length || 0} permissions
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Permissions Matrix Tab */}
        <TabsContent value="permissions" className="space-y-4">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            {/* Role selector */}
            <div className="p-4 border-b border-border flex flex-wrap gap-2">
              {roles.map((role) => (
                <Button
                  key={role.id}
                  variant={selectedRole === role.name ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedRole(role.name)}
                >
                  {role.name}
                </Button>
              ))}
            </div>

            {/* Permissions table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Module
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Permission
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Access
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {permissions.map((module) =>
                    module.items.map((item, idx) => (
                      <tr key={item.key} className="hover:bg-muted/50 transition-colors">
                        {idx === 0 && (
                          <td
                            className="px-6 py-3 text-sm font-medium text-card-foreground bg-muted/30"
                            rowSpan={module.items.length}
                          >
                            {module.module}
                          </td>
                        )}
                        <td className="px-6 py-3 text-sm text-card-foreground">
                          {item.name}
                        </td>
                        <td className="px-6 py-3 text-center">
                          <div className="flex justify-center">
                            <Checkbox
                              checked={rolePermissions[selectedRole]?.includes(item.key)}
                              className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                            />
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* CRUD Legend */}
            <div className="p-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">Permission types:</p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-success" />
                  <span className="text-sm">Create</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-chart-2" />
                  <span className="text-sm">Read</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <span className="text-sm">Update</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <span className="text-sm">Delete</span>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
