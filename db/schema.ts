import { pgTable, serial, text, timestamp, integer, real, boolean } from "drizzle-orm/pg-core";

export const projects = pgTable("projects", {
  id: serial().primaryKey(),
  name: text().notNull(),
  sector: text().notNull(),
  status: text().notNull().default("en_cours"),
  department: text().notNull(),
  description: text().notNull().default(""),
  budget: real("budget").notNull().default(0),
  budgetSpent: real("budget_spent").notNull().default(0),
  beneficiaries: integer().notNull().default(0),
  latitude: real("latitude"),
  longitude: real("longitude"),
  startDate: text("start_date"),
  endDate: text("end_date"),
  partner: text().notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const partners = pgTable("partners", {
  id: serial().primaryKey(),
  name: text().notNull(),
  type: text().notNull().default("ong"),
  logo: text().notNull().default(""),
  website: text().notNull().default(""),
  description: text().notNull().default(""),
  active: boolean().notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});
