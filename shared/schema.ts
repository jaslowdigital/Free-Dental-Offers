import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const offers = pgTable("offers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 50 }).notNull(), // "products", "services", "insurance"
  provider: text("provider").notNull(),
  imageUrl: text("image_url").notNull(),
  rating: integer("rating").notNull().default(45), // stored as integer (45 = 4.5 stars)
  reviewCount: integer("review_count").notNull().default(0),
  badgeText: text("badge_text").notNull(), // "100% FREE", "LIMITED", etc.
  badgeType: varchar("badge_type", { length: 20 }).notNull(), // "free", "limited", "premium"
  ctaText: text("cta_text").notNull(),
  ctaColor: varchar("cta_color", { length: 20 }).notNull(), // "blue", "green", "orange"
  featured: boolean("featured").notNull().default(false),
  active: boolean("active").notNull().default(true),
  location: text("location"), // Optional location restriction
  terms: text("terms"), // Terms and conditions
  eligibility: text("eligibility"), // Eligibility requirements
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertOfferSchema = createInsertSchema(offers).omit({
  id: true,
  createdAt: true,
});

export type InsertOffer = z.infer<typeof insertOfferSchema>;
export type Offer = typeof offers.$inferSelect;
