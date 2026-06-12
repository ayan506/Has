import { defineConfig } from "drizzle-kit";
import path from "path";

const sqlHost = process.env.SQL_HOST;
const sqlDbName = process.env.SQL_DB_NAME;
const user = process.env.SQL_ADMIN_USER || process.env.SQL_USER;
const password = process.env.SQL_ADMIN_PASSWORD || process.env.SQL_PASSWORD;

export default defineConfig({
  schema: path.resolve(__dirname, "./schema.ts"),
  dialect: "postgresql",
  dbCredentials: {
    host: sqlHost || "127.0.0.1",
    user: user || "",
    password: password || "",
    database: sqlDbName || "",
    ssl: false,
  },
});
