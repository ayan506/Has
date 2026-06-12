import { defineConfig } from "drizzle-kit";
import path from "path";

let dbUrl = process.env.DATABASE_URL;

if (!dbUrl && process.env.SQL_DB_NAME && process.env.SQL_USER) {
  const host = process.env.SQL_HOST || "localhost";
  const user = process.env.SQL_USER;
  const password = process.env.SQL_PASSWORD || "";
  const database = process.env.SQL_DB_NAME;
  dbUrl = `postgresql://${user}:${password}@${host}/${database}`;
}

if (!dbUrl) {
  throw new Error("DATABASE_URL or SQL credentials missing. Ensure the database is provisioned");
}

export default defineConfig({
  schema: path.join(__dirname, "./src/schema/index.ts"),
  dialect: "postgresql",
  dbCredentials: {
    url: dbUrl,
  },
});
