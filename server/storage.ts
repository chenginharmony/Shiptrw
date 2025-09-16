import { 
  type Order, 
  type InsertOrder, 
  type UpdateOrder,
  type TrackingEvent, 
  type InsertTrackingEvent,
  type DeliveryPersonnel, 
  type InsertDeliveryPersonnel,
  type User, 
  type InsertUser,
  type TrackingSequence,
  type InsertTrackingSequence,
  orders,
  trackingEvents,
  deliveryPersonnel,
  users,
  trackingSequence,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, sql, like, gte, lte, desc } from "drizzle-orm";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  verifyUserPassword(username: string, password: string): Promise<User | null>;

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

export class DatabaseStorage implements IStorage {
  constructor() {
    this.seedData();
  }

  private async generateTrackingNumber(): Promise<string> {
    const year = new Date().getFullYear().toString();
    
    // Try to get existing sequence for this year
    const [existing] = await db
      .select()
      .from(trackingSequence)
      .where(eq(trackingSequence.year, year))
      .limit(1);

    let nextSequence: number;
    
    if (existing) {
      // Increment existing sequence
      nextSequence = parseInt(existing.sequence) + 1;
      await db
        .update(trackingSequence)
        .set({ 
          sequence: nextSequence.toString(),
          lastUpdated: new Date()
        })
        .where(eq(trackingSequence.year, year));
    } else {
      // Create new sequence for this year
      nextSequence = 1;
      await db.insert(trackingSequence).values({
        year,
        sequence: nextSequence.toString(),
      });
    }
    
    const number = String(nextSequence).padStart(6, '0');
    return `LBC-${year}-${number}`;
  }

  private async seedData() {
    try {
      // Check if data already exists to avoid duplicates
      const existingOrders = await db.select().from(orders).limit(1);
      if (existingOrders.length > 0) {
        return; // Data already seeded
      }

      // Seed delivery personnel
      const personnelData = [
        { name: "John Doe", phone: "+63 917 123 4567", email: "john.doe@lbc.com", route: "Metro Manila Route" },
        { name: "Maria Santos", phone: "+63 918 987 6543", email: "maria.santos@lbc.com", route: "Cebu Route" },
        { name: "Roberto Garcia", phone: "+63 919 456 7890", email: "roberto.garcia@lbc.com", route: "Davao Route" },
        { name: "Ana Cruz", phone: "+63 920 789 0123", email: "ana.cruz@lbc.com", route: "Iloilo Route" },
      ];

      for (const p of personnelData) {
        await db.insert(deliveryPersonnel).values({
          name: p.name,
          phone: p.phone,
          email: p.email,
          route: p.route,
          isActive: "true"
        });
      }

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

      for (const orderData of sampleOrders) {
        const trackingNumber = this.generateTrackingNumber();
        
        const [insertedOrder] = await db.insert(orders).values({
          trackingNumber,
          ...orderData,
        }).returning();

        // Add tracking events
        const events = [
          {
            orderId: insertedOrder.id,
            status: "pending",
            location: "LBC Branch",
            description: "Package received at LBC branch",
          },
        ];

        if (["processing", "in-transit", "delivered"].includes(orderData.status)) {
          events.push({
            orderId: insertedOrder.id,
            status: "processing",
            location: "Sorting Facility",
            description: "Package sorted and prepared for shipment",
          });
        }

        if (orderData.status === "in-transit" || orderData.status === "delivered") {
          events.push({
            orderId: insertedOrder.id,
            status: "in-transit",
            location: "Distribution Center",
            description: "Package is on its way to destination facility",
          });
        }

        if (orderData.status === "delivered") {
          events.push({
            orderId: insertedOrder.id,
            status: "delivered",
            location: "Destination Address",
            description: "Package successfully delivered to recipient",
          });
        }

        for (const event of events) {
          await db.insert(trackingEvents).values(event);
        }
      }
    } catch (error) {
      console.error("Error seeding data:", error);
    }
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // Hash the password before storing
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(insertUser.password, saltRounds);
    
    const [user] = await db.insert(users).values({
      ...insertUser,
      password: hashedPassword,
    }).returning();
    return user;
  }

  async verifyUserPassword(username: string, password: string): Promise<User | null> {
    const user = await this.getUserByUsername(username);
    if (!user) {
      return null;
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return null;
    }
    
    return user;
  }

  // Order operations
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const trackingNumber = await this.generateTrackingNumber();
    
