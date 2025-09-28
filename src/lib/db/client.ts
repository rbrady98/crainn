import { createServerOnlyFn } from "@tanstack/react-start";
import "dotenv/config";
import { drizzle } from "drizzle-orm/libsql";

export const getDb = createServerOnlyFn(() =>
  drizzle(process.env.DB_FILE_NAME ?? ""),
);
