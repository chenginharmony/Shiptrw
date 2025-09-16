import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Truck, CheckCircle, Clock, Plus, Search, BarChart3, Users } from "lucide-react";
import OrderStatusBadge from "@/components/order-status-badge";
import CreateOrderModal from "@/components/modals/create-order-modal";
import AssignOrdersModal from "@/components/modals/assign-orders-modal";
import { useState } from "react";
import { Link } from "wouter";

export default function Dashboard() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/orders/stats"],
    queryFn: () => api.getOrderStats(),
  });

  const { data: recentOrders, isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/orders"],
    queryFn: () => api.getOrders(),
  });

  if (statsLoading || ordersLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-card rounded-lg p-6">
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const recentOrdersData = recentOrders?.slice(0, 3) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Dashboard Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="dashboard-title">
          Dashboard Overview
        </h2>
        <p className="text-muted-foreground" data-testid="dashboard-subtitle">
          Manage your shipping operations efficiently
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Orders</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-total-orders">
                  {stats?.total || 0}
                </p>
                <p className="text-green-600 text-xs mt-1">+12% from last month</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">In Transit</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-in-transit">
                  {stats?.inTransit || 0}
                </p>
                <p className="text-blue-600 text-xs mt-1">Active shipments</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Truck className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Delivered Today</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-delivered">
                  {stats?.delivered || 0}
                </p>
                <p className="text-green-600 text-xs mt-1">On-time delivery</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Pending Orders</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-pending">
                  {stats?.pending || 0}
                </p>
                <p className="text-yellow-600 text-xs mt-1">Requires attention</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="recent-orders-title">Recent Orders</CardTitle>
            <p className="text-muted-foreground text-sm">Latest shipping requests</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrdersData.length === 0 ? (
                <p className="text-muted-foreground text-center py-4" data-testid="no-recent-orders">
                  No recent orders found
                </p>
              ) : (
                recentOrdersData.map((order) => (
                  <div 
                    key={order.id} 
                    className="flex items-center justify-between p-4 bg-muted rounded-lg"
                    data-testid={`recent-order-${order.trackingNumber}`}
                  >
                    <div>
                      <p className="font-medium text-foreground">{order.trackingNumber}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.senderAddress.split(',').pop()?.trim()} → {order.receiverAddress.split(',').pop()?.trim()}
                      </p>
                      <p className="text-xs text-muted-foreground">{order.senderName}</p>
                    </div>
                    <OrderStatusBadge status={order.status} />
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="quick-actions-title">Quick Actions</CardTitle>
            <p className="text-muted-foreground text-sm">Frequently used functions</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={() => setShowCreateModal(true)}
                className="flex flex-col items-center p-4 h-auto bg-primary hover:bg-red-700 text-primary-foreground"
                data-testid="button-new-order"
              >
                <Plus className="w-8 h-8 mb-2" />
                <span className="text-sm font-medium">New Order</span>
              </Button>
              
              <Link href="/tracking">
                <Button
                  variant="secondary"
                  className="flex flex-col items-center p-4 h-auto w-full"
                  data-testid="button-track-order"
                >
                  <Search className="w-8 h-8 mb-2" />
                  <span className="text-sm font-medium">Track Order</span>
                </Button>
              </Link>
              
              <Link href="/reports">
                <Button
                  variant="secondary"
                  className="flex flex-col items-center p-4 h-auto w-full"
                  data-testid="button-reports"
                >
                  <BarChart3 className="w-8 h-8 mb-2" />
                  <span className="text-sm font-medium">Reports</span>
                </Button>
              </Link>
              
              <Button
                onClick={() => setShowAssignModal(true)}
                variant="secondary"
                className="flex flex-col items-center p-4 h-auto"
                data-testid="button-assign-orders"
              >
                <Users className="w-8 h-8 mb-2" />
                <span className="text-sm font-medium">Assign Orders</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <CreateOrderModal open={showCreateModal} onOpenChange={setShowCreateModal} />
      <AssignOrdersModal open={showAssignModal} onOpenChange={setShowAssignModal} />
    </div>
  );
}