    // Use transaction to ensure data consistency
    return await db.transaction(async (tx) => {
      const [order] = await tx.insert(orders).values({
        ...insertOrder,
        trackingNumber,
      }).returning();

      // Add initial tracking event
      await tx.insert(trackingEvents).values({
        orderId: order.id,
        status: insertOrder.status || "pending",
        location: "LBC Branch",
        description: "Package received at LBC branch",
      });

      return order;
    });
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async getOrderByTrackingNumber(trackingNumber: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.trackingNumber, trackingNumber));
    return order || undefined;
  }

  async updateOrder(id: string, updates: UpdateOrder): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    if (!order) return undefined;

    const [updatedOrder] = await db
      .update(orders)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(orders.id, id))
      .returning();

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
    const conditions = [];

    if (filters) {
      if (filters.status && filters.status !== "all") {
        conditions.push(eq(orders.status, filters.status));
      }
      
      if (filters.assignedTo) {
        conditions.push(eq(orders.assignedTo, filters.assignedTo));
      }

      if (filters.search) {
        const searchTerm = `%${filters.search.toLowerCase()}%`;
        conditions.push(
          sql`(
            LOWER(${orders.trackingNumber}) LIKE ${searchTerm} OR
            LOWER(${orders.senderName}) LIKE ${searchTerm} OR
            LOWER(${orders.receiverName}) LIKE ${searchTerm}
          )`
        );
      }

      if (filters.dateFrom) {
        conditions.push(gte(orders.createdAt, new Date(filters.dateFrom)));
      }

      if (filters.dateTo) {
        conditions.push(lte(orders.createdAt, new Date(filters.dateTo)));
      }
    }

    let result;
    if (conditions.length > 0) {
      result = await db.select().from(orders).where(and(...conditions)).orderBy(desc(orders.createdAt));
    } else {
      result = await db.select().from(orders).orderBy(desc(orders.createdAt));
    }

    return result;
  }

  async getOrderStats(): Promise<{
    total: number;
    pending: number;
    processing: number;
    inTransit: number;
    delivered: number;
    cancelled: number;
  }> {
    const stats = await db
      .select({
        status: orders.status,
        count: sql<number>`count(*)::integer`,
      })
      .from(orders)
      .groupBy(orders.status);

    const result = {
      total: 0,
      pending: 0,
      processing: 0,
      inTransit: 0,
      delivered: 0,
      cancelled: 0,
    };

    for (const stat of stats) {
      result.total += stat.count;
      switch (stat.status) {
        case "pending":
          result.pending = stat.count;
          break;
        case "processing":
          result.processing = stat.count;
          break;
        case "in-transit":
          result.inTransit = stat.count;
          break;
        case "delivered":
          result.delivered = stat.count;
          break;
        case "cancelled":
          result.cancelled = stat.count;
          break;
      }
    }

    return result;
  }

  // Tracking operations
  async addTrackingEvent(event: InsertTrackingEvent): Promise<TrackingEvent> {
    const [trackingEvent] = await db.insert(trackingEvents).values(event).returning();
    return trackingEvent;
  }

  async getTrackingEvents(orderId: string): Promise<TrackingEvent[]> {
    const events = await db
      .select()
      .from(trackingEvents)
      .where(eq(trackingEvents.orderId, orderId))
      .orderBy(desc(trackingEvents.timestamp));
    return events;
  }

  // Delivery personnel operations
  async createDeliveryPersonnel(personnel: InsertDeliveryPersonnel): Promise<DeliveryPersonnel> {
    const [newPersonnel] = await db.insert(deliveryPersonnel).values(personnel).returning();
    return newPersonnel;
  }

  async getDeliveryPersonnel(id: string): Promise<DeliveryPersonnel | undefined> {
    const [personnel] = await db.select().from(deliveryPersonnel).where(eq(deliveryPersonnel.id, id));
    return personnel || undefined;
  }

  async listDeliveryPersonnel(): Promise<DeliveryPersonnel[]> {
    const personnel = await db.select().from(deliveryPersonnel).where(eq(deliveryPersonnel.isActive, "true"));
    return personnel;
  }

  async updateDeliveryPersonnel(id: string, updates: Partial<InsertDeliveryPersonnel>): Promise<DeliveryPersonnel | undefined> {
    const [personnel] = await db.select().from(deliveryPersonnel).where(eq(deliveryPersonnel.id, id));
    if (!personnel) return undefined;

    const [updated] = await db
      .update(deliveryPersonnel)
      .set(updates)
      .where(eq(deliveryPersonnel.id, id))
      .returning();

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

export const storage = new DatabaseStorage();