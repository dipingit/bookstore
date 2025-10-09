const { uuid, pgTable, varchar } = require("drizzle-orm/pg-core");

const authorTable = pgTable("authors", {
  id: uuid().primaryKey().defaultRandom(),
  firstName: varchar({ length: 55 }).notNull(),
  lastName: varchar({length: 55}).notNull(),
  email: varchar({length: 255}).notNull().unique(),
});

module.exports = authorTable;
