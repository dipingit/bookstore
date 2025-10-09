const {uuid, text, pgTable, varchar } = require("drizzle-orm/pg-core")
const authorTable = require("./author.model.js")

const booksTable = pgTable("books", {
  id: uuid().primaryKey().defaultRandom(),
  title: varchar({ length: 100 }).notNull(),
  description: text(),
  authorId: uuid().references(() => authorTable.id)
});

module.exports = booksTable;
