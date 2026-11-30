import { env } from 'cloudflare:workers';
import { isNull } from 'drizzle-orm';
import { getDb } from '#lib/server/db/index.ts';
import { entries } from '#lib/server/db/schema.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    const running
        = await getDb(env.DB).select().from(entries).where(isNull(entries.endedAt));

	return { running };
};
