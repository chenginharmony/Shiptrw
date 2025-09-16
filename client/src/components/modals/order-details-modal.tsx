import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Truck, Package, Clock, XCircle } from "lucide-react";
import OrderStatusBadge from "@/components/order-status-badge";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { Order } from "@shared/schema";

interface OrderDetailsModalProps {
  order: Order;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function OrderDetailsModal({ order, open, onOpenChange }: OrderDetailsModalProps) {
  const [newStatus, setNewStatus] = useState<string>(order.status);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: trackingEvents, isLoading: eventsLoading } = useQuery({
    queryKey: ["/api/orders", order.id, "tracking"],
    queryFn: () => api.getTrackingEvents(order.id),
    enabled: open,
  });

  const updateOrderMutation = useMutation({
    mutationFn: (updates: { status: "pending" | "processing" | "in-transit" | "delivered" | "cancelled" }) => api.updateOrder(order.id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/orders/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/orders", order.id, "tracking"] });
      toast({
        title: "Success",
        description: "Order status updated successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update order status",
        variant: "destructive",
      });
    },
  });

  const handleStatusUpdate = () => {
    if (newStatus !== order.status) {
      updateOrderMutation.mutate({ status: newStatus as "pending" | "processing" | "in-transit" | "delivered" | "cancelled" });
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="w-4 h-4 text-white" />;
      case "in-transit":
        return <Truck className="w-4 h-4 text-white" />;
      case "processing":
        return <Package className="w-4 h-4 text-white" />;
      case "cancelled":
        return <XCircle className="w-4 h-4 text-white" />;
      default:
        return <Clock className="w-4 h-4 text-white" />;
    }
  };

