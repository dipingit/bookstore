import { uuid, pgTable, varchar } from "drizzle-orm/pg-core";

const authorTable = pgTable("author", {
  id: uuid.primaryKey().defaultRandom(),
  firsName: varchar({ length: 55 }).notNull(),
  lastName: varchar({length: 55}).notNull(),
  email: varchar({length: 255}).notNull(),
});

export default authorTable;