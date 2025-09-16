import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Package, MapPin } from "lucide-react";
import OrderStatusBadge from "@/components/order-status-badge";
import { useToast } from "@/hooks/use-toast";
import type { Order, TrackingEvent } from "@shared/schema";
import Navigation from "@/components/navigation";

export default function Tracking() {
  const [trackingNumber, setTrackingNumber] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const number = urlParams.get('number');
    if (number) {
      setTrackingNumber(number);
      trackMutation.mutate(number);
    }
  }, []);

  useEffect(() => {
    if (trackingNumber && trackingNumber.startsWith('LBC-')) {
      // Auto-track when tracking number is set programmatically
      const urlParams = new URLSearchParams(window.location.search);
      const number = urlParams.get('number');
      if (number === trackingNumber) {
        // Already handled in first useEffect
        return;
      }
    }
  }, [trackingNumber]);
  const [trackingResult, setTrackingResult] = useState<{
    order: Order;
    events: TrackingEvent[];
  } | null>(null);

  const { toast } = useToast();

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

  const sampleTrackingNumbers = [
    { number: "LBC-2024-000001", status: "In Transit" },
    { number: "LBC-2024-000002", status: "Processing" },
    { number: "LBC-2024-000003", status: "Delivered" },
  ];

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
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Tracking Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="tracking-title">
          Track Your Package
        </h2>
        <p className="text-muted-foreground">Enter your tracking number to see real-time updates</p>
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
                data-testid="input-tracking-number"
              />
            </div>
            <Button
              onClick={handleTrack}
              disabled={trackMutation.isPending}
              className="bg-primary hover:bg-red-700 text-primary-foreground px-8 py-3"
              data-testid="button-track-package"
            >
              <Search className="w-5 h-5 mr-2" />
              {trackMutation.isPending ? "Tracking..." : "Track Package"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tracking Results */}
        {trackingResult && (
          <div className="space-y-6" data-testid="tracking-results">
            {/* Package Information */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Package className="w-5 h-5" />
                    <span>Package Information</span>
                  </CardTitle>
                  <OrderStatusBadge status={trackingResult.order.status} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Tracking Number</p>
                      <p className="font-mono font-medium text-primary" data-testid="tracking-number-display">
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
                      <p className="text-sm font-medium text-muted-foreground">Expected Delivery</p>
                      <p className="text-foreground">
                        {trackingResult.order.estimatedArrival 
                          ? new Date(trackingResult.order.estimatedArrival).toLocaleDateString()
                          : 'TBD'
                        }
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">From</p>
                      <p className="text-foreground">{trackingResult.order.senderAddress}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">To</p>
                      <p className="text-foreground">{trackingResult.order.receiverAddress}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Service</p>
                      <p className="text-foreground capitalize">{trackingResult.order.priority || 'Standard'} Priority</p>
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
                          <p className="text-sm text-muted-foreground" data-testid={`event-time-${index}`}>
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
      )}

      {/* Sample Tracking Numbers */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Try Sample Tracking Numbers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {sampleTrackingNumbers.map((sample) => (
              <Button
                key={sample.number}
                variant="outline"
                className="text-left p-4 h-auto flex flex-col items-start"
                onClick={() => setTrackingNumber(sample.number)}
                data-testid={`sample-tracking-${sample.number}`}
              >
                <p className="font-mono text-sm text-primary">{sample.number}</p>
                <p className="text-xs text-muted-foreground mt-1">{sample.status}</p>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}