  const getStatusColor = (status: string, isCurrent: boolean = false) => {
    if (isCurrent) return "bg-primary";

    switch (status) {
      case "delivered":
        return "bg-green-500";
      case "in-transit":
        return "bg-purple-500";
      case "processing":
        return "bg-blue-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const formatDate = (date: string | Date) => {
    const d = new Date(date);
    return {
      date: d.toLocaleDateString(),
      time: d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  };

  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
    }).format(parseFloat(amount));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="order-details-modal">
        <DialogHeader>
          <DialogTitle>Order Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Overview */}
          <div className="flex items-center justify-between" data-testid="order-overview">
            <div>
              <h3 className="text-lg font-medium text-foreground" data-testid="order-tracking-number">
                {order.trackingNumber}
              </h3>
              <p className="text-muted-foreground" data-testid="order-created-date">
                Created on {formatDate(order.createdAt).date} at {formatDate(order.createdAt).time}
              </p>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>

          {/* Sender & Receiver Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Sender Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm" data-testid="sender-info">
                <div>
                  <span className="font-medium">Name:</span> {order.senderName}
                </div>
                <div>
                  <span className="font-medium">Phone:</span> {order.senderPhone}
                </div>
                <div>
                  <span className="font-medium">Address:</span> {order.senderAddress}
                </div>
                {order.senderEmail && (
                  <div>
                    <span className="font-medium">Email:</span> {order.senderEmail}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Receiver Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm" data-testid="receiver-info">
                <div>
                  <span className="font-medium">Name:</span> {order.receiverName}
                </div>
                <div>
                  <span className="font-medium">Phone:</span> {order.receiverPhone}
                </div>
                <div>
                  <span className="font-medium">Address:</span> {order.receiverAddress}
                </div>
                {order.receiverEmail && (
                  <div>
                    <span className="font-medium">Email:</span> {order.receiverEmail}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Package Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Package Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm" data-testid="package-info">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Weight</p>
                  <p className="text-foreground" data-testid="package-weight">{order.weight} kg</p>
                </div>
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Dimensions</p>
                  <p className="text-foreground" data-testid="package-dimensions">
                    {order.dimensions || "Not specified"}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Priority</p>
                  <p className="text-foreground capitalize" data-testid="package-priority">
                    {order.priority === "urgent" ? "🔴 Urgent" : 
                     order.priority === "high" ? "🟡 High" :
                     order.priority === "normal" ? "🟢 Normal" : "🔵 Low"}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Service Type</p>
                  <p className="text-foreground capitalize" data-testid="service-type">
                    {order.serviceType.replace('-', ' ')}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Payment Method</p>
                  <p className="text-foreground capitalize" data-testid="payment-method">
                    {order.paymentMethod}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Fragile</p>
                  <p className="text-foreground" data-testid="package-fragile">
                    {order.fragile === "true" ? "⚠️ Yes" : "No"}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Total Amount</p>
                  <p className="text-foreground font-medium" data-testid="total-amount">
                    {formatCurrency(order.totalAmount)}
                  </p>
                </div>
                {order.codAmount && parseFloat(order.codAmount) > 0 && (
                  <div>
                    <p className="font-medium text-muted-foreground text-sm">COD Amount</p>
                    <p className="text-foreground font-medium" data-testid="cod-amount">
                      {formatCurrency(order.codAmount)}
                    </p>
                  </div>
                )}
                {order.insuranceValue && parseFloat(order.insuranceValue) > 0 && (
                  <div>
                    <p className="font-medium text-muted-foreground text-sm">Insurance Value</p>
                    <p className="text-foreground font-medium" data-testid="insurance-value">
                      {formatCurrency(order.insuranceValue)}
                    </p>
                  </div>
                )}
              </div>

              {order.packageDescription && (
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Package Description</p>
                  <p className="text-foreground text-sm" data-testid="package-description">
                    {order.packageDescription}
                  </p>
                </div>
              )}

              {order.specialInstructions && (
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Special Instructions</p>
                  <p className="text-foreground text-sm" data-testid="special-instructions">
                    {order.specialInstructions}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Scheduling and Assignment */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Scheduling & Assignment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Officer in Charge</p>
                  <p className="text-foreground" data-testid="officer-in-charge">
                    {order.officerInCharge || "Not assigned"}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-muted-foreground text-sm">Assigned Personnel</p>
                  <p className="text-foreground" data-testid="assigned-to">
                    {order.assignedTo || "Not assigned"}
                  </p>
                </div>
                {order.pickupDate && (
                  <div>
                    <p className="font-medium text-muted-foreground text-sm">Pickup Date</p>
                    <p className="text-foreground" data-testid="pickup-date">
                      {formatDate(order.pickupDate).date} at {formatDate(order.pickupDate).time}
                    </p>
                  </div>
                )}
                {order.estimatedArrival && (
                  <div>
                    <p className="font-medium text-muted-foreground text-sm">Estimated Arrival</p>
                    <p className="text-foreground" data-testid="estimated-arrival">
                      {formatDate(order.estimatedArrival).date} at {formatDate(order.estimatedArrival).time}
                    </p>
                  </div>
                )}
                {order.actualArrival && (
                  <div>
                    <p className="font-medium text-muted-foreground text-sm">Actual Arrival</p>
                    <p className="text-foreground" data-testid="actual-arrival">
                      {formatDate(order.actualArrival).date} at {formatDate(order.actualArrival).time}
                    </p>
                  </div>
                )}
                {order.deliveryDate && (
                  <div>
                    <p className="font-medium text-muted-foreground text-sm">Delivery Date</p>
                    <p className="text-foreground" data-testid="delivery-date">
                      {formatDate(order.deliveryDate).date} at {formatDate(order.deliveryDate).time}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Notes and Comments */}
          {(order.internalNotes || order.customerNotes) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Notes & Comments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {order.customerNotes && (
                  <div>
                    <p className="font-medium text-muted-foreground text-sm">Customer Notes</p>
                    <p className="text-foreground text-sm" data-testid="customer-notes">
                      {order.customerNotes}
                    </p>
                  </div>
                )}
                {order.internalNotes && (
                  <div>
                    <p className="font-medium text-muted-foreground text-sm">Internal Notes</p>
                    <p className="text-foreground text-sm" data-testid="internal-notes">
                      {order.internalNotes}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Tracking History */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tracking History</CardTitle>
            </CardHeader>
            <CardContent>
              {eventsLoading ? (
                <div className="text-center py-4" data-testid="loading-events">
                  <p className="text-muted-foreground">Loading tracking events...</p>
                </div>
              ) : !trackingEvents || trackingEvents.length === 0 ? (
                <div className="text-center py-4" data-testid="no-events">
                  <p className="text-muted-foreground">No tracking events available</p>
                </div>
              ) : (
                <div className="relative" data-testid="tracking-timeline">
                  {/* Timeline line */}
                  <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-border"></div>

                  {/* Timeline items */}
                  <div className="space-y-6">
                    {trackingEvents.map((event, index) => {
                      const { date, time } = formatDate(event.timestamp);
                      const isCurrent = index === 0;

                      return (
                        <div key={event.id} className="relative flex items-start space-x-4">
                          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                            getStatusColor(event.status, isCurrent)
                          }`}>
                            {getStatusIcon(event.status)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-foreground capitalize">
                                {event.status.replace('-', ' ')}
                              </p>
                              <p className="text-sm text-muted-foreground" data-testid={`event-timestamp-${index}`}>
                                {date} • {time}
                              </p>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                            {event.location && (
                              <p className="text-xs text-muted-foreground mt-1">{event.location}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Status Update Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Update Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <Select value={newStatus} onValueChange={setNewStatus}>
                    <SelectTrigger data-testid="select-new-status">
                      <SelectValue placeholder="Select new status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="in-transit">In Transit</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleStatusUpdate}
                  disabled={updateOrderMutation.isPending || newStatus === order.status}
                  className="bg-primary hover:bg-red-700 text-primary-foreground"
                  data-testid="button-update-status"
                >
                  {updateOrderMutation.isPending ? "Updating..." : "Update Status"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end space-x-4 pt-4 border-t border-border">
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              data-testid="button-close-modal"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}