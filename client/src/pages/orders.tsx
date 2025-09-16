import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Eye, Edit, RotateCcw } from "lucide-react";
import OrderStatusBadge from "@/components/order-status-badge";
import CreateOrderModal from "@/components/modals/create-order-modal";
import OrderDetailsModal from "@/components/modals/order-details-modal";
import { useToast } from "@/hooks/use-toast";
import type { Order } from "@shared/schema";

export default function Orders() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    dateFrom: "",
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: orders, isLoading } = useQuery({
    queryKey: ["/api/orders", filters],
    queryFn: () => api.getOrders(filters.status !== "all" ? filters : { ...filters, status: undefined }),
  });

  const updateOrderMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: any }) => 
      api.updateOrder(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/orders/stats"] });
      toast({
        title: "Success",
        description: "Order updated successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update order",
        variant: "destructive",
      });
    },
  });

  const handleStatusUpdate = (order: Order) => {
    const statusOptions = ["pending", "processing", "in-transit", "delivered", "cancelled"];
    const currentIndex = statusOptions.indexOf(order.status);
    const nextStatus = statusOptions[Math.min(currentIndex + 1, statusOptions.length - 1)];
    
    if (nextStatus !== order.status) {
      updateOrderMutation.mutate({
        id: order.id,
        updates: { status: nextStatus },
      });
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="h-32 bg-gray-200 rounded mb-8"></div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Orders Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="orders-title">
            Order Management
          </h2>
          <p className="text-muted-foreground">Create, update, and manage shipping orders</p>
        </div>
        <Button
          onClick={() => setShowCreateModal(true)}
          className="bg-primary hover:bg-red-700 text-primary-foreground"
          data-testid="button-create-order"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create New Order
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="search">Search Orders</Label>
              <Input
                id="search"
                placeholder="Enter tracking number or customer name"
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                data-testid="input-search-orders"
              />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select value={filters.status} onValueChange={(value) => handleFilterChange("status", value)}>
                <SelectTrigger data-testid="select-status-filter">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="in-transit">In Transit</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="dateFrom">Date From</Label>
              <Input
                id="dateFrom"
                type="date"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange("dateFrom", e.target.value)}
                data-testid="input-date-from"
              />
            </div>
            <div className="flex items-end">
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => setFilters({ search: "", status: "all", dateFrom: "" })}
                data-testid="button-clear-filters"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left py-4 px-6 font-medium text-foreground">Tracking Number</th>
                <th className="text-left py-4 px-6 font-medium text-foreground">Customer</th>
                <th className="text-left py-4 px-6 font-medium text-foreground">Route</th>
                <th className="text-left py-4 px-6 font-medium text-foreground">Status</th>
                <th className="text-left py-4 px-6 font-medium text-foreground">Date Created</th>
                <th className="text-left py-4 px-6 font-medium text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {!orders || orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground" data-testid="no-orders-message">
                    No orders found
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr 
                    key={order.id} 
                    className="hover:bg-muted/50 transition-colors duration-200"
                    data-testid={`order-row-${order.trackingNumber}`}
                  >
                    <td className="py-4 px-6">
                      <span className="font-mono text-sm font-medium text-primary">
                        {order.trackingNumber}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-medium text-foreground">{order.senderName}</p>
                        <p className="text-sm text-muted-foreground">{order.senderPhone}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {order.senderAddress.split(',').pop()?.trim()}
                        </p>
                        <div className="flex items-center space-x-1 text-muted-foreground">
                          <span>↓</span>
                        </div>
                        <p className="text-sm font-medium text-foreground">
                          {order.receiverAddress.split(',').pop()?.trim()}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm text-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                          data-testid={`button-view-${order.trackingNumber}`}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleStatusUpdate(order)}
                          disabled={updateOrderMutation.isPending}
                          data-testid={`button-update-status-${order.trackingNumber}`}
                        >
                          <RotateCcw className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {orders && orders.length > 0 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-border">
            <div className="text-sm text-muted-foreground">
              Showing {orders.length} results
            </div>
          </div>
        )}
      </Card>

      {/* Modals */}
      <CreateOrderModal open={showCreateModal} onOpenChange={setShowCreateModal} />
      {selectedOrder && (
        <OrderDetailsModal 
          order={selectedOrder} 
          open={!!selectedOrder} 
          onOpenChange={() => setSelectedOrder(null)} 
        />
      )}
    </div>
  );
}
