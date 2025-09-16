
import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Package, MapPin, Plus, Edit } from "lucide-react";
import OrderStatusBadge from "@/components/order-status-badge";
import { useToast } from "@/hooks/use-toast";
import type { Order, TrackingEvent, OrderStatus } from "@shared/schema";
import Navigation from "@/components/navigation";

export default function AdminTracking() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingResult, setTrackingResult] = useState<{
    order: Order;
    events: TrackingEvent[];
  } | null>(null);
  
  // New tracking event form
  const [newEventStatus, setNewEventStatus] = useState<OrderStatus>("processing");
  const [newEventLocation, setNewEventLocation] = useState("");
  const [newEventDescription, setNewEventDescription] = useState("");

  const { toast } = useToast();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const number = urlParams.get('number');
    if (number) {
      setTrackingNumber(number);
      trackMutation.mutate(number);
    }
  }, []);

  const trackMutation = useMutation({
    mutationFn: (trackingNumber: string) => api.trackPackage(trackingNumber),
    onSuccess: (data) => {
      setTrackingResult(data);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to track package",
        variant: "destructive",
      });
      setTrackingResult(null);
    },
  });

  const addEventMutation = useMutation({
    mutationFn: (eventData: { orderId: string; status: OrderStatus; location: string; description: string }) => 
      fetch(`/api/orders/${eventData.orderId}/tracking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventData),
      }).then(res => res.json()),
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Tracking event added successfully",
      });
      // Refresh tracking data
      if (trackingNumber) {
        trackMutation.mutate(trackingNumber);
      }
      // Reset form
      setNewEventStatus("processing");
      setNewEventLocation("");
      setNewEventDescription("");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to add tracking event",
        variant: "destructive",
      });
    },
  });

  const updateOrderMutation = useMutation({
    mutationFn: ({ orderId, status }: { orderId: string; status: OrderStatus }) =>
      fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      }).then(res => res.json()),
    onSuccess: () => {
      toast({
        title: "Success", 
        description: "Order status updated successfully",
      });
      // Refresh tracking data
      if (trackingNumber) {
        trackMutation.mutate(trackingNumber);
      }
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update order status",
        variant: "destructive",
      });
    },
  });

  const handleTrack = () => {
    if (!trackingNumber.trim()) {
      toast({
        title: "Error",
        description: "Please enter a tracking number",
        variant: "destructive",
      });
      return;
    }
    trackMutation.mutate(trackingNumber.trim());
  };

  const handleAddEvent = () => {
    if (!trackingResult || !newEventDescription.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    addEventMutation.mutate({
      orderId: trackingResult.order.id,
      status: newEventStatus,
      location: newEventLocation.trim(),
      description: newEventDescription.trim(),
    });
  };

  const handleStatusUpdate = (newStatus: OrderStatus) => {
    if (!trackingResult) return;
    
    updateOrderMutation.mutate({
      orderId: trackingResult.order.id,
      status: newStatus,
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return "✓";
      case "in-transit":
        return "🚛";
      case "processing":
        return "📦";
      default:
        return "📍";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation isAdminView={true} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Admin Tracking Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Admin Package Tracking
          </h2>
          <p className="text-muted-foreground">Track and manage package status with administrative controls</p>
        </div>

        {/* Tracking Search */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Enter tracking number (e.g., LBC-2024-000001)"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleTrack()}
                  className="text-lg"
                />
              </div>
              <Button
                onClick={handleTrack}
                disabled={trackMutation.isPending}
                className="bg-primary hover:bg-red-700 text-primary-foreground px-8 py-3"
              >
                <Search className="w-5 h-5 mr-2" />
                {trackMutation.isPending ? "Tracking..." : "Track Package"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tracking Results */}
        {trackingResult && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Package Information & Admin Controls */}
            <div className="lg:col-span-2 space-y-6">
              {/* Package Information */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <Package className="w-5 h-5" />
                      <span>Package Information</span>
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <OrderStatusBadge status={trackingResult.order.status} />
                      <Select
                        value={trackingResult.order.status}
                        onValueChange={(value: OrderStatus) => handleStatusUpdate(value)}
                      >
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="processing">Processing</SelectItem>
                          <SelectItem value="in-transit">In Transit</SelectItem>
                          <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                          <SelectItem value="delivered">Delivered</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Tracking Number</p>
                        <p className="font-mono font-medium text-primary">
                          {trackingResult.order.trackingNumber}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Service Type</p>
                        <p className="text-foreground capitalize">{trackingResult.order.serviceType} Delivery</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Weight</p>
                        <p className="text-foreground">{trackingResult.order.weight} kg</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Priority</p>
                        <p className="text-foreground capitalize">{trackingResult.order.priority || 'Normal'}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Sender</p>
                        <p className="text-foreground">{trackingResult.order.senderName}</p>
                        <p className="text-sm text-muted-foreground">{trackingResult.order.senderAddress}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Receiver</p>
                        <p className="text-foreground">{trackingResult.order.receiverName}</p>
                        <p className="text-sm text-muted-foreground">{trackingResult.order.receiverAddress}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Total Amount</p>
                        <p className="text-foreground">₱{trackingResult.order.totalAmount}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tracking Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>Tracking History</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-border"></div>
                    
                    {/* Timeline items */}
                    <div className="space-y-6">
                      {trackingResult.events.map((event, index) => (
                        <div key={event.id} className="relative flex items-start space-x-4">
                          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                            index === 0 ? 'bg-primary' : 'bg-green-500'
                          }`}>
                            <span className="text-white text-xs">
                              {getStatusIcon(event.status)}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-foreground capitalize">
                                {event.status.replace('-', ' ')}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(event.timestamp).toLocaleDateString()} • {new Date(event.timestamp).toLocaleTimeString()}
                              </p>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                            {event.location && (
                              <p className="text-xs text-muted-foreground mt-1">{event.location}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Admin Controls Panel */}
            <div className="space-y-6">
              {/* Add New Tracking Event */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Plus className="w-5 h-5" />
                    <span>Add Tracking Event</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Status</label>
                    <Select value={newEventStatus} onValueChange={(value: OrderStatus) => setNewEventStatus(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="processing">Processing</SelectItem>
                        <SelectItem value="in-transit">In Transit</SelectItem>
                        <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Location</label>
                    <Input
                      placeholder="e.g., Manila Hub, Cebu Branch"
                      value={newEventLocation}
                      onChange={(e) => setNewEventLocation(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Description</label>
                    <Textarea
                      placeholder="Describe the tracking event..."
                      value={newEventDescription}
                      onChange={(e) => setNewEventDescription(e.target.value)}
                      rows={3}
                    />
                  </div>
                  
                  <Button
                    onClick={handleAddEvent}
                    disabled={addEventMutation.isPending}
                    className="w-full bg-primary hover:bg-red-700"
                  >
                    {addEventMutation.isPending ? "Adding..." : "Add Event"}
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleStatusUpdate("in-transit")}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Mark as In Transit
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleStatusUpdate("out-for-delivery")}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Mark as Out for Delivery
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleStatusUpdate("delivered")}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Mark as Delivered
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
