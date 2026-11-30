import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/lib/server/db/schema.ts',
  out: './migrations',   // same folder Wrangler reads from
  dialect: 'sqlite',
});
