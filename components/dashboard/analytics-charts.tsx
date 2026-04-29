"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"

const salesData = [
  { name: "Mon", sales: 12500, orders: 45 },
  { name: "Tue", sales: 15800, orders: 52 },
  { name: "Wed", sales: 18200, orders: 61 },
  { name: "Thu", sales: 14500, orders: 48 },
  { name: "Fri", sales: 22000, orders: 78 },
  { name: "Sat", sales: 28500, orders: 95 },
  { name: "Sun", sales: 24000, orders: 82 },
]

const inventoryUsageData = [
  { name: "Chicken", usage: 45, cost: 12000 },
  { name: "Rice", usage: 30, cost: 4500 },
  { name: "Oil", usage: 25, cost: 3200 },
  { name: "Spices", usage: 15, cost: 2800 },
  { name: "Vegetables", usage: 35, cost: 5500 },
]

const wastageData = [
  { name: "Mon", wastage: 1200 },
  { name: "Tue", wastage: 800 },
  { name: "Wed", wastage: 1500 },
  { name: "Thu", wastage: 600 },
  { name: "Fri", wastage: 900 },
  { name: "Sat", wastage: 1100 },
  { name: "Sun", wastage: 700 },
]

const categoryData = [
  { name: "Main Course", value: 45, color: "var(--chart-1)" },
  { name: "Appetizers", value: 20, color: "var(--chart-2)" },
  { name: "Beverages", value: 15, color: "var(--chart-3)" },
  { name: "Desserts", value: 12, color: "var(--chart-4)" },
  { name: "Others", value: 8, color: "var(--chart-5)" },
]

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-popover p-3 shadow-lg">
        <p className="text-sm font-medium text-popover-foreground">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm text-muted-foreground">
            {entry.name}: {typeof entry.value === "number" ? entry.value.toLocaleString() : entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function SalesChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Sales Analytics</h3>
        <p className="text-sm text-muted-foreground">Daily sales performance</p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={salesData}>
            <defs>
              <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="name" className="text-xs" tick={{ fill: "var(--muted-foreground)" }} />
            <YAxis className="text-xs" tick={{ fill: "var(--muted-foreground)" }} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="var(--chart-1)"
              strokeWidth={2}
              fill="url(#salesGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function OrdersChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Daily Orders</h3>
        <p className="text-sm text-muted-foreground">Order volume by day</p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="name" className="text-xs" tick={{ fill: "var(--muted-foreground)" }} />
            <YAxis className="text-xs" tick={{ fill: "var(--muted-foreground)" }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="orders" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function InventoryUsageChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Inventory Usage</h3>
        <p className="text-sm text-muted-foreground">Top consumed items</p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={inventoryUsageData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis type="number" className="text-xs" tick={{ fill: "var(--muted-foreground)" }} />
            <YAxis dataKey="name" type="category" className="text-xs" tick={{ fill: "var(--muted-foreground)" }} width={80} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="usage" fill="var(--chart-3)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function WastageChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Wastage Trends</h3>
        <p className="text-sm text-muted-foreground">Daily wastage cost (PKR)</p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={wastageData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="name" className="text-xs" tick={{ fill: "var(--muted-foreground)" }} />
            <YAxis className="text-xs" tick={{ fill: "var(--muted-foreground)" }} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="wastage"
              stroke="var(--destructive)"
              strokeWidth={2}
              dot={{ fill: "var(--destructive)", r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function CategoryDistributionChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Sales by Category</h3>
        <p className="text-sm text-muted-foreground">Revenue distribution</p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {categoryData.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-muted-foreground">{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
