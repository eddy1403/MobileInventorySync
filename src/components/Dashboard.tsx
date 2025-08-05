import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  BarChart,
  QrCode,
  Search,
  FileText,
  Package,
  ArrowUpDown,
  Clock,
  AlertCircle,
} from "lucide-react";
import SyncStatus from "./SyncStatus";

interface DashboardProps {
  userRole?: "Admin" | "Manager" | "Staff";
  username?: string;
}

const Dashboard = ({
  userRole = "Staff",
  username = "User",
}: DashboardProps) => {
  const [inventorySummary, setInventorySummary] = useState({
    totalItems: 1245,
    lowStock: 32,
    outOfStock: 8,
    recentlyUpdated: 56,
  });

  const [recentActivities, setRecentActivities] = useState([
    {
      id: 1,
      action: "Item Updated",
      item: "Laptop Charger",
      user: "John Doe",
      timestamp: "10 min ago",
    },
    {
      id: 2,
      action: "Item Added",
      item: "USB Cable",
      user: "Jane Smith",
      timestamp: "25 min ago",
    },
    {
      id: 3,
      action: "Quantity Changed",
      item: "Wireless Mouse",
      user: "Mike Johnson",
      timestamp: "1 hour ago",
    },
    {
      id: 4,
      action: "Item Moved",
      item: "Monitor Stand",
      user: "Sarah Williams",
      timestamp: "2 hours ago",
    },
    {
      id: 5,
      action: "Item Deleted",
      item: "Keyboard Cover",
      user: "Alex Brown",
      timestamp: "3 hours ago",
    },
  ]);

  const [categoryStats, setCategoryStats] = useState([
    { category: "Electronics", count: 450, value: 125000 },
    { category: "Office Supplies", count: 320, value: 45000 },
    { category: "Furniture", count: 85, value: 210000 },
    { category: "Networking", count: 210, value: 180000 },
    { category: "Accessories", count: 180, value: 32000 },
  ]);

  // Simulate loading data
  useEffect(() => {
    // In a real app, this would fetch data from an API
    console.log("Dashboard loaded for", userRole);
  }, [userRole]);

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="flex items-center justify-between p-4 border-b">
        <div>
          <h1 className="text-2xl font-bold">Inventory Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {username}</p>
        </div>
        <div className="flex items-center gap-4">
          <Badge
            variant={
              userRole === "Admin"
                ? "destructive"
                : userRole === "Manager"
                  ? "secondary"
                  : "default"
            }
          >
            {userRole}
          </Badge>
          <SyncStatus />
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-auto">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {inventorySummary.totalItems}
              </div>
              <p className="text-xs text-muted-foreground">
                items in inventory
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-500">
                {inventorySummary.lowStock}
              </div>
              <p className="text-xs text-muted-foreground">
                items need attention
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Out of Stock
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                {inventorySummary.outOfStock}
              </div>
              <p className="text-xs text-muted-foreground">items to reorder</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Recently Updated
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">
                {inventorySummary.recentlyUpdated}
              </div>
              <p className="text-xs text-muted-foreground">
                in the last 24 hours
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="activities">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="activities">Recent Activities</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
          </TabsList>

          <TabsContent value="activities" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>
                  Latest inventory changes and updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-full bg-primary/10">
                            <Clock className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{activity.action}</p>
                            <p className="text-sm text-muted-foreground">
                              {activity.item} by {activity.user}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {activity.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View All Activities
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Inventory by Category</CardTitle>
                <CardDescription>
                  Distribution of items across categories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-4">
                    {categoryStats.map((category, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">
                            {category.category}
                          </span>
                          <span className="text-sm">
                            {category.count} items
                          </span>
                        </div>
                        <Progress
                          value={
                            (category.count / inventorySummary.totalItems) * 100
                          }
                        />
                        <p className="text-xs text-muted-foreground text-right">
                          Estimated value: ${category.value.toLocaleString()}
                        </p>
                        {index < categoryStats.length - 1 && (
                          <Separator className="my-2" />
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View Detailed Report
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>System Alerts</CardTitle>
                <CardDescription>Issues requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 p-3 border rounded-md bg-amber-50 border-amber-200">
                      <AlertCircle className="w-5 h-5 text-amber-500" />
                      <div>
                        <p className="font-medium">Low Stock Alert</p>
                        <p className="text-sm">
                          32 items are running low on stock
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 border rounded-md bg-red-50 border-red-200">
                      <AlertCircle className="w-5 h-5 text-red-500" />
                      <div>
                        <p className="font-medium">Out of Stock Alert</p>
                        <p className="text-sm">
                          8 items are completely out of stock
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 border rounded-md bg-blue-50 border-blue-200">
                      <AlertCircle className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Sync Warning</p>
                        <p className="text-sm">
                          Last sync was more than 1 hour ago
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Resolve All Alerts
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-4 p-4 border-t bg-muted/20">
        <Button
          variant="ghost"
          className="flex flex-col items-center gap-1 h-auto py-3"
        >
          <QrCode className="w-5 h-5" />
          <span className="text-xs">Scan</span>
        </Button>
        <Button
          variant="ghost"
          className="flex flex-col items-center gap-1 h-auto py-3"
        >
          <Search className="w-5 h-5" />
          <span className="text-xs">Search</span>
        </Button>
        <Button
          variant="ghost"
          className="flex flex-col items-center gap-1 h-auto py-3"
        >
          <Package className="w-5 h-5" />
          <span className="text-xs">Items</span>
        </Button>
        <Button
          variant="ghost"
          className="flex flex-col items-center gap-1 h-auto py-3"
        >
          <FileText className="w-5 h-5" />
          <span className="text-xs">Reports</span>
        </Button>
      </div>
    </div>
  );
};

export default Dashboard;
