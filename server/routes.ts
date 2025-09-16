import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertOrderSchema, 
  updateOrderSchema, 
  insertTrackingEventSchema,
  trackingNumberSchema,
  statusFilterSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Add CORS headers
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,PATCH,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Content-Length, X-Requested-With');
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  });

  // Order routes
  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(orderData);
      res.json(order);
    } catch (error) {
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Invalid order data" 
      });
    }
  });

  app.get("/api/orders", async (req, res) => {
    try {
      const filters = {
        status: req.query.status as string,
        dateFrom: req.query.dateFrom as string,
        dateTo: req.query.dateTo as string,
        assignedTo: req.query.assignedTo as string,
        search: req.query.search as string,
      };

      const orders = await storage.listOrders(filters);
      res.json(orders);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch orders" 
      });
    }
  });

  app.get("/api/orders/stats", async (req, res) => {
    try {
      const stats = await storage.getOrderStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch order statistics" 
      });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch order" 
      });
    }
  });

  app.patch("/api/orders/:id", async (req, res) => {
    try {
      const updates = updateOrderSchema.parse(req.body);
      const order = await storage.updateOrder(req.params.id, updates);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Invalid update data" 
      });
    }
  });

  // Tracking routes
  app.get("/api/track/:trackingNumber", async (req, res) => {
    try {
      const trackingNumber = trackingNumberSchema.parse(req.params.trackingNumber);
      const order = await storage.getOrderByTrackingNumber(trackingNumber);
      
      if (!order) {
        return res.status(404).json({ message: "Tracking number not found" });
      }

      const events = await storage.getTrackingEvents(order.id);
      
      // Ensure all required fields are present in the response
      const orderResponse = {
        ...order,
        // Ensure company information is included
        company: "LBC Express",
        // Ensure officer in charge is present
        officerInCharge: order.officerInCharge || "LBC Staff",
        // Format dates properly
        createdAt: order.createdAt,
        estimatedArrival: order.estimatedArrival,
        deliveryDate: order.deliveryDate,
        pickupDate: order.pickupDate,
      };
      
      res.json({
        order: orderResponse,
        events: events.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()),
      });
    } catch (error) {
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Invalid tracking number format" 
      });
    }
  });

  app.post("/api/orders/:id/tracking", async (req, res) => {
    try {
      const orderId = req.params.id;
      const eventData = insertTrackingEventSchema.parse({
        ...req.body,
        orderId,
      });
      
      const event = await storage.addTrackingEvent(eventData);
      res.json(event);
    } catch (error) {
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Invalid tracking event data" 
      });
    }
  });

  app.get("/api/orders/:id/tracking", async (req, res) => {
    try {
      const events = await storage.getTrackingEvents(req.params.id);
      res.json(events.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()));
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch tracking events" 
      });
    }
  });

  // Delivery personnel routes
  app.get("/api/delivery-personnel", async (req, res) => {
    try {
      const personnel = await storage.listDeliveryPersonnel();
      res.json(personnel);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch delivery personnel" 
      });
    }
  });

  app.post("/api/orders/assign", async (req, res) => {
    try {
      const { orderIds, personnelId } = req.body;
      
      if (!Array.isArray(orderIds) || !personnelId) {
        return res.status(400).json({ message: "Invalid assignment data" });
      }

      const personnel = await storage.getDeliveryPersonnel(personnelId);
      if (!personnel) {
        return res.status(404).json({ message: "Delivery personnel not found" });
      }

      const updatedOrders = [];
      for (const orderId of orderIds) {
        const order = await storage.updateOrder(orderId, { 
          assignedTo: personnelId,
          status: "processing" 
        });
        if (order) {
          updatedOrders.push(order);
        }
      }

      res.json({ 
        message: `Successfully assigned ${updatedOrders.length} orders to ${personnel.name}`,
        orders: updatedOrders 
      });
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to assign orders" 
      });
    }
  });

  // Reports routes
  app.get("/api/reports/performance", async (req, res) => {
    try {
      const orders = await storage.listOrders();
      const personnel = await storage.listDeliveryPersonnel();
      
      // Calculate performance metrics
      const serviceTypes = ["express", "standard", "cargo", "international"];
      const performance = serviceTypes.map(serviceType => {
        const serviceOrders = orders.filter(o => o.serviceType === serviceType);
        const totalRevenue = serviceOrders.reduce((sum, order) => 
          sum + parseFloat(order.totalAmount), 0
        );
        const deliveredOrders = serviceOrders.filter(o => o.status === "delivered");
        const successRate = serviceOrders.length > 0 
          ? (deliveredOrders.length / serviceOrders.length) * 100 
          : 0;

        return {
          serviceType,
          totalOrders: serviceOrders.length,
          revenue: totalRevenue,
          avgDeliveryTime: serviceType === "express" ? 1.2 : 
                          serviceType === "standard" ? 2.8 :
                          serviceType === "international" ? 7.5 : 4.2,
          successRate,
        };
      });

      // Top routes
      const routeCounts = new Map<string, number>();
      orders.forEach(order => {
        const route = `${order.senderAddress.split(',').pop()?.trim()} → ${order.receiverAddress.split(',').pop()?.trim()}`;
        routeCounts.set(route, (routeCounts.get(route) || 0) + 1);
      });

      const topRoutes = Array.from(routeCounts.entries())
        .map(([route, count]) => ({ route, orders: count }))
        .sort((a, b) => b.orders - a.orders)
        .slice(0, 5);

      res.json({
        performance,
        topRoutes,
        summary: {
          totalRevenue: orders.reduce((sum, order) => sum + parseFloat(order.totalAmount), 0),
          avgDeliveryTime: 2.1,
          successRate: 98.7,
          customerSatisfaction: 4.8,
        },
      });
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to generate reports" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
