import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/**
 * Contact-form enquiries from the public landing page. Platform-scope: there is no institute_id, so the generic
 * tenant policy does not apply; rls.ts gives this table its own policy (platform owner only).
 */
export const enquiries = pgTable("enquiries", {
  id: uuid("id").primaryKey().defaultRandom(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull().default(""),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  instituteName: text("institute_name").notNull().default(""),
  subject: text("subject").notNull().default(""),
  message: text("message").notNull(),
  status: text("status", { enum: ["new", "replied", "archived"] }).notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("enquiries_status_created_idx").on(t.status, t.createdAt)]);
