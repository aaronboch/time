import { env } from 'cloudflare:workers';
import { eq, isNull, isNotNull, desc } from 'drizzle-orm';
import { getDb } from '#lib/server/db/index.ts';
import { entries, type Entry } from '#lib/server/db/schema.ts';
import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { floorToSeconds } from '#lib/time.ts';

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
		const now = floorToSeconds(Date.now());

		console.log('activity', activity);
		if (typeof activity !== 'string' || activity.trim() === '') {
			return fail(400, { error: 'Activity is required' });
		}

		await getDb(env.DB).insert(entries).values({
			userId: 'PLACEHOLDER',
			activity: activity.trim(),
			startedAt: now
		});

		return { success: true };
	},
	stop: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id');
		const entry = await getEntry(id);
		assertNotEnded(entry);
		const now = floorToSeconds(Date.now());

		const { pausedAt } = entry;
		const running = pausedAt === null;

		if (!running) {
			await getDb(env.DB)
				.update(entries)
				.set({
					pausedAt: null,
					pausedMs: entry.pausedMs + (now - pausedAt),
					endedAt: now
				})
				.where(eq(entries.id, entry.id));
		} else {
			await getDb(env.DB).update(entries).set({ endedAt: now }).where(eq(entries.id, entry.id));
		}
	},
	pause: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id');
		const entry = await getEntry(id);
		assertNotEnded(entry);
		const now = floorToSeconds(Date.now());

		const { pausedAt } = entry;
		const running = pausedAt === null;

		if (running) {
			await getDb(env.DB).update(entries).set({ pausedAt: now }).where(eq(entries.id, entry.id));
		} else {
			await getDb(env.DB)
				.update(entries)
				.set({ pausedAt: null, pausedMs: entry.pausedMs + (now - pausedAt) })
				.where(eq(entries.id, entry.id));
		}
	},
	delete: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id');
		const entry = await getEntry(id);

		await getDb(env.DB).delete(entries).where(eq(entries.id, entry.id));
	}
} satisfies Actions;

async function getEntry(id: FormDataEntryValue | null) {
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
	return entry;
}

function assertNotEnded(entry: Entry) {
	//this goes into different function
	if (entry.endedAt !== null) {
		error(400, 'entry was already stopped');
	}
}
