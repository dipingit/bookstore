import { uuid, pgTable, varchar } from "drizzle-orm/pg-core";

export default authorTable = pgTable("authors", {
  id: uuid().primaryKey().defaultRandom(),
  firstName: varchar({ length: 55 }).notNull(),
  lastName: varchar({length: 55}).notNull(),
  email: varchar({length: 255}).notNull().unique(),
});
