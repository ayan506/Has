import { db, categoriesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

async function main() {
  console.log("Checking for database connection or environment variables...");
  console.log("SQL_DB_NAME:", process.env.SQL_DB_NAME);
  console.log("SQL_USER:", process.env.SQL_USER);
  console.log("DATABASE_URL:", process.env.DATABASE_URL ? "SET" : "NOT SET");

  try {
    const existing = await db
      .select()
      .from(categoriesTable)
      .where(eq(categoriesTable.slug, "testing-category"));

    if (existing.length > 0) {
      console.log("Testing category already exists:", existing[0]);
      process.exit(0);
    }

    console.log("Inserting a testing category...");
    const [inserted] = await db
      .insert(categoriesTable)
      .values({
        name: "Testing Category",
        slug: "testing-category",
        icon: "Beaker", // A beaker icon for search/testing purposes
        description: "A category created for testing systems and app verification",
        isFeatured: true,
        sortOrder: 99,
      })
      .returning();

    console.log("Successfully inserted category:", inserted);
    process.exit(0);
  } catch (error) {
    console.error("Failed to insert testing category:", error);
    process.exit(1);
  }
}

main();
