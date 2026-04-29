import {
  DollarSign,
  Package,
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle2,
} from "lucide-react"
import { StatsCard } from "@/components/dashboard/stats-card"
import {
  SalesChart,
  OrdersChart,
  InventoryUsageChart,
  WastageChart,
  CategoryDistributionChart,
} from "@/components/dashboard/analytics-charts"
import { RecentOrders } from "@/components/dashboard/recent-orders"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s your restaurant overview.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatsCard
          title="Total Sales"
          value="PKR 135,500"
          change="+12.5% from last week"
          changeType="positive"
          icon={DollarSign}
          iconColor="text-primary"
        />
        <StatsCard
          title="Inventory Cost"
          value="PKR 45,200"
          change="-3.2% from last week"
          changeType="positive"
          icon={Package}
          iconColor="text-chart-2"
        />
        <StatsCard
          title="Wastage Cost"
          value="PKR 6,800"
          change="+8.1% from last week"
          changeType="negative"
          icon={AlertTriangle}
          iconColor="text-destructive"
        />
        <StatsCard
          title="Profit Estimation"
          value="PKR 83,500"
          change="+15.3% from last week"
          changeType="positive"
          icon={TrendingUp}
          iconColor="text-success"
        />
        <StatsCard
          title="Pending Orders"
          value="12"
          change="3 preparing, 9 in queue"
          changeType="neutral"
          icon={Clock}
          iconColor="text-warning"
        />
        <StatsCard
          title="Paid Orders"
          value="461"
          change="This week total"
          changeType="neutral"
          icon={CheckCircle2}
          iconColor="text-primary"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesChart />
        <OrdersChart />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <InventoryUsageChart />
        <WastageChart />
        <CategoryDistributionChart />
      </div>

      {/* Recent Orders */}
      <RecentOrders />
    </div>
  )
}
