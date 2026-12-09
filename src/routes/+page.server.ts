import { env } from 'cloudflare:workers';
import { eq, isNull, isNotNull, desc } from 'drizzle-orm';
import { getDb } from '#lib/server/db/index.ts';
import { entries } from '#lib/server/db/schema.ts';
import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const running = await getDb(env.DB).select().from(entries).where(isNull(entries.endedAt));
	const finished = await getDb(env.DB)
		.select()
		.from(entries)
		.where(isNotNull(entries.endedAt))
		.orderBy(desc(entries.startedAt));

	return { running, finished };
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
	},
	stop: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id');
		const entry = await verifyEntry(id);

		const { pausedAt } = entry;
		const running = pausedAt === null;

		if (!running) {
			await getDb(env.DB)
				.update(entries)
				.set({
					pausedAt: null,
					pausedMs: entry.pausedMs + (Date.now() - pausedAt),
					endedAt: Date.now()
				})
				.where(eq(entries.id, entry.id));
		} else {
			await getDb(env.DB)
				.update(entries)
				.set({ endedAt: Date.now() })
				.where(eq(entries.id, entry.id));
		}
	},
	pause: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id');
		const entry = await verifyEntry(id);

		const { pausedAt } = entry;
		const running = pausedAt === null;

		if (running) {
			await getDb(env.DB)
				.update(entries)
				.set({ pausedAt: Date.now() })
				.where(eq(entries.id, entry.id));
		} else {
			await getDb(env.DB)
				.update(entries)
				.set({ pausedAt: null, pausedMs: entry.pausedMs + (Date.now() - pausedAt) })
				.where(eq(entries.id, entry.id));
		}
	}
} satisfies Actions;

async function verifyEntry(id: FormDataEntryValue | null) {
	if (typeof id !== 'string' || id.trim() === '') {
		error(400, 'id is null or empty');
	}
	const entry = (
		await getDb(env.DB)
			.select()
			.from(entries)
			.where(eq(entries.id, Number(id)))
	).at(0);
	if (entry === undefined) {
		error(404, 'resource not found');
	}
	if (entry.endedAt !== null) {
		error(400, 'entry was already stopped');
	}

	return entry;
}
