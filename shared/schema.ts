import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, decimal, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Orders table
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  trackingNumber: varchar("tracking_number").notNull().unique(),
  
  // Sender information
  senderName: text("sender_name").notNull(),
  senderPhone: text("sender_phone").notNull(),
  senderAddress: text("sender_address").notNull(),
  senderEmail: text("sender_email"),
  
  // Receiver information
  receiverName: text("receiver_name").notNull(),
  receiverPhone: text("receiver_phone").notNull(),
  receiverAddress: text("receiver_address").notNull(),
  receiverEmail: text("receiver_email"),
  
  // Package information
  weight: decimal("weight", { precision: 10, scale: 2 }).notNull(),
  serviceType: text("service_type").notNull(), // express, standard, cargo, international
  paymentMethod: text("payment_method").notNull(), // cash, cod, card
  packageDescription: text("package_description"),
  specialInstructions: text("special_instructions"),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  
  // Status and tracking
  status: text("status").notNull().default("pending"), // pending, processing, in-transit, delivered, cancelled
  assignedTo: text("assigned_to"), // delivery personnel ID
  officerInCharge: text("officer_in_charge"), // officer handling the order
  
  // Dates and scheduling
  pickupDate: timestamp("pickup_date"),
  estimatedArrival: timestamp("estimated_arrival"),
  actualArrival: timestamp("actual_arrival"),
  deliveryDate: timestamp("delivery_date"),
  
  // Additional shipping details
  priority: text("priority").notNull().default("normal"), // urgent, high, normal, low
  dimensions: text("dimensions"), // length x width x height
  fragile: text("fragile").notNull().default("false"),
  insuranceValue: decimal("insurance_value", { precision: 10, scale: 2 }),
  codAmount: decimal("cod_amount", { precision: 10, scale: 2 }), // cash on delivery amount
  
  // Internal notes and tracking
  internalNotes: text("internal_notes"),
  customerNotes: text("customer_notes"),
  
  // Timestamps
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Tracking events table
export const trackingEvents = pgTable("tracking_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull().references(() => orders.id),
  status: text("status").notNull(),
  location: text("location"),
  description: text("description").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

// Delivery personnel table
export const deliveryPersonnel = pgTable("delivery_personnel", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  route: text("route").notNull(), // coverage area
  isActive: text("is_active").notNull().default("true"),
});

// Sequence table for tracking numbers
export const trackingSequence = pgTable("tracking_sequence", {
  id: varchar("id").primaryKey().default("tracking_counter"),
  year: varchar("year").notNull(),
  sequence: varchar("sequence").notNull().default("0"),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

// Users table (existing)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Insert schemas
export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  trackingNumber: true,
  createdAt: true,
  updatedAt: true,
  actualArrival: true,
  deliveryDate: true,
});

export const insertTrackingEventSchema = createInsertSchema(trackingEvents).omit({
  id: true,
  timestamp: true,
});

export const insertDeliveryPersonnelSchema = createInsertSchema(deliveryPersonnel).omit({
  id: true,
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertTrackingSequenceSchema = createInsertSchema(trackingSequence).omit({
  id: true,
  lastUpdated: true,
});

// Update schemas
export const updateOrderSchema = insertOrderSchema.partial().extend({
  status: z.enum(["pending", "processing", "in-transit", "delivered", "cancelled"]).optional(),
  assignedTo: z.string().optional(),
});

// Types
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type UpdateOrder = z.infer<typeof updateOrderSchema>;

export type TrackingEvent = typeof trackingEvents.$inferSelect;
export type InsertTrackingEvent = z.infer<typeof insertTrackingEventSchema>;

export type DeliveryPersonnel = typeof deliveryPersonnel.$inferSelect;
export type InsertDeliveryPersonnel = z.infer<typeof insertDeliveryPersonnelSchema>;

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type TrackingSequence = typeof trackingSequence.$inferSelect;
export type InsertTrackingSequence = z.infer<typeof insertTrackingSequenceSchema>;

// Validation schemas
export const trackingNumberSchema = z.string().regex(/^LBC-\d{4}-\d{6}$/);
export const statusFilterSchema = z.enum(["all", "pending", "processing", "in-transit", "delivered", "cancelled"]);
export const serviceTypeSchema = z.enum(["express", "standard", "cargo", "international"]);
export const paymentMethodSchema = z.enum(["cash", "cod", "card"]);
