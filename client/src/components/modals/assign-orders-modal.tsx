import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface AssignOrdersModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AssignOrdersModal({ open, onOpenChange }: AssignOrdersModalProps) {
  const [selectedPersonnelId, setSelectedPersonnelId] = useState("");
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: personnel, isLoading: personnelLoading } = useQuery({
    queryKey: ["/api/delivery-personnel"],
    queryFn: () => api.getDeliveryPersonnel(),
    enabled: open,
  });

  const { data: pendingOrders, isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/orders", { status: "pending" }],
    queryFn: () => api.getOrders({ status: "pending" }),
    enabled: open,
  });

  const assignOrdersMutation = useMutation({
    mutationFn: ({ orderIds, personnelId }: { orderIds: string[]; personnelId: string }) =>
      api.assignOrders(orderIds, personnelId),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/orders/stats"] });
      toast({
        title: "Success",
        description: result.message,
      });
      setSelectedOrderIds([]);
      setSelectedPersonnelId("");
      onOpenChange(false);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to assign orders",
        variant: "destructive",
      });
    },
  });

  const handleOrderToggle = (orderId: string, checked: boolean) => {
    if (checked) {
      setSelectedOrderIds(prev => [...prev, orderId]);
    } else {
      setSelectedOrderIds(prev => prev.filter(id => id !== orderId));
    }
  };

  const handleAssign = () => {
    if (selectedOrderIds.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one order to assign",
        variant: "destructive",
      });
      return;
    }
    
    if (!selectedPersonnelId) {
      toast({
        title: "Error",
        description: "Please select delivery personnel",
        variant: "destructive",
      });
      return;
    }
    
    assignOrdersMutation.mutate({
      orderIds: selectedOrderIds,
      personnelId: selectedPersonnelId,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="assign-orders-modal">
        <DialogHeader>
          <DialogTitle>Assign Orders to Delivery Personnel</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Delivery Personnel Selection */}
          <div>
            <Label htmlFor="personnel-select">Select Delivery Personnel</Label>
            <Select value={selectedPersonnelId} onValueChange={setSelectedPersonnelId}>
              <SelectTrigger className="mt-2" data-testid="select-delivery-personnel">
                <SelectValue placeholder="Choose Personnel" />
              </SelectTrigger>
              <SelectContent>
                {personnelLoading ? (
                  <SelectItem value="" disabled>Loading personnel...</SelectItem>
                ) : personnel?.length === 0 ? (
                  <SelectItem value="" disabled>No personnel available</SelectItem>
                ) : (
                  personnel?.map((person) => (
                    <SelectItem key={person.id} value={person.id}>
                      {person.name} - {person.route}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Pending Orders for Assignment */}
          <div>
            <h3 className="text-lg font-medium text-foreground mb-4">Pending Orders</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {ordersLoading ? (
                <p className="text-muted-foreground text-center py-4">Loading orders...</p>
              ) : !pendingOrders || pendingOrders.length === 0 ? (
                <p className="text-muted-foreground text-center py-4" data-testid="no-pending-orders">
                  No pending orders available for assignment
                </p>
              ) : (
                pendingOrders.map((order) => (
                  <div 
                    key={order.id} 
                    className="flex items-center justify-between p-4 bg-muted rounded-lg"
                    data-testid={`pending-order-${order.trackingNumber}`}
                  >
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        checked={selectedOrderIds.includes(order.id)}
                        onCheckedChange={(checked) => handleOrderToggle(order.id, checked as boolean)}
                        data-testid={`checkbox-order-${order.trackingNumber}`}
                      />
                      <div>
                        <p className="font-medium text-foreground">{order.trackingNumber}</p>
                        <p className="text-sm text-muted-foreground">
                          {order.senderAddress.split(',').pop()?.trim()} → {order.receiverAddress.split(',').pop()?.trim()}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {order.weight} kg • {order.serviceType} delivery
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{order.senderName}</p>
                      <p className="text-xs text-muted-foreground">{order.senderPhone}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-border">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              data-testid="button-cancel-assign"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleAssign}
              disabled={assignOrdersMutation.isPending || selectedOrderIds.length === 0 || !selectedPersonnelId}
              className="bg-primary hover:bg-red-700 text-primary-foreground"
              data-testid="button-confirm-assign"
            >
              {assignOrdersMutation.isPending 
                ? "Assigning..." 
                : `Assign Selected Orders (${selectedOrderIds.length})`
              }
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
