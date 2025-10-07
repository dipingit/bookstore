import {uuid, text, pgTable, varchar } from "drizzle-orm/pg-core";
import authorTable from "./author.model";

const booksTable = pgTable("books", {
  id: uuid.primaryKey().defaultRandom(),
  title: varchar({ length: 100 }).notNull(),
  description: text(),
  authorId: uuid().references(() => authorTable.id)
});

export default booksTable;