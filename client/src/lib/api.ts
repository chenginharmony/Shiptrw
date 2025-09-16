import { apiRequest } from "@/lib/queryClient";
import type { 
  Order, 
  InsertOrder, 
  UpdateOrder, 
  TrackingEvent, 
  DeliveryPersonnel 
} from "@shared/schema";

export const api = {
  // Orders
  createOrder: async (order: InsertOrder): Promise<Order> => {
    const response = await apiRequest("POST", "/api/orders", order);
    return response.json();
  },

  getOrders: async (filters?: {
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    assignedTo?: string;
    search?: string;
  }): Promise<Order[]> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    const response = await apiRequest("GET", `/api/orders?${params}`);
    return response.json();
  },

  getOrder: async (id: string): Promise<Order> => {
    const response = await apiRequest("GET", `/api/orders/${id}`);
    return response.json();
  },

  updateOrder: async (id: string, updates: UpdateOrder): Promise<Order> => {
    const response = await apiRequest("PATCH", `/api/orders/${id}`, updates);
    return response.json();
  },

  getOrderStats: async (): Promise<{
    total: number;
    pending: number;
    processing: number;
    inTransit: number;
    delivered: number;
    cancelled: number;
  }> => {
    const response = await apiRequest("GET", "/api/orders/stats");
    return response.json();
  },

  // Tracking
  trackPackage: async (trackingNumber: string): Promise<{
    order: Order;
    events: TrackingEvent[];
  }> => {
    const response = await apiRequest("GET", `/api/track/${trackingNumber}`);
    return response.json();
  },

  addTrackingEvent: async (orderId: string, event: {
    status: string;
    location?: string;
    description: string;
  }): Promise<TrackingEvent> => {
    const response = await apiRequest("POST", `/api/orders/${orderId}/tracking`, event);
    return response.json();
  },

  getTrackingEvents: async (orderId: string): Promise<TrackingEvent[]> => {
    const response = await apiRequest("GET", `/api/orders/${orderId}/tracking`);
    return response.json();
  },

  // Delivery Personnel
  getDeliveryPersonnel: async (): Promise<DeliveryPersonnel[]> => {
    const response = await apiRequest("GET", "/api/delivery-personnel");
    return response.json();
  },

  assignOrders: async (orderIds: string[], personnelId: string): Promise<{
    message: string;
    orders: Order[];
  }> => {
    const response = await apiRequest("POST", "/api/orders/assign", {
      orderIds,
      personnelId,
    });
    return response.json();
  },

  // Reports
  getPerformanceReport: async (): Promise<{
    performance: Array<{
      serviceType: string;
      totalOrders: number;
      revenue: number;
      avgDeliveryTime: number;
      successRate: number;
    }>;
    topRoutes: Array<{
      route: string;
      orders: number;
    }>;
    summary: {
      totalRevenue: number;
      avgDeliveryTime: number;
      successRate: number;
      customerSatisfaction: number;
    };
  }> => {
    const response = await apiRequest("GET", "/api/reports/performance");
    return response.json();
  },
};
