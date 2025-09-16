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
        {
          name: "Maria Santos",
          phone: "+639111111111",
          email: "maria.santos@lbc.com",
          route: "Metro Manila North - Quezon City, Caloocan, Malabon"
        },
        {
          name: "Roberto Cruz",
          phone: "+639222222222",
          email: "roberto.cruz@lbc.com",
          route: "Metro Manila South - Makati, Pasig, Mandaluyong"
        },
        {
          name: "Lisa Wong",
          phone: "+639333333333",
          email: "lisa.wong@lbc.com",
          route: "Visayas Region - Iloilo, Cebu, Bacolod"
        },
        {
          name: "David Martinez",
          phone: "+639444444444",
          email: "david.martinez@lbc.com",
          route: "Metro Manila Central - Manila, Tondo, Binondo"
        },
        {
          name: "Grace Reyes",
          phone: "+639555555555",
          email: "grace.reyes@lbc.com",
          route: "Metro Manila East - Marikina, San Juan, Antipolo"
        }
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

      // Create sample orders with tracking events
      const sampleOrders = [
        {
          senderName: "John Doe",
          senderPhone: "+639123456789",
          senderAddress: "123 Rizal Street, Quezon City, Metro Manila",
          senderEmail: "john.doe@email.com",
          receiverName: "Jane Smith",
          receiverPhone: "+639987654321",
          receiverAddress: "456 Bonifacio Avenue, Makati City, Metro Manila",
          receiverEmail: "jane.smith@email.com",
          weight: "2.5",
          serviceType: "express",
          paymentMethod: "cod",
          packageDescription: "Electronics - Mobile Phone",
          totalAmount: "350.00",
          status: "delivered" as const,
          priority: "high" as const,
          codAmount: "15000.00",
          insuranceValue: "15000.00",
          officerInCharge: "Maria Santos",
          specialInstructions: "Handle with care, fragile electronics",
          internalNotes: "Customer requested signature confirmation",
          customerNotes: "Please call before delivery",
          estimatedArrival: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          pickupDate: new Date("2024-09-15T09:00:00Z"),
          deliveryDate: new Date("2024-09-16T16:02:56Z"),
          createdAt: new Date("2024-09-15T10:30:00Z"),
        },
        {
          senderName: "Carlos Rodriguez",
          senderPhone: "+639234567890",
          senderAddress: "789 Luna Street, Manila City, Metro Manila",
          senderEmail: "carlos.rodriguez@email.com",
          receiverName: "Ana Garcia",
          receiverPhone: "+639876543210",
          receiverAddress: "321 Dela Rosa Street, Pasig City, Metro Manila",
          receiverEmail: "ana.garcia@email.com",
          weight: "1.2",
          serviceType: "standard",
          paymentMethod: "cash",
          packageDescription: "Documents - Legal Papers",
          totalAmount: "150.00",
          status: "in-transit" as const,
          priority: "normal" as const,
          officerInCharge: "Roberto Cruz",
          specialInstructions: "Delivery during business hours only",
          internalNotes: "Express route via EDSA",
          customerNotes: "Office address, ask for reception",
          estimatedArrival: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          pickupDate: new Date("2024-09-16T07:30:00Z"),
          createdAt: new Date("2024-09-16T08:15:00Z"),
        },
        {
          senderName: "Michelle Tan",
          senderPhone: "+639345678901",
          senderAddress: "654 Luna Street, Quezon City, Metro Manila",
          senderEmail: "michelle.tan@email.com",
          receiverName: "Robert Kim",
          receiverPhone: "+639765432109",
          receiverAddress: "987 Iloilo Street, Iloilo City",
          receiverEmail: "robert.kim@email.com",
          weight: "3.2",
          serviceType: "standard",
          paymentMethod: "card",
          packageDescription: "Clothing - Fashion Items",
          totalAmount: "275.00",
          status: "delivered" as const,
          priority: "normal" as const,
          officerInCharge: "Lisa Wong",
          specialInstructions: "Leave at doorstep if no one home",
          internalNotes: "Prepaid shipping label",
          customerNotes: "Second floor apartment",
          estimatedArrival: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
          pickupDate: new Date("2024-09-16T13:00:00Z"),
          deliveryDate: new Date("2024-09-16T16:02:56Z"),
          createdAt: new Date("2024-09-16T14:20:00Z"),
        },
      ];

      for (const orderData of sampleOrders) {
        const trackingNumber = await this.generateTrackingNumber();

        const [insertedOrder] = await db.insert(orders).values({
          trackingNumber,
          ...orderData,
        }).returning();

        // Add tracking events
        const trackingEventsData = [
          {
            status: "pending",
            location: "LBC Branch - " + insertedOrder.senderAddress.split(',').pop()?.trim(),
            description: `Package received at LBC branch from ${insertedOrder.senderName}`,
            timestamp: new Date(insertedOrder.createdAt.getTime() + 5 * 60000), // 5 minutes after creation
          },
          {
            status: "processing",
            location: "Sorting Facility - Metro Manila",
            description: `Package sorted and prepared for shipment to ${insertedOrder.receiverAddress.split(',').pop()?.trim()}`,
            timestamp: new Date(insertedOrder.createdAt.getTime() + 2 * 3600000), // 2 hours after creation
          },
          {
            status: "in-transit",
            location: "Distribution Center - " + (insertedOrder.receiverAddress.includes('Iloilo') ? 'Iloilo Hub' : 'Metro Manila Hub'),
            description: `Package is on its way to destination facility - Officer: ${insertedOrder.officerInCharge}`,
            timestamp: new Date(insertedOrder.createdAt.getTime() + 4 * 3600000), // 4 hours after creation
          },
          ...(insertedOrder.status === "delivered" && insertedOrder.deliveryDate ? [{
            status: "delivered",
            location: "Destination Address - " + insertedOrder.receiverAddress.split(',').pop()?.trim(),
            description: `Package successfully delivered to ${insertedOrder.receiverName} - Signed by recipient`,
            timestamp: insertedOrder.deliveryDate,
          }] : []),
        ];

        for (const event of trackingEventsData) {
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
  async createOrder(orderData: InsertOrder): Promise<Order> {
    const trackingNumber = await this.generateTrackingNumber();

    // Ensure all financial fields are properly stored
    const orderToInsert = {
      ...orderData,
      trackingNumber,
      totalAmount: orderData.totalAmount || "0",
      codAmount: orderData.codAmount || "0",
      insuranceValue: orderData.insuranceValue || "0",
      officerInCharge: orderData.officerInCharge || "LBC Staff",
    };

    const [order] = await db
      .insert(orders)
      .values(orderToInsert)
      .returning();

    // Create initial tracking event
    await this.addTrackingEvent({
      orderId: order.id,
      status: "pending",
      location: "LBC Branch",
      description: "Package received at LBC branch",
      timestamp: new Date(order.createdAt.getTime()) // Use the order creation time for the first event
    });

    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async getOrderByTrackingNumber(trackingNumber: string): Promise<Order | null> {
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.trackingNumber, trackingNumber));

    if (!order) return null;

    // Ensure all fields have proper default values for display
    return {
      ...order,
      totalAmount: order.totalAmount || "0",
      codAmount: order.codAmount || "0",
      insuranceValue: order.insuranceValue || "0",
      officerInCharge: order.officerInCharge || "LBC Staff",
    };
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
        timestamp: new Date() // Current timestamp for the new event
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