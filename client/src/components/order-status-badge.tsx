import { cn } from "@/lib/utils";

interface OrderStatusBadgeProps {
  status: string;
  className?: string;
}

export default function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  const getStatusClass = (status: string) => {
    switch (status) {
      case "pending":
        return "status-pending";
      case "processing":
        return "status-processing";
      case "in-transit":
        return "status-in-transit";
      case "delivered":
        return "status-delivered";
      case "cancelled":
        return "status-cancelled";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "in-transit":
        return "In Transit";
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <span 
      className={cn(
        "px-2 py-1 rounded text-xs font-medium border",
        getStatusClass(status),
        className
      )}
      data-testid={`status-${status}`}
    >
      {getStatusLabel(status)}
    </span>
  );
}
