import { pgTable, serial, text, timestamp, boolean } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const birthdayMessages = pgTable("birthday_messages", {
  id: serial("id").primaryKey(),
  userId: serial("user_id").references(() => users.id),
  message: text("message").notNull(),
  isPublic: boolean("is_public").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type BirthdayMessage = typeof birthdayMessages.$inferSelect;
export type NewBirthdayMessage = typeof birthdayMessages.$inferInsert;
