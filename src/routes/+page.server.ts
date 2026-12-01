import { env } from 'cloudflare:workers';
import { isNull } from 'drizzle-orm';
import { getDb } from '#lib/server/db/index.ts';
import { entries } from '#lib/server/db/schema.ts';
import {fail} from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const running = await getDb(env.DB).select().from(entries).where(isNull(entries.endedAt));

	return { running };
};

export const actions = {
	start: async ({ request }) => {
		const formData = await request.formData();
		const activity = formData.get('activity');
		console.log('activity', activity);
		if (typeof activity !== 'string' || activity.trim() === '') {
			return fail(400, { error: 'Activity is required' });
		}

		await getDb(env.DB).insert(entries).values({
			userId: 'PLACEHOLDER',
			activity: activity.trim(),
			startedAt: Date.now()
		});

		return { success: true };
	}
} satisfies Actions;
