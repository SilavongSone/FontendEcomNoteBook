import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingCart, Package, AlertCircle, LucideIcon, ShoppingCartIcon } from "lucide-react";

export const metadata = {
  title: "Admin Dashboard | NotebookPro",
  description: "Manage products, orders, and suppliers easily.",
};

interface Stat {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  gradient: string;
}

interface Order {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: "Delivered" | "Shipped" | "Processing" | "Pending";
}

const stats: Stat[] = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1% from last month",
    icon: DollarSign,
    gradient: "from-primary to-primary/80",
  },
  {
    title: "Orders",
    value: "2,350",
    change: "+180 from last month",
    icon: ShoppingCartIcon,
    gradient: "from-blue-500 to-blue-400",
  },
  {
    title: "Products",
    value: "1,234",
    change: "456 in stock",
    icon: Package,
    gradient: "from-primary to-primary/80",
  },
  {
    title: "Low Stock Alerts",
    value: "12",
    change: "Requires attention",
    icon: AlertCircle,
    gradient: "from-destructive to-destructive/80",
  },
];

const recentOrders: Order[] = [
  { id: "ORD-001", customer: "John Doe", product: "A4 Spiral Notebook", amount: "$24.99", status: "Delivered" },
  { id: "ORD-002", customer: "Jane Smith", product: "Leather Journal", amount: "$45.00", status: "Shipped" },
  { id: "ORD-003", customer: "Bob Johnson", product: "Dotted Notebook Set", amount: "$32.50", status: "Processing" },
  { id: "ORD-004", customer: "Alice Brown", product: "A5 Grid Notebook", amount: "$18.99", status: "Pending" },
];

const getStatusClasses = (status: Order["status"]): string => {
  switch (status) {
    case "Delivered":
      return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
    case "Shipped":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
    case "Processing":
      return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
    case "Pending":
      return "bg-muted text-muted-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export default function AdminPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s your business overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden border-border shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg bg-linear-to-br ${stat.gradient}`}>
                <stat.icon className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card className="border-border shadow-sm">
        <CardHeader>
          <CardTitle className="text-foreground">Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">{order.customer}</p>
                  <p className="text-xs text-muted-foreground">{order.id} • {order.product}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-foreground">{order.amount}</span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusClasses(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
