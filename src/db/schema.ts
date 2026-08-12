import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  numeric,
} from "drizzle-orm/pg-core";

export const fragrances = pgTable("fragrances", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  family: text("family").notNull(),
  topNotes: text("top_notes").notNull().default(""),
  middleNotes: text("middle_notes").notNull().default(""),
  baseNotes: text("base_notes").notNull().default(""),
  description: text("description").notNull().default(""),
  badge: text("badge"), // New | Bestseller | Limited | Seasonal
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(), // fragrance | body | bath | home | gift
  collection: text("collection"), // men | new | bestseller | null
  tagline: text("tagline").notNull().default(""),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  image: text("image").notNull().default("/images/cat-fragrance.jpg"),
  sizes: jsonb("sizes").$type<{ label: string; price: number }[]>().notNull().default([]),
  scentable: boolean("scentable").notNull().default(true),
  badge: text("badge"),
  featured: boolean("featured").notNull().default(false),
  description: text("description").notNull().default(""),
  howToUse: text("how_to_use").notNull().default(""),
  ingredients: text("ingredients").notNull().default(""),
  shipping: text("shipping").notNull().default(""),
  care: text("care").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const experiences = pgTable("experiences", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull().default(""),
  details: text("details").notNull().default(""),
  duration: text("duration").notNull().default(""),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  seats: integer("seats").notNull().default(12),
  location: text("location").notNull().default(""),
  dateLabel: text("date_label").notNull().default(""),
  image: text("image").notNull().default("/images/diy.jpg"),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  experienceId: integer("experience_id").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  seats: integer("seats").notNull().default(1),
  note: text("note").notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull().default(""),
  rating: integer("rating").notNull().default(5),
  body: text("body").notNull(),
  item: text("item").notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull().default(""),
  body: text("body").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  reference: text("reference").notNull().unique(),
  email: text("email").notNull(),
  name: text("name").notNull(),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  items: jsonb("items")
    .$type<{ name: string; size: string; scent: string; qty: number; price: number }[]>()
    .notNull()
    .default([]),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
