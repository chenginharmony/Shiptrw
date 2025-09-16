import { 
  type Order, 
  type InsertOrder, 
  type UpdateOrder,
  type TrackingEvent, 
  type InsertTrackingEvent,
  type DeliveryPersonnel, 
  type InsertDeliveryPersonnel,
  type User, 
  type InsertUser 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Order operations
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderByTrackingNumber(trackingNumber: string): Promise<Order | undefined>;
  updateOrder(id: string, updates: UpdateOrder): Promise<Order | undefined>;
  listOrders(filters?: {
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    assignedTo?: string;
    search?: string;
  }): Promise<Order[]>;
  getOrderStats(): Promise<{
    total: number;
    pending: number;
    processing: number;
    inTransit: number;
    delivered: number;
    cancelled: number;
  }>;

  // Tracking operations
  addTrackingEvent(event: InsertTrackingEvent): Promise<TrackingEvent>;
  getTrackingEvents(orderId: string): Promise<TrackingEvent[]>;

  // Delivery personnel operations
  createDeliveryPersonnel(personnel: InsertDeliveryPersonnel): Promise<DeliveryPersonnel>;
  getDeliveryPersonnel(id: string): Promise<DeliveryPersonnel | undefined>;
  listDeliveryPersonnel(): Promise<DeliveryPersonnel[]>;
  updateDeliveryPersonnel(id: string, updates: Partial<InsertDeliveryPersonnel>): Promise<DeliveryPersonnel | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private orders: Map<string, Order> = new Map();
  private trackingEvents: Map<string, TrackingEvent[]> = new Map();
  private deliveryPersonnel: Map<string, DeliveryPersonnel> = new Map();
  private trackingCounter = 1;

  constructor() {
    this.seedData();
  }

  private generateTrackingNumber(): string {
    const year = new Date().getFullYear();
    const number = String(this.trackingCounter++).padStart(6, '0');
    return `LBC-${year}-${number}`;
  }

  private seedData() {
    // Seed delivery personnel
    const personnel = [
      { name: "John Doe", phone: "+63 917 123 4567", email: "john.doe@lbc.com", route: "Metro Manila Route" },
      { name: "Maria Santos", phone: "+63 918 987 6543", email: "maria.santos@lbc.com", route: "Cebu Route" },
      { name: "Roberto Garcia", phone: "+63 919 456 7890", email: "roberto.garcia@lbc.com", route: "Davao Route" },
      { name: "Ana Cruz", phone: "+63 920 789 0123", email: "ana.cruz@lbc.com", route: "Iloilo Route" },
    ];

    personnel.forEach(p => {
      const id = randomUUID();
      this.deliveryPersonnel.set(id, { ...p, id, isActive: "true" });
    });

    // Seed some orders
    const sampleOrders = [
      {
        senderName: "Juan Dela Cruz",
        senderPhone: "+63 917 123 4567",
        senderAddress: "123 Rizal Street, Makati City, Metro Manila",
        senderEmail: "juan.delacruz@email.com",
        receiverName: "Maria Gonzales",
        receiverPhone: "+63 918 987 6543",
        receiverAddress: "456 Colon Street, Cebu City, Cebu",
        receiverEmail: "maria.gonzales@email.com",
        weight: "2.5",
        serviceType: "express",
        paymentMethod: "cod",
        packageDescription: "Electronics - Smartphone accessories",
        specialInstructions: "Fragile item - Handle with care. Deliver during business hours only.",
        totalAmount: "285.00",
        status: "processing" as const,
      },
      {
        senderName: "Maria Santos",
        senderPhone: "+63 918 987 6543",
        senderAddress: "789 Bonifacio Avenue, Davao City",
        senderEmail: "maria.santos@email.com",
        receiverName: "Roberto Cruz",
        receiverPhone: "+63 919 456 7890",
        receiverAddress: "321 Taft Street, Manila City, Metro Manila",
        receiverEmail: "roberto.cruz@email.com",
        weight: "1.8",
        serviceType: "express",
        paymentMethod: "cash",
        packageDescription: "Documents and office supplies",
        specialInstructions: "Urgent delivery required",
        totalAmount: "180.00",
        status: "in-transit" as const,
      },
      {
        senderName: "Roberto Garcia",
        senderPhone: "+63 919 456 7890",
        senderAddress: "654 Luna Street, Quezon City, Metro Manila",
        senderEmail: "roberto.garcia@email.com",
        receiverName: "Ana Martinez",
        receiverPhone: "+63 920 789 0123",
        receiverAddress: "987 Iloilo Street, Iloilo City",
        receiverEmail: "ana.martinez@email.com",
        weight: "3.2",
        serviceType: "standard",
        paymentMethod: "cod",
        packageDescription: "Clothing and accessories",
        specialInstructions: "",
        totalAmount: "220.00",
        status: "delivered" as const,
      },
    ];

    sampleOrders.forEach(order => {
      const id = randomUUID();
      const trackingNumber = this.generateTrackingNumber();
      const now = new Date();
      
      this.orders.set(id, {
        ...order,
        id,
        trackingNumber,
        senderEmail: order.senderEmail || null,
        receiverEmail: order.receiverEmail || null,
        packageDescription: order.packageDescription || null,
        specialInstructions: order.specialInstructions || null,
        assignedTo: null,
        createdAt: now,
        updatedAt: now,
      });

      // Add tracking events
      const events: InsertTrackingEvent[] = [
        {
          orderId: id,
          status: "pending",
          location: "LBC Branch",
          description: "Package received at LBC branch",
        },
      ];

      if (order.status !== "pending" && order.status !== "cancelled") {
        events.push({
          orderId: id,
          status: "processing",
          location: "Sorting Facility",
          description: "Package sorted and prepared for shipment",
        });
      }

      if (order.status === "in-transit" || order.status === "delivered") {
        events.push({
          orderId: id,
          status: "in-transit",
          location: "Distribution Center",
          description: "Package is on its way to destination facility",
        });
      }

      if (order.status === "delivered") {
        events.push({
          orderId: id,
          status: "delivered",
          location: "Destination Address",
          description: "Package successfully delivered to recipient",
        });
      }

      this.trackingEvents.set(id, events.map(e => ({
        ...e,
        id: randomUUID(),
        location: e.location || null,
        timestamp: new Date(now.getTime() - Math.random() * 24 * 60 * 60 * 1000),
      })));
    });
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Order operations
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const trackingNumber = this.generateTrackingNumber();
    const now = new Date();
    
    const order: Order = {
      ...insertOrder,
      id,
      trackingNumber,
      senderEmail: insertOrder.senderEmail || null,
      receiverEmail: insertOrder.receiverEmail || null,
      packageDescription: insertOrder.packageDescription || null,
      specialInstructions: insertOrder.specialInstructions || null,
      assignedTo: insertOrder.assignedTo || null,
      officerInCharge: insertOrder.officerInCharge || null,
      priority: insertOrder.priority || "normal",
      dimensions: insertOrder.dimensions || null,
      fragile: insertOrder.fragile || "false",
      insuranceValue: insertOrder.insuranceValue || null,
      codAmount: insertOrder.codAmount || null,
      internalNotes: insertOrder.internalNotes || null,
      customerNotes: insertOrder.customerNotes || null,
      pickupDate: insertOrder.pickupDate ? new Date(insertOrder.pickupDate) : null,
      estimatedArrival: insertOrder.estimatedArrival ? new Date(insertOrder.estimatedArrival) : null,
      actualArrival: null,
      deliveryDate: null,
      createdAt: now,
      updatedAt: now,
    };
    
    this.orders.set(id, order);

    // Add initial tracking event
    await this.addTrackingEvent({
      orderId: id,
      status: insertOrder.status || "pending",
      location: "LBC Branch",
      description: "Package received at LBC branch",
    });

    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrderByTrackingNumber(trackingNumber: string): Promise<Order | undefined> {
    return Array.from(this.orders.values()).find(order => order.trackingNumber === trackingNumber);
  }

  async updateOrder(id: string, updates: UpdateOrder): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;

    const updatedOrder: Order = {
      ...order,
      ...updates,
      updatedAt: new Date(),
    };

    this.orders.set(id, updatedOrder);

    // Add tracking event if status changed
    if (updates.status && updates.status !== order.status) {
      await this.addTrackingEvent({
        orderId: id,
        status: updates.status,
        location: this.getLocationForStatus(updates.status),
        description: this.getDescriptionForStatus(updates.status),
      });
    }

    return updatedOrder;
  }

  async listOrders(filters?: {
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    assignedTo?: string;
    search?: string;
  }): Promise<Order[]> {
    let orders = Array.from(this.orders.values());

    if (filters) {
      if (filters.status && filters.status !== "all") {
        orders = orders.filter(order => order.status === filters.status);
      }
      
      if (filters.assignedTo) {
        orders = orders.filter(order => order.assignedTo === filters.assignedTo);
      }

      if (filters.search) {
        const search = filters.search.toLowerCase();
        orders = orders.filter(order => 
          order.trackingNumber.toLowerCase().includes(search) ||
          order.senderName.toLowerCase().includes(search) ||
          order.receiverName.toLowerCase().includes(search)
        );
      }

      if (filters.dateFrom) {
        const fromDate = new Date(filters.dateFrom);
        orders = orders.filter(order => order.createdAt >= fromDate);
      }

      if (filters.dateTo) {
        const toDate = new Date(filters.dateTo);
        orders = orders.filter(order => order.createdAt <= toDate);
      }
    }

    return orders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getOrderStats(): Promise<{
    total: number;
    pending: number;
    processing: number;
    inTransit: number;
    delivered: number;
    cancelled: number;
  }> {
    const orders = Array.from(this.orders.values());
    return {
      total: orders.length,
      pending: orders.filter(o => o.status === "pending").length,
      processing: orders.filter(o => o.status === "processing").length,
      inTransit: orders.filter(o => o.status === "in-transit").length,
      delivered: orders.filter(o => o.status === "delivered").length,
      cancelled: orders.filter(o => o.status === "cancelled").length,
    };
  }

  // Tracking operations
  async addTrackingEvent(event: InsertTrackingEvent): Promise<TrackingEvent> {
    const trackingEvent: TrackingEvent = {
      ...event,
      id: randomUUID(),
      location: event.location || null,
      timestamp: new Date(),
    };

    const events = this.trackingEvents.get(event.orderId) || [];
    events.push(trackingEvent);
    this.trackingEvents.set(event.orderId, events);

    return trackingEvent;
  }

  async getTrackingEvents(orderId: string): Promise<TrackingEvent[]> {
    return this.trackingEvents.get(orderId) || [];
  }

  // Delivery personnel operations
  async createDeliveryPersonnel(personnel: InsertDeliveryPersonnel): Promise<DeliveryPersonnel> {
    const id = randomUUID();
    const newPersonnel: DeliveryPersonnel = { 
      ...personnel, 
      id,
      email: personnel.email || null,
      isActive: personnel.isActive || "true"
    };
    this.deliveryPersonnel.set(id, newPersonnel);
    return newPersonnel;
  }

  async getDeliveryPersonnel(id: string): Promise<DeliveryPersonnel | undefined> {
    return this.deliveryPersonnel.get(id);
  }

  async listDeliveryPersonnel(): Promise<DeliveryPersonnel[]> {
    return Array.from(this.deliveryPersonnel.values()).filter(p => p.isActive === "true");
  }

  async updateDeliveryPersonnel(id: string, updates: Partial<InsertDeliveryPersonnel>): Promise<DeliveryPersonnel | undefined> {
    const personnel = this.deliveryPersonnel.get(id);
    if (!personnel) return undefined;

    const updated: DeliveryPersonnel = { ...personnel, ...updates };
    this.deliveryPersonnel.set(id, updated);
    return updated;
  }

  private getLocationForStatus(status: string): string {
    switch (status) {
      case "pending": return "LBC Branch";
      case "processing": return "Sorting Facility";
      case "in-transit": return "Distribution Center";
      case "delivered": return "Destination Address";
      case "cancelled": return "LBC Branch";
      default: return "LBC Facility";
    }
  }

  private getDescriptionForStatus(status: string): string {
    switch (status) {
      case "pending": return "Package received at LBC branch";
      case "processing": return "Package sorted and prepared for shipment";
      case "in-transit": return "Package is on its way to destination facility";
      case "delivered": return "Package successfully delivered to recipient";
      case "cancelled": return "Package delivery cancelled";
      default: return "Status updated";
    }
  }
}

export const storage = new MemStorage();
