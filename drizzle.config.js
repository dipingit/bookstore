import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';


const config = defineConfig({
  out: './drizzle',
  schema: [
    './models/book.model.js',
    './models/author.model.js'
  ],
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});

export default config;
