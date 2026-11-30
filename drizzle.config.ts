import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'drizzle-kit';

// Wrangler stores the local D1 database as a hashed .sqlite file.
// Only needed for `drizzle-kit studio`; `generate` works without it.
function localD1Path() {
	const dir = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject';
	if (!fs.existsSync(dir)) return undefined;
	const file = fs.readdirSync(dir).find((f) => f.endsWith('.sqlite') && f !== 'metadata.sqlite');
	return file && path.join(dir, file);
}

const dbPath = localD1Path();

export default defineConfig({
	schema: './src/lib/server/db/schema.ts',
	out: './migrations', // same folder Wrangler reads from
	dialect: 'sqlite',
	...(dbPath && { dbCredentials: { url: `file:${dbPath}` } })
});
