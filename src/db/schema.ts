import type { Link } from "@/lib/types";
import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const profiles = sqliteTable("users_table", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  description: text().notNull(),
  links: text({ mode: "json" }).$type<Link[]>().notNull(),
});